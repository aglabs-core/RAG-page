import { useSeo } from "@/hooks/use-seo";
import ChatButton from "@/components/home/ChatButton";
import { plans, type Plan } from "@/components/home/content";
import { Bubble, ButtonLink, WhatsAppLink } from "@/components/home/parts";
import { Footer, Header, navLinks } from "@/components/home/sections";
import { guides, usageCosts, type Guide, type SegmentGuide } from "@/components/guides/content";
import type { GuidePath } from "@/components/guides/paths";

const brl = (value: number, digits = 0) =>
  `R$\u00a0${value.toFixed(digits).replace(".", ",")}`;
/** Espaço fixo para "R$" não ficar sozinho no fim da linha. */
const keepPrice = (text: string) => text.replace(/R\$ /g, "R$\u00a0");
const findPlan = (name: Plan["name"]) => plans.find((plan) => plan.name === name)!;

/** O menu leva às seções da home, menos as dúvidas, que cada página tem as suas. */
const guideLinks = navLinks.map((link) => (link.href === "#duvidas" ? link : { ...link, href: `/${link.href}` }));

// Como a home, estas páginas saem prontas do build e o React só as hidrata:
// nada aqui pode depender de window durante o render.
export default function GuidePage({ path }: { path: GuidePath }) {
  const guide = guides.find((item) => item.path === path)!;
  useSeo(guide);

  return (
    <div className="lp lp-guide">
      <Header links={guideLinks} logoHref="/" />
      <main>
        <GuideHero guide={guide} />
        {guide.kind === "segment" ? <SegmentSections guide={guide} /> : <CostSections />}
        <GuideFaq guide={guide} />
        <Related guide={guide} />
      </main>
      <Footer />
      <ChatButton />
    </div>
  );
}

function GuideHero({ guide }: { guide: Guide }) {
  return (
    <div className="lp-hero-wrap">
      <section className="lp-guide-hero">
        <div>
          <h1>{guide.h1}</h1>
          <p>{keepPrice(guide.lead)}</p>
          <div className="lp-actions">
            <WhatsAppLink message={guide.message}>Falar com a Maia</WhatsAppLink>
            <ButtonLink outline href="/#planos">Ver planos</ButtonLink>
          </div>
        </div>
        {guide.kind === "segment" ? (
          <figure className="lp-guide-chat">
            <p><strong>{guide.chat.name}</strong></p>
            {guide.chat.messages.map((message, index) => (
              <Bubble key={message.text} time={message.time} sent={index % 2 === 1}>
                {message.source && <span className="lp-source">{message.source}</span>}
                {keepPrice(message.text)}
              </Bubble>
            ))}
            <figcaption>Negócio e conversa de exemplo.</figcaption>
          </figure>
        ) : (
          <Receipt />
        )}
      </section>
    </div>
  );
}

