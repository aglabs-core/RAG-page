import { useEffect } from "react";
import { useSeo } from "@/hooks/use-seo";
import ChatButton from "@/components/home/ChatButton";
import { homeSeo } from "@/components/home/content";
import { Closing, Demo, Faq, Footer, Header, Hero, HowItWorks, Limits, Plans } from "@/components/home/sections";

// Esta página inteira vai pronta no HTML de "/" (home-shell.tsx) e o React só
// a hidrata. Por isso nada aqui pode depender de window durante o render.
export default function Home() {
  useSeo(homeSeo);

  // Quem chega de /terms ou /privacy por um link interno com #seção: o
  // navegador não rola sozinho, porque a seção ainda não existia.
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (id) document.getElementById(id)?.scrollIntoView();
  }, []);

  return (
    <div className="lp">
      <Header />
      <main id="topo">
        <Hero />
        <Demo />
        <HowItWorks />
        <Limits />
        <Plans />
        <Faq />
        <Closing />
      </main>
      <Footer />
      <ChatButton />
    </div>
  );
}
