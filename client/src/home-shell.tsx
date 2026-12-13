import { renderToStaticMarkup } from "react-dom/server";
import { Router } from "wouter";
import { ChatbotProvider } from "@/components/ChatbotContext";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import { PrivacyPage, privacySeo } from "@/pages/Privacy";

// Topo da home gerado no build: o HTML de "/" já chega com o cabeçalho e o hero,
// e o React substitui este conteúdo ao montar. Espelha o invólucro de
// pages/Home.tsx para o layout não pular na troca.
export function renderHomeShell(): string {
  return renderToStaticMarkup(
    <Router ssrPath="/">
      <ChatbotProvider>
        <div className="min-h-screen bg-black text-foreground overflow-x-hidden selection:bg-purple-500/30 relative">
          <div className="bg-noise" />
          <Navbar />
          <main>
            <Hero />
          </main>
        </div>
      </ChatbotProvider>
    </Router>,
  );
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
