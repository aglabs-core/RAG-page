import { test } from "node:test";
import assert from "node:assert/strict";
import { parseChatReply, requestChatReply } from "./chat-reply";

test("conserva texto e os formatos do fluxo, sem serializar dados internos", () => {
  for (const key of ["response","message","output","text","content","reply","answer"]) {
    for (const item of ["Olá", { [key]: "Olá", internal: "oculto" }]) {
      assert.equal(parseChatReply(JSON.stringify(item)), "Olá");
      assert.equal(parseChatReply(JSON.stringify([item])), "Olá");
    }
  }
  assert.equal(parseChatReply(" Bom dia! "), "Bom dia!");
  assert.equal(parseChatReply("[Detalhes](https://example.invalid/)"), "[Detalhes](https://example.invalid/)");
});
test("não afirma entrega com resposta automática, vazia, falha ou metadados", () => {
  for (const raw of ["", "   ", "{}", "[]", "[{}]", "null", "0", "true", "OK", "Workflow was started", "Bad Gateway", "<html>falha", "{quebrado", "[", "Error: falha",
    ...[{ output: {} }, { message:"Workflow was started" }, { internal:"privado" }, { message:"detalhes", error:"falha" }, { message:"detalhes", code:404 }, { status:503, message:"interno" }, { status:"FAILED", text:"interno" }, { success:false, message:"inválido" }, ["{}"]].map(x => JSON.stringify(x))]) assert.equal(parseChatReply(raw), null);
});
test("não repassa erro HTTP, HTML, erro de rede ou confirmação vazia", async () => {
  for (const response of [new Response("falhou", {status:503}), new Response("indisponível",{headers:{"Content-Type":"text/html"}}),new Response(null,{status:204}),new Response("{}")]) {
    await assert.rejects(requestChatReply(async () => response));
  }
  await assert.rejects(requestChatReply(async () => { throw new Error("rede"); }));
  assert.equal(await requestChatReply(async () => new Response("Posso ajudar?")), "Posso ajudar?");
});
test("tempo esgotado interrompe a requisição uma única vez, inclusive se o corpo travar", async () => {
  for (const body of [false, true]) {
    let calls = 0, aborted = 0;
    await assert.rejects(requestChatReply(async signal => {
      calls++;
      signal.addEventListener("abort", () => { aborted++; });
      return body ? new Response(new ReadableStream()) : new Promise<Response>(() => {});
    }, 20), /Tempo de espera/);
    assert.deepEqual([calls, aborted],[1,1]);
  }
});
test("aceita texto simples sob o tipo padrão do fluxo, sem aceitar documento ou resposta intermediária", async () => {
  const receive = (value: string, status = 200) => requestChatReply(async () =>
    new Response(value, {status, headers: {"Content-Type":"text/html; charset=utf-8"}}));
  assert.equal(await receive("Em qual dia posso ajudar?"), "Em qual dia posso ajudar?");
  assert.equal(await receive(JSON.stringify({output: "Posso ajudar?"})), "Posso ajudar?");
  for (const value of ["<iframe srcdoc='texto'></iframe>", "Aguarde <html lang='pt'>", "Falha <p>Detalhes internos</p>", "Erro: sem conexão", "Workflow was started"]) {
    await assert.rejects(receive(value));
  }
  await assert.rejects(receive("Recebido", 202));
});
