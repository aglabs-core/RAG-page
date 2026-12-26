import { renderToStaticMarkup, renderToString } from "react-dom/server";
import { Router } from "wouter";
import { ChatbotProvider } from "@/components/ChatbotContext";
import { homeStructuredData } from "@/components/home/structured-data";
import App from "@/App";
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

export function renderPrivacyShell() {
  return {
    content: renderToStaticMarkup(
      <Router ssrPath={privacySeo.path}>
        <ChatbotProvider>
          <PrivacyPage animateOnEntry={false} />
        </ChatbotProvider>
      </Router>,
    ),
    head: renderToStaticMarkup(
      <>
        <title>{privacySeo.title}</title>
        <meta name="description" content={privacySeo.description} />
        <meta name="robots" content="noindex, follow" />
        <link rel="canonical" href={`https://rag.aglabs.ia.br${privacySeo.path}`} />
        <meta property="og:url" content={`https://rag.aglabs.ia.br${privacySeo.path}`} />
        <meta property="og:title" content={privacySeo.title} />
        <meta property="og:description" content={privacySeo.description} />
        <meta name="twitter:title" content={privacySeo.title} />
        <meta name="twitter:description" content={privacySeo.description} />
      </>,
    ),
  };
}
