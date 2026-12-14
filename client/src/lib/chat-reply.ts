/** Só mensagens textuais da resposta final. Um HTTP 200 sem conteúdo não confirma atendimento. */
const fields = ["response", "message", "output", "text", "content", "reply", "answer"];
function displayable(input: unknown): string | null {
  if (typeof input !== "string") return null;
  const value = input.trim();
  if (!value || /<[!/?a-z][^>]*>/i.test(value) || /^[{<]/.test(value) || /^\[(?![^\]\n]+\]\()/.test(value)) return null;
  if (/^(?:ok|success|accepted|indisponível|serviço indisponível|unavailable|undefined|null|true|false|workflow (?:was |has been )?started)[.!]?$/i.test(value)) return null;
  if (/^(?:erro(?:\s|:|$)|error(?:\s|:|$)|node(?:api|operation)error|internal server error|bad gateway|gateway timeout|there was an error executing the workflow|the requested webhook|no respond to webhook|service unavailable|\d{3} (?:error|bad|forbidden|not found|internal))/i.test(value)) return null;
  return value;
}

export function parseChatReply(body: string): string | null {
  let data: unknown;
  try { data = JSON.parse(body); }
  catch { return displayable(body); }
  const item: unknown = Array.isArray(data) ? data[0] : data;
  if (typeof item === "string") return displayable(item);
  if (!item || typeof item !== "object" || Array.isArray(item)) return null;
  const row = item as Record<string, unknown>;
  if (row.error || row.errors || row.ok === false || row.success === false || ["error", "failed", "failure"].includes(String(row.status).toLowerCase())
    || Number(row.status) >= 400 || Number(row.statusCode) >= 400 || Number(row.code) >= 400) return null;
  for (const key of fields) {
    const text = displayable(row[key]);
    if (text) return text;
  }
  return null;
}

/** O limite cobre tanto a espera inicial quanto a leitura da resposta. Não repetir o POST. */
export async function requestChatReply(send: (signal: AbortSignal) => Promise<Response>, timeoutMs = 25_000): Promise<string> {
  const controller = new AbortController();
  let timeout: ReturnType<typeof setTimeout> | undefined;
  const deadline = new Promise<never>((_, reject) => {
    timeout = setTimeout(() => {
      controller.abort();
      reject(new Error("Tempo de espera excedido"));
    }, timeoutMs);
  });
  try {
    const receive = async () => {
      const response = await send(controller.signal);
      // A opção Text do fluxo envia text/html por padrão, mesmo para texto puro.
      // Recusar respostas intermediárias e marcação no corpo. Nunca renderizar HTML.
      if (!response.ok || response.status === 202) {
        throw new Error("Resposta indisponível");
      }
      const text = parseChatReply(await response.text());
      if (!text) throw new Error("Resposta não confirmada");
      return text;
    };
    return await Promise.race([receive(), deadline]);
  } finally {
    clearTimeout(timeout);
  }
}
