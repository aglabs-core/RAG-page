import { strict as assert } from "node:assert";
import { once } from "node:events";
import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { test } from "node:test";
import express from "express";
import { serveStatic } from "./static";

test("HEAD usa o mesmo documento e status de GET sem enviar corpo", async (t) => {
  const raiz = await mkdtemp(path.join(tmpdir(), "rag-public-"));
  t.after(() => rm(raiz, { recursive: true, force: true }));
  await mkdir(path.join(raiz, "terms"));
  await writeFile(path.join(raiz, "terms", "index.html"), "Termos gerados");
  await writeFile(path.join(raiz, "index.html"), "Aplicativo");
  await writeFile(path.join(raiz, "home.html"), "Início");
  await writeFile(path.join(raiz, "app.css"), "html{}");
  const app = express();
  serveStatic(app, raiz);
  // Distinguir uma rota ignorada do HTML que acompanha uma página inexistente.
  app.use((_req, res) => res.status(404).send("Fora do site"));
  const servidor = app.listen(0, "127.0.0.1");
  t.after(() => { servidor.close(); servidor.closeAllConnections(); });
  await once(servidor, "listening");
  const endereco = servidor.address();
  assert.ok(endereco && typeof endereco !== "string");
  const base = "http://127.0.0.1:" + endereco.port;
  for (const [rota, status, texto] of [
    ["/", 200, "Início"],
    ["/?origem=teste", 200, "Início"],
    ["/terms", 200, "Termos gerados"],
    ["/terms/", 200, "Termos gerados"],
    ["/privacy", 200, "Aplicativo"],
    ["/atendente-de-ia-para-clinicas", 200, "Aplicativo"],
    ["/app.css", 200, "html{}"],
    ["/rota-inexistente", 404, "Aplicativo"],
    ["/api/nada", 404, "Fora do site"],
    ["/api-docs", 404, "Fora do site"],
  ] as const) {
    await t.test(rota, async () => {
      const get = await fetch(base + rota);
      const head = await fetch(base + rota, { method: "HEAD" });
      assert.equal(get.status, status);
      assert.equal(head.status, status);
      assert.equal(await get.text(), texto);
      assert.equal(await head.text(), "");
      for (const nome of ["content-type", "content-length", "etag", "cache-control"]) {
        assert.equal(head.headers.get(nome), get.headers.get(nome), nome);
      }
    });
  }
  const outro = await fetch(base + "/", { method: "POST" });
  assert.equal(outro.status, 404);
  assert.equal(await outro.text(), "Fora do site");
});
