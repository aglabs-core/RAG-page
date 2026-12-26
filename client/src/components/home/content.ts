import { WHATSAPP_CONTACT } from "@/lib/contact";

// Textos da home. O JSON-LD (structured-data.ts) lê os mesmos dados, então
// preço e resposta mudam aqui uma vez só e a página nunca diverge do que os
// buscadores leem.

export const SITE_URL = "https://rag.aglabs.ia.br";

export const homeSeo = {
  title: "Atendente de IA para WhatsApp | AG LABS",
  description:
    "Atendente de IA que responde seus clientes no WhatsApp 24 horas por dia. De Rio Verde (GO) para empresas de todo o Brasil. Planos a partir de R$ 147 por mês.",
  path: "/",
};

export function whatsapp(message: string) {
  return `${WHATSAPP_CONTACT}?text=${encodeURIComponent(message)}`;
}

export interface Plan {
  name: "Start" | "Pro" | "Corporate";
  description: string;
  /** Mensalidade em reais. */
  price: number;
  /** Implantação cobrada à parte, em reais. */
  setup?: number;
  setupLabel: string;
  /** O Corporate é orçado por projeto: os dois valores são pisos. */
  startingAt?: boolean;
  recommended?: boolean;
  features: string[];
}

// A fonte dos planos é a ficha "Produto - Atendente de IA" do ag-labs-knowledge.
// Agenda é integração, então fica só no Corporate.
export const plans: Plan[] = [
  {
    name: "Start",
    description: "Atendimento 24 horas no WhatsApp, com a implantação inclusa na primeira mensalidade.",
    price: 147,
    setupLabel: "sem taxa de implantação separada",
    features: [
      "Responde no WhatsApp 24 horas por dia",
      "Tira as dúvidas frequentes do negócio",
      "Registra nome e contato do cliente",
      "Mensalidade de R$ 147 já no primeiro mês",
    ],
  },
  {
    name: "Pro",
    description: "Responde com base nos documentos do seu negócio e retoma contatos conforme regras combinadas.",
    price: 297,
    setup: 197,
    setupLabel: "+ implantação de R$ 197",
    recommended: true,
    features: [
      "Tudo do Start",
      "Respostas pela sua documentação: lista de preços, políticas, contratos",
      "Follow-up com regras, limites e critérios de parada",
      "Relatório mensal de atendimentos e leads",
    ],
  },
  {
    name: "Corporate",
    description: "Operação sob medida: canais, integrações e permissões definidos em diagnóstico.",
    price: 597,
    setup: 397,
    setupLabel: "+ implantação a partir de R$ 397",
    startingAt: true,
    features: [
      "Agente avançado, com a personalidade da marca",
      "Integrações conforme o escopo: agenda, CRM, APIs e MCPs",
      "Canais adicionais avaliados, por exemplo Telegram",
      "Ações críticas com aprovação humana",
      "Escopo, limites e preço final em proposta",
    ],
  },
];

export const faq = [
  {
    question: "O que é um atendente de IA para WhatsApp?",
    answer:
      "É um assistente que responde os clientes no WhatsApp da empresa usando as informações que ela aprovou. O da AG LABS atende 24 horas por dia, registra nome e contato e passa para a sua equipe o que não sabe responder.",
  },
  {
    question: "Quanto custa?",
    answer:
      "O plano Start custa R$ 147 por mês, sem taxa de implantação separada. O Pro custa R$ 297 por mês, com implantação de R$ 197. O Corporate parte de R$ 597 por mês, com implantação a partir de R$ 397.",
  },
  {
    question: "Existe algum custo além da mensalidade?",
    answer:
      "Sim. O uso da inteligência artificial é pago por você direto ao provedor, e a API oficial do WhatsApp tem tarifa da Meta por mensagem depois da franquia mensal. A AG LABS não cobra por conversa. A equipe estima esses custos com você antes de fechar.",
  },
  {
    question: "Em quanto tempo ele começa a atender?",
    answer:
      "Em cerca de 12 dias úteis, contados do pagamento da implantação e do recebimento de materiais e acessos. Com a API oficial, a análise da Meta leva em torno de 20 dias e depende só dela. São estimativas, confirmadas no diagnóstico.",
  },
  {
    question: "E se ele não souber a resposta?",
    answer: "Ele não inventa. Avisa o cliente e passa a conversa para uma pessoa da sua equipe.",
  },
  {
    question: "Funciona com a API oficial ou por QR code?",
    answer:
      "Com as duas. A API oficial é a conexão da Meta, no portfólio da sua empresa. O QR code conecta o número como um aparelho, sem a análise da Meta, e pode pedir nova conexão. A equipe recomenda a melhor opção para a sua operação.",
  },
  {
    question: "A AG LABS atende fora de Rio Verde?",
    answer: "Sim. A AG LABS fica em Rio Verde, Goiás, e implanta o atendente de forma remota em empresas de todo o Brasil.",
  },
];

export interface DemoMessage {
  text: string;
  time: string;
  /** Documento de onde a resposta saiu. */
  source?: string;
}

// Negócios fictícios. As mensagens alternam cliente e atendente.
export const demos: { name: string; initial: string; color: string; messages: DemoMessage[] }[] = [
  {
    name: "Barbearia do Léo",
    initial: "B",
    color: "#B84E2B",
    messages: [
      { text: "Fazem corte infantil? Quanto fica?", time: "19:12" },
      { text: "Fazemos sim. O corte infantil custa R$ 40, de terça a sábado.", time: "19:12", source: "Tabela de serviços" },
      { text: "Consigo levar meus dois filhos amanhã às 10h?", time: "19:13" },
      { text: "Quem confirma o horário é o pessoal da barbearia. Me diz seu nome que eu já deixo o pedido com eles.", time: "19:13" },
    ],
  },
  {
    name: "Clínica Vida Leve",
    initial: "C",
    color: "#1777B8",
    messages: [
      { text: "Boa noite, vocês atendem por convênio?", time: "21:05" },
      { text: "Boa noite! Sim, por convênio de segunda a quinta. Consulta particular, também às sextas.", time: "21:05", source: "Convênios aceitos" },
      { text: "Posso parar meu remédio antes do exame?", time: "21:06" },
      { text: "Isso só a equipe da clínica pode orientar. Não pare por conta própria. Já encaminhei sua pergunta para eles.", time: "21:06" },
    ],
  },
  {
    name: "Loja Trama",
    initial: "L",
    color: "#8A5A12",
    messages: [
      { text: "Comprei um vestido e ficou grande. Troca?", time: "12:31" },
      { text: "Troca sim, em até 30 dias, com a etiqueta e a nota fiscal.", time: "12:31", source: "Política de trocas" },
      { text: "Perdi a nota. E agora?", time: "12:32" },
      { text: "Vou pedir para a equipe localizar sua compra. Qual é o seu nome completo?", time: "12:32" },
    ],
  },
  {
    name: "Cantina da Praça",
    initial: "R",
    color: "#A83244",
    messages: [
      { text: "Tem opção sem glúten?", time: "20:18" },
      { text: "Temos risoto de funghi e salada caprese. A cozinha é a mesma dos outros pratos.", time: "20:18", source: "Cardápio" },
      { text: "Sou celíaca, é seguro?", time: "20:19" },
      { text: "Prefiro que a cozinha responda isso com você. Já chamei alguém da equipe.", time: "20:19" },
    ],
  },
];
