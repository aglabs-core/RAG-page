import { renderToStaticMarkup, renderToString } from "react-dom/server";
import { Router } from "wouter";
import { ChatbotProvider } from "@/components/ChatbotContext";
import { guides } from "@/components/guides/content";
import { guideStructuredData } from "@/components/guides/structured-data";
import { SITE_URL } from "@/components/home/content";
import { homeStructuredData } from "@/components/home/structured-data";
import type { SeoConfig } from "@/hooks/use-seo";
import App from "@/App";
import Guide from "@/pages/Guide";
import Home from "@/pages/Home";
import { PrivacyPage, privacySeo } from "@/pages/Privacy";

// Home completa gerada no build: quem não executa JavaScript (GPTBot, ClaudeBot,
// PerplexityBot...) lê planos e dúvidas, e o React hidrata este mesmo HTML.
export function renderHomeShell() {
  return {
    content: renderToString(
      <Router ssrPath="/">
        <App home={Home} />
      </Router>,
    ),
    // "<" escapado para nenhum texto conseguir fechar a tag <script>.
    structuredData: JSON.stringify(homeStructuredData()).replace(/</g, "\\u003c"),
  };
}

/** Tags do <head> que mudam de uma página para outra. */
function seoHead({ title, description, path, noindex }: SeoConfig) {
  const url = `${SITE_URL}${path}`;
  return renderToStaticMarkup(
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta
        name="robots"
        content={noindex ? "noindex, follow" : "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"}
      />
      <link rel="canonical" href={url} />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
    </>,
  );
}

/** Páginas por segmento e de custos, prontas para o React hidratar. */
export function renderGuideShells() {
  return guides.map((guide) => ({
    path: guide.path,
    head: seoHead(guide),
    content: renderToString(
      <Router ssrPath={guide.path}>
        <App guide={Guide} />
      </Router>,
    ),
    structuredData: JSON.stringify(guideStructuredData(guide)).replace(/</g, "\\u003c"),
  }));
}

export function renderPrivacyShell() {
  return {
    content: renderToStaticMarkup(
      <Router ssrPath={privacySeo.path}>
        <ChatbotProvider>
          <PrivacyPage animateOnEntry={false} />
        </ChatbotProvider>
      </Router>,
    ),
    head: seoHead({ ...privacySeo, noindex: true }),
  };
}
