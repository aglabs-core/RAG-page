import { faq, plans } from "./content";
import { DemoChat } from "./DemoChat";
import { MobileMenu } from "./MobileMenu";
import { Bubble, ButtonLink, Logo, Maia, WhatsAppLink } from "./parts";
import { ShopScene } from "./ShopScene";

export const navLinks = [
  { label: "Demonstração", href: "#demo" },
  { label: "Como funciona", href: "#como" },
  { label: "Planos", href: "#planos" },
  { label: "Dúvidas", href: "#duvidas" },
];

interface HeaderProps {
  links?: typeof navLinks;
  logoHref?: string;
}

export function Header({ links = navLinks, logoHref = "#topo" }: HeaderProps) {
  return (
    <header className="lp-header">
      <div className="lp-wrap">
        <a href={logoHref} className="lp-logo" aria-label="AG LABS, início"><Logo /></a>
        <nav aria-label="Principal">
          {links.map(({ label, href }) => <a key={href} href={href}>{label}</a>)}
        </nav>
        <WhatsAppLink message="Oi, Maia!" className="lp-btn-small">Falar com a Maia</WhatsAppLink>
        <MobileMenu links={links} />
      </div>
    </header>
  );
}

export function Hero() {
  return (
    <div className="lp-hero-wrap">
      <section className="lp-hero">
        <ShopScene time="night" />
        <div className="lp-hero-text">
          <h1>Atendente de IA para WhatsApp que não fecha às 18h</h1>
          <p>
            Responde seus clientes 24 horas por dia com as informações que você aprovou. O que não sabe, passa para a
            sua equipe.
          </p>
          <div className="lp-actions">
            <WhatsAppLink message="Oi, Maia! Quero ver como você atende.">Testar no WhatsApp</WhatsAppLink>
            <ButtonLink outline href="#planos">Ver planos</ButtonLink>
          </div>
        </div>
        <div className="lp-hero-chat">
          <Bubble time="22:47">Oi, ainda dá pra encomendar bolo pra sábado?</Bubble>
          <Bubble time="22:47" sent read>Dá sim! Para sábado, a encomenda fecha na quinta. É para quantas pessoas?</Bubble>
        </div>
      </section>
    </div>
  );
}

export function Demo() {
  return (
    <section id="demo" className="lp-wrap lp-section">
      <div className="lp-heading">
        <h2>Escolha uma conversa e veja ele atender</h2>
        <p>Toque em um negócio. Repare em duas coisas: de onde sai cada resposta e em que momento ele chama uma pessoa.</p>
      </div>
      <DemoChat />
      <p className="lp-note">Negócios e conversas de exemplo.</p>
    </section>
  );
}

export function HowItWorks() {
  return (
    <section id="como" className="lp-mint">
      <div className="lp-wrap lp-section">
        <div className="lp-columns lp-how">
          <div>
            <h2>Ele só responde o que está no seu material</h2>
            <p>
              Uma IA genérica não conhece seu preço nem sua política de troca. Esta lê os documentos que você enviar e
              mostra de onde tirou a resposta.
            </p>
          </div>
          <div className="lp-how-example">
            <div className="lp-sheet">
              <p>Tabela de preços.pdf</p>
              <dl>
                <div><dt>Plano semanal</dt><dd>R$ 39</dd></div>
                <div className="lp-sheet-marked"><dt>Plano mensal</dt><dd>R$ 89</dd></div>
                <div><dt>Plano anual</dt><dd>R$ 890</dd></div>
              </dl>
            </div>
            <div className="lp-how-answer">
              <Maia className="lp-maia-small" />
              <div className="lp-bubble lp-bubble-maia">
                O plano mensal custa <mark>R$ 89</mark>. Quer que eu passe seu contato para a equipe fazer a matrícula?
                <small>Fonte: Tabela de preços</small>
              </div>
            </div>
          </div>
        </div>
        <ol className="lp-three lp-steps">
          <li>
            <h3>Você envia o material</h3>
            <p>Tabela de preços, contratos, planilhas, perguntas frequentes, site.</p>
          </li>
          <li>
            <h3>A gente monta e testa</h3>
            <p>Tom de voz, limites e a hora de chamar uma pessoa são combinados com você.</p>
          </li>
          <li>
            <h3>Ele entra no seu WhatsApp</h3>
            <p>Responde em segundos, registra nome e contato e encaminha o que não encontra na base.</p>
          </li>
        </ol>
      </div>
    </section>
  );
}

