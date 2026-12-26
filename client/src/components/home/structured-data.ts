import { SITE_URL, faq, homeSeo, plans, type Plan } from "./content";

const ORGANIZATION = { "@id": `${SITE_URL}/#organization` };

function monthlyPrice(plan: Plan) {
  return {
    "@type": "UnitPriceSpecification",
    name: "Mensalidade",
    // Nos planos "a partir de", o valor é um piso, não o preço final.
    ...(plan.startingAt ? { minPrice: plan.price } : { price: plan.price }),
    priceCurrency: "BRL",
    unitCode: "MON",
  };
}

function setupPrice(plan: Plan) {
  return {
    "@type": "PriceSpecification",
    name: "Implantação",
    ...(plan.startingAt ? { minPrice: plan.setup } : { price: plan.setup }),
    priceCurrency: "BRL",
  };
}

/** JSON-LD próprio da home. A organização e o site ficam no index.html. */
export function homeStructuredData() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${SITE_URL}/#webpage`,
        url: `${SITE_URL}/`,
        name: homeSeo.title,
        description: homeSeo.description,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": `${SITE_URL}/#atendente` },
        inLanguage: "pt-BR",
        primaryImageOfPage: `${SITE_URL}/opengraph.jpg`,
      },
      {
        "@type": "Service",
        "@id": `${SITE_URL}/#atendente`,
        name: "Atendente de IA para WhatsApp",
        serviceType: "Atendente virtual com inteligência artificial para WhatsApp",
        url: `${SITE_URL}/`,
        provider: ORGANIZATION,
        areaServed: { "@type": "Country", name: "Brasil" },
        description:
          "Responde pelo WhatsApp 24 horas por dia com base nas informações aprovadas do negócio, registra nome e contato e encaminha para a equipe o que não encontra na base.",
        offers: plans.map((plan) => ({
          "@type": "Offer",
          name: `Plano ${plan.name}`,
          description: plan.description,
          url: `${SITE_URL}/#planos`,
          seller: ORGANIZATION,
          priceSpecification: plan.setup ? [monthlyPrice(plan), setupPrice(plan)] : monthlyPrice(plan),
        })),
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE_URL}/#faq`,
        mainEntity: faq.map(({ question, answer }) => ({
          "@type": "Question",
          name: question,
          acceptedAnswer: { "@type": "Answer", text: answer },
        })),
      },
    ],
  };
}
