// Endereços das páginas de busca. Ficam separados dos textos para o servidor e
// o roteador conhecerem as rotas sem carregar o conteúdo inteiro.
export const GUIDE_PATHS = [
  "/atendente-de-ia-para-clinicas",
  "/atendente-de-ia-para-lojas",
  "/atendente-de-ia-para-contabilidade",
  "/quanto-custa-atendente-de-ia",
] as const;

export type GuidePath = (typeof GUIDE_PATHS)[number];