export function Limits() {
  return (
    <section className="lp-dark">
      <div className="lp-wrap lp-section">
        <div className="lp-heading">
          <h2>Você decide até onde ele vai</h2>
          <p>
            Antes de entrar no ar, a gente combina o que ele responde sozinho e o que sempre fica com a sua equipe.
          </p>
        </div>
        <div className="lp-limits">
          <div className="lp-limit-alone">
            <h3>Ele responde sozinho</h3>
            <Bubble time="12:05">Vocês abrem no sábado?</Bubble>
            <Bubble time="12:05" sent read>Abrimos, das 9h às 13h.</Bubble>
            <Bubble time="12:06">E se não servir, dá pra trocar?</Bubble>
            <Bubble time="12:06" sent read>Dá sim. São 7 dias, com a etiqueta e a nota.</Bubble>
          </div>
          <div className="lp-limit-team">
            <h3>Ele chama uma pessoa</h3>
            <Bubble time="16:20">Meu pedido veio errado, quero falar com alguém.</Bubble>
            <Bubble time="16:20" sent read>Entendi. Vou chamar uma pessoa da equipe e já deixo seu caso explicado.</Bubble>
            <p>A equipe assumiu a conversa</p>
            <Bubble time="16:24" sent read className="lp-bubble-person">Oi! Aqui é a Júlia. Já vi seu pedido, vamos resolver.</Bubble>
          </div>
        </div>
        <dl className="lp-facts">
          <div>
            <dt>Antes de pagar</dt>
            <dd>Você confirma escopo, integrações, prazo, cobrança e cancelamento.</dd>
          </div>
          <div>
            <dt>Dados dos clientes</dt>
            <dd>Privacidade conforme a LGPD. <a href="/privacy">Ver política</a></dd>
          </div>
          <div>
            <dt>Quem responde</dt>
            <dd>AG LABS INTELLIGENCE LTDA<br />CNPJ 69.251.515/0001-60</dd>
          </div>
          <div>
            <dt>Onde fica</dt>
            <dd>Rio Verde, Goiás. Atende empresas de todo o Brasil.</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}

export function Plans() {
  return (
    <section id="planos" className="lp-wrap lp-section">
      <div className="lp-heading">
        <h2>Planos do atendente de IA</h2>
        <p>
          Comece pequeno e evolua conforme a necessidade. Suporte, manutenção e limites de uso são definidos na
          contratação.
        </p>
      </div>
      <div className="lp-three">
        {plans.map((plan) => (
          <article key={plan.name} className={plan.recommended ? "lp-plan lp-plan-recommended" : "lp-plan"}>
            <div className="lp-plan-name">
              <h3>{plan.name}</h3>
              {plan.recommended && <span>Recomendado</span>}
            </div>
            <p className="lp-plan-description">{plan.description}</p>
            <div>
              <p className="lp-plan-prefix">{plan.startingAt && "a partir de"}</p>
              <p className="lp-price"><span>R$ </span>{plan.price}<span>/mês</span></p>
              <p className="lp-plan-setup">{plan.setupLabel}</p>
            </div>
            <ul>
              {plan.features.map((feature) => (
                <li key={feature}>
                  <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
                    <path d="M3 9.5l4 4L15 5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  {feature}
                </li>
              ))}
            </ul>
            <WhatsAppLink outline={!plan.recommended} message={`Olá! Tenho interesse no plano ${plan.name} do Atendente IA.`}>
              Quero o {plan.name}
            </WhatsAppLink>
          </article>
        ))}
      </div>
      <p className="lp-plans-note">
        Antes do pagamento, nossa equipe confirma o escopo, as integrações, o prazo e as condições de cobrança e
        cancelamento.
      </p>
    </section>
  );
}

export function Faq() {
  return (
    <section id="duvidas" className="lp-wrap lp-columns lp-faq">
      <h2>O que todo dono quer saber antes</h2>
      <div className="lp-faq-ask">
        <div className="lp-bubble lp-bubble-maia">
          Não achou a sua? Pergunte para mim. Sou a Maia e atendo o WhatsApp da AG LABS.
        </div>
        <Maia />
        <WhatsAppLink outline message="Oi, Maia! Tenho uma dúvida.">Perguntar para a Maia</WhatsAppLink>
      </div>
      <div className="lp-questions">
        {faq.map(({ question, answer }, index) => (
          <details key={question} open={index < 2}>
            <summary>
              {question}
              <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
                <path d="M10 3v14M3 10h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </summary>
            {/* Espaço fixo para "R$" não ficar sozinho no fim da linha. */}
            <p>{answer.replace(/R\$ /g, "R$\u00a0")}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export function Closing() {
  return (
    <div className="lp-hero-wrap">
      <section className="lp-hero lp-hero-day">
        <ShopScene time="day" />
        <div className="lp-hero-text">
          <h2>Abra a loja com as conversas em dia</h2>
          <p>Mande um oi para a Maia e conte como é o seu atendimento hoje. O diagnóstico é gratuito.</p>
          <div className="lp-actions">
            <WhatsAppLink message="Oi, Maia! Quero um diagnóstico." className="lp-btn-dark">Pedir diagnóstico gratuito</WhatsAppLink>
          </div>
        </div>
        <div className="lp-hero-chat">
          <Bubble time="07:58">
            <strong>Encaminhado para você</strong>
            <br />
            Bolo para sábado, 40 pessoas. O cliente já sabe que a equipe confirma o valor hoje cedo.
          </Bubble>
        </div>
      </section>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="lp-wrap lp-footer">
      <div className="lp-columns">
        <div>
          <p className="lp-logo"><Logo /></p>
          <p>Agência de IA em Rio Verde, Goiás, com atendimento em todo o Brasil. Também criamos sites, automações e sistemas
            sob medida.</p>
        </div>
        <nav aria-label="Rodapé">
          <a href="/atendente-de-ia-para-clinicas">Para clínicas</a>
          <a href="/atendente-de-ia-para-lojas">Para lojas</a>
          <a href="/atendente-de-ia-para-contabilidade">Para contabilidade</a>
          <a href="/quanto-custa-atendente-de-ia">Quanto custa</a>
          <a href="https://aglabs.ia.br">Site da AG LABS</a>
          <a href="https://aglabs.app.br/">App AGLabs</a>
          <a href="https://www.instagram.com/ag_labs/">Instagram</a>
          <a href="https://www.linkedin.com/company/ag-labs">LinkedIn</a>
          <a href="/terms">Termos</a>
          <a href="/privacy">Privacidade</a>
        </nav>
      </div>
      <p className="lp-legal">
        WhatsApp é uma marca da Meta. A AG LABS é uma empresa independente, sem vínculo, patrocínio ou endosso do
        WhatsApp ou da Meta.
      </p>
    </footer>
  );
}
