import { build as esbuild } from "esbuild";
import { build as viteBuild } from "vite";
import { rm, readFile, writeFile, mkdir, readdir, copyFile } from "fs/promises";
import { join } from "path";
import { pathToFileURL } from "url";
import { prerender } from "./prerender";

// server deps to bundle to reduce openat(2) syscalls
// which helps cold start times
const allowlist = [
  "@google/generative-ai",
  "axios",
  "connect-pg-simple",
  "cors",
  "date-fns",
  "drizzle-orm",
  "drizzle-zod",
  "express",
  "express-rate-limit",
  "express-session",
  "jsonwebtoken",
  "memorystore",
  "multer",
  "nanoid",
  "nodemailer",
  "openai",
  "passport",
  "passport-local",
  "pg",
  "stripe",
  "uuid",
  "ws",
  "xlsx",
  "zod",
  "zod-validation-error",
];

async function buildAll() {
  await rm("dist", { recursive: true, force: true });

  console.log("building client...");
  await viteBuild();

  console.log("rendering home and privacy pages...");
  await buildStaticPages();

  // Copy optimized images (if present) into the final dist public folder so
  // runtime can reference /attached_assets/generated_images/optimized/*.avif
  try {
    const srcDir = join(process.cwd(), "attached_assets", "generated_images", "optimized");
    const destDir = join(process.cwd(), "dist", "public", "attached_assets", "generated_images", "optimized");
    // ensure dest exists
    await mkdir(destDir, { recursive: true });
    const files = await readdir(srcDir);
    await Promise.all(files.map((f) => copyFile(join(srcDir, f), join(destDir, f))));
    console.log("Copied optimized images to dist/public/attached_assets/generated_images/optimized");
  } catch (e) {
    // no-op if folder doesn't exist
  }

  // Prerender route snapshots for SEO/GEO (non-fatal: build continues on failure)
  try {
    console.log("prerendering routes...");
    await prerender(join(process.cwd(), "dist", "public"));
  } catch (e) {
    console.warn("[build] prerender step failed (continuing):", e);
  }

  console.log("building server...");
  const pkg = JSON.parse(await readFile("package.json", "utf-8"));
  const allDeps = [
    ...Object.keys(pkg.dependencies || {}),
    ...Object.keys(pkg.devDependencies || {}),
  ];
  const externals = allDeps.filter((dep) => !allowlist.includes(dep));

  await esbuild({
    entryPoints: ["server/index.ts"],
    platform: "node",
    bundle: true,
    format: "cjs",
    outfile: "dist/index.cjs",
    define: {
      "process.env.NODE_ENV": '"production"',
    },
    minify: true,
    external: externals,
    logLevel: "info",
  });
}

// Gera a home e a política completas sem depender do Chromium.
async function buildStaticPages() {
  const ssrDir = join(process.cwd(), "dist", "ssr");
  const result = await viteBuild({
    logLevel: "warn",
    publicDir: false,
    // Tudo no mesmo bundle: com parte das dependências externa, o React do
    // react-dom/server e o do wouter viram duas cópias e os hooks quebram.
    ssr: { noExternal: true },
    build: {
      ssr: join(process.cwd(), "client", "src", "home-shell.tsx"),
      outDir: ssrDir,
      emptyOutDir: true,
    },
  });
  const outputs = (Array.isArray(result) ? result : [result]) as Array<{
    output: Array<{ type: string; isEntry?: boolean; fileName: string }>;
  }>;
  const entry = outputs
    .flatMap((o) => o.output)
    .find((c) => c.type === "chunk" && c.isEntry);
  if (!entry) throw new Error("build do home shell sem arquivo de entrada");

  const { renderHomeShell, renderGuideShells, renderPrivacyShell } = await import(
    pathToFileURL(join(ssrDir, entry.fileName)).href
  );
  const home: { content: string; structuredData: string } = renderHomeShell();
  for (const trecho of ["<h1", 'id="planos"', 'id="duvidas"']) {
    if (!home.content.includes(trecho)) throw new Error(`home gerada sem ${trecho}`);
  }

  const publicDir = join(process.cwd(), "dist", "public");
  const index = await readFile(join(publicDir, "index.html"), "utf-8");
  const root = '<div id="root"></div>';
  if (!index.includes(root)) {
    throw new Error(`index.html sem ${root}`);
  }
  // Inter e Outfit são das páginas escuras; as claras usam a Figtree local.
  const lightPage = (html: string, structuredData: string) =>
    html
      .replace(/<link[^>]*fonts\.(?:googleapis|gstatic)\.com[^>]*>\s*/g, "")
      .replace(/<noscript>[\s\S]*?<\/noscript>/, "")
      .replace("</head>", () =>
        '<link rel="preload" as="font" type="font/woff2" href="/fonts/figtree-latin.woff2" crossorigin />' +
        `<script type="application/ld+json">${structuredData}</script></head>`);
  // Troca as tags da home pelas da própria página.
  const withHead = (html: string, head: string) =>
    html
      .replace(/<title>[^<]*<\/title>/, "")
      .replace(/<meta (?:name|property)="(?:description|robots|og:url|og:title|og:description|twitter:title|twitter:description)"[^>]*>/g, "")
      .replace(/<link rel="canonical"[^>]*>/, "")
      .replace("</head>", () => `${head}</head>`);

  await writeFile(
    join(publicDir, "home.html"),
    lightPage(index, home.structuredData)
      .replace(root, () => `<div id="root" data-home-shell="1">${home.content}</div>`),
    "utf-8",
  );

  const guides: { path: string; head: string; content: string; structuredData: string }[] = renderGuideShells();
  for (const guide of guides) {
    if (!guide.content.includes("<h1")) throw new Error(`${guide.path} gerada sem <h1`);
    const guideDir = join(publicDir, guide.path);
    await mkdir(guideDir, { recursive: true });
    await writeFile(
      join(guideDir, "index.html"),
      lightPage(withHead(index, guide.head), guide.structuredData)
        .replace(root, () => `<div id="root" data-guide-shell="1">${guide.content}</div>`),
      "utf-8",
    );
  }

  const privacy = renderPrivacyShell();
  const privacyDir = join(publicDir, "privacy");
  const privacyHtml = withHead(index, privacy.head)
    .replace(/<noscript>[\s\S]*?<\/noscript>/, "")
    .replace(root, () => `<div id="root">${privacy.content}</div>`);
  await mkdir(privacyDir, { recursive: true });
  await writeFile(join(privacyDir, "index.html"), privacyHtml, "utf-8");
  await rm(ssrDir, { recursive: true, force: true });
}

buildAll().catch((err) => {
  console.error(err);
  process.exit(1);
});