function SegmentSections({ guide }: { guide: SegmentGuide }) {
  const plan = findPlan(guide.plan.name);
  return (
    <>
      <section className="lp-wrap lp-section">
        <div className="lp-heading">
          <h2>{guide.routing.heading}</h2>
          <p>{guide.routing.intro}</p>
        </div>
        <table className="lp-table lp-routing">
          <thead>
            <tr><th scope="col">Pergunta no WhatsApp</th><th scope="col">O que ele usa</th><th scope="col">Quem resolve</th></tr>
          </thead>
          <tbody>
            {guide.routing.rows.map((row) => (
              <tr key={row.asks}>
                <th scope="row">{row.asks}</th>
                <td>{row.source}</td>
                <td><span className={row.team ? "lp-tag lp-tag-team" : "lp-tag"}>{row.outcome}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="lp-mint">
        <div className="lp-wrap lp-section lp-columns">
          <div className="lp-guide-intro">
            <h2>{guide.material.heading}</h2>
            <p>{guide.material.intro}</p>
          </div>
          <ul className="lp-checklist">
            {guide.material.items.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </div>
      </section>

      <section className="lp-wrap lp-section">
        <h2 className="lp-guide-title">{guide.care.heading}</h2>
        <div className="lp-columns lp-care">
          {guide.care.items.map((item) => (
            <div key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
              {item.link && <p><a href={item.link.href} target="_blank" rel="noopener noreferrer">{item.link.label}</a></p>}
            </div>
          ))}
        </div>
      </section>

      <section className="lp-dark">
        <div className="lp-wrap lp-section lp-columns lp-guide-plan">
          <div>
            <h2>Comece pelo {plan.name}</h2>
            <p>Oferta especial de fim de ano</p>
            <p className="lp-price"><span>R$ </span>{plan.price}<span>/mês</span></p>
            <p>{plan.setupLabel}</p>
          </div>
          <div>
            <p>{guide.plan.why}</p>
            <p>{guide.plan.upgrade}</p>
            <p>A equipe confirma a validade da oferta e o valor final na proposta. Depois dela, os valores podem ser reajustados.</p>
            <p>
              O uso da IA e, na API oficial, as mensagens da Meta são pagos à parte.{" "}
              <a href="/quanto-custa-atendente-de-ia">Veja a conta completa</a>.
            </p>
            <WhatsAppLink message={guide.message}>Pedir diagnóstico gratuito</WhatsAppLink>
          </div>
        </div>
      </section>
    </>
  );
}

const EXAMPLE_MESSAGES = 3000;

/** Conta de exemplo do Pro, calculada a partir dos preços do site. */
function exampleBill() {
  const plan = findPlan("Pro");
  const meta = (EXAMPLE_MESSAGES - usageCosts.metaFreeMessages) * usageCosts.metaPerMessage;
  return { plan, meta, total: plan.price + usageCosts.ai + meta };
}

function Receipt() {
  const { plan, meta, total } = exampleBill();
  return (
    <figure className="lp-receipt">
      <p><strong>Exemplo de um mês no {plan.name}</strong></p>
      <dl>
        <div><dt>Mensalidade AG LABS</dt><dd>{brl(plan.price)}</dd></div>
        <div><dt>Uso da IA, estimado</dt><dd>{brl(usageCosts.ai)}</dd></div>
        <div><dt>Mensagens na API oficial</dt><dd>{brl(meta)}</dd></div>
        <div className="lp-receipt-total"><dt>Total estimado</dt><dd>{brl(total)}</dd></div>
      </dl>
      <figcaption>
        Para 3.000 mensagens de atendimento no mês, com 1.000 grátis. A implantação de {brl(plan.setup!)} é paga uma vez.
      </figcaption>
    </figure>
  );
}

function CostSections() {
  return (
    <>
      <section className="lp-wrap lp-section">
        <div className="lp-heading">
          <h2>Cada custo, quem recebe e quando aparece</h2>
          <p>São estimativas de dezembro de 2026 e valores da oferta especial de fim de ano. A equipe confirma a validade na proposta e refaz a conta com o seu volume antes de fechar. Depois da oferta, os valores podem ser reajustados.</p>
        </div>
        <table className="lp-table lp-costs">
          <thead>
            <tr><th scope="col">Custo</th><th scope="col">Quem recebe</th><th scope="col">Referência</th></tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Mensalidade</th>
              <td>AG LABS</td>
              <td>
                {plans.map((plan) => `${plan.name}: ${plan.startingAt ? "a partir de " : ""}${brl(plan.price)}`).join(". ")}.
              </td>
            </tr>
            <tr>
              <th scope="row">Implantação</th>
              <td>AG LABS, uma vez</td>
              <td>
                {plans.map((plan) => `${plan.name}: ${plan.setup ? `${plan.startingAt ? "a partir de " : ""}${brl(plan.setup)}` : "incluída"}`).join(". ")}.
              </td>
            </tr>
            <tr>
              <th scope="row">Inteligência artificial</th>
              <td>Provedor da IA, na conta da sua empresa</td>
              <td>Uma assinatura de cerca de {brl(usageCosts.ai)} por mês geralmente atende. Volume alto pode exigir um plano maior.</td>
            </tr>
            <tr>
              <th scope="row">Mensagens de atendimento</th>
              <td>Meta, só na API oficial</td>
              <td>
                1.000 grátis por mês em cada número. Depois, {brl(usageCosts.metaPerMessage, 3)} por mensagem entregue.{" "}
                <a href={usageCosts.metaPricingUrl} target="_blank" rel="noopener noreferrer">Regras da Meta</a>
              </td>
            </tr>
          </tbody>
        </table>
        <p className="lp-note">
          Mensagem de atendimento é a resposta enviada em até 24 horas depois da última mensagem do cliente. Avisos e
          campanhas iniciados pela empresa têm outra tarifa.
        </p>
      </section>

      <section className="lp-mint">
        <div className="lp-wrap lp-section lp-columns">
          <div className="lp-guide-intro">
            <h2>Montar sozinho ou contratar pronto?</h2>
            <p>Compare o preço da ferramenta com o tempo de quem vai cuidar dela.</p>
          </div>
          <div className="lp-care lp-care-stack">
            <div>
              <h3>Uma ferramenta para você configurar</h3>
              <p>Faz sentido quando alguém da equipe tem tempo para escrever as respostas, testar, conectar o número e corrigir depois.</p>
            </div>
            <div>
              <h3>O atendente entregue funcionando</h3>
              <p>Você envia o material e aprova os limites. A AG LABS monta, testa e conecta. O prazo estimado é de cerca de 12 dias úteis, contados do pagamento da implantação e do recebimento de materiais e acessos.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="lp-wrap lp-section">
        <h2 className="lp-guide-title">O que faz a conta subir ou descer</h2>
        <div className="lp-columns lp-care">
          <div>
            <h3>Integração</h3>
            <p>Responder pelos seus documentos cabe no Pro. Marcar horário, consultar estoque ou receber pagamento leva ao Corporate.</p>
          </div>
          <div>
            <h3>Volume</h3>
            <p>Mais conversas aumentam o uso da IA e as mensagens na Meta. A mensalidade da AG LABS não muda por conversa.</p>
          </div>
        </div>
      </section>
    </>
  );
}

function GuideFaq({ guide }: { guide: Guide }) {
  return (
    <section id="duvidas" className="lp-wrap lp-section lp-columns">
      <div className="lp-guide-intro">
        <h2>Dúvidas antes de contratar</h2>
        <p>A AG LABS fica em Rio Verde, Goiás, e implanta o atendente de forma remota em empresas de todo o Brasil.</p>
        <WhatsAppLink outline message={guide.message}>Perguntar para a Maia</WhatsAppLink>
      </div>
      <div className="lp-questions">
        {guide.faq.map(({ question, answer }) => (
          <details key={question} open>
            <summary>
              {question}
              <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
                <path d="M10 3v14M3 10h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </summary>
            <p>{keepPrice(answer)}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

function Related({ guide }: { guide: Guide }) {
  return (
    <nav className="lp-wrap lp-related" aria-label="Outras páginas">
      <h2>Veja também</h2>
      <ul>
        <li><a href="/">Atendente de IA para WhatsApp</a></li>
        {guides.filter((item) => item !== guide).map((item) => (
          <li key={item.path}><a href={item.path}>{item.h1}</a></li>
        ))}
      </ul>
    </nav>
  );
}
