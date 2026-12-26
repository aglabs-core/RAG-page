import { SITE_URL } from "@/components/home/content";
import type { Guide } from "./content";

/** JSON-LD próprio de cada página. A organização e o site ficam no index.html. */
export function guideStructuredData(guide: Guide) {
  const url = `${SITE_URL}${guide.path}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: guide.title,
        description: guide.description,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        publisher: { "@id": `${SITE_URL}/#organization` },
        about: {
          "@type": "Service",
          "@id": `${SITE_URL}/#atendente`,
          name: "Atendente de IA para WhatsApp",
          provider: { "@id": `${SITE_URL}/#organization` },
          areaServed: { "@type": "Country", name: "Brasil" },
        },
        inLanguage: "pt-BR",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Atendente de IA para WhatsApp", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: guide.label, item: url },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: guide.faq.map(({ question, answer }) => ({
          "@type": "Question",
          name: question,
          acceptedAnswer: { "@type": "Answer", text: answer },
        })),
      },
    ],
  };
}
