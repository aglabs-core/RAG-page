import { useState } from "react";
import { demos } from "./content";
import { Bubble, WhatsAppLink } from "./parts";

/** Demonstração: a pessoa escolhe um negócio de exemplo e lê a conversa dele. */
export function DemoChat() {
  const [selected, setSelected] = useState(0);
  const demo = demos[selected];

  return (
    <div className="lp-chat">
      <div className="lp-chat-side">
        <p className="lp-chat-title">Conversas</p>
        <div className="lp-chat-list">
          {demos.map((item, index) => (
            <button key={item.name} type="button" aria-pressed={index === selected} onClick={() => setSelected(index)}>
              <span aria-hidden="true" className="lp-avatar" style={{ background: item.color }}>{item.initial}</span>
              <span className="lp-chat-preview">
                <strong>{item.name}</strong>
                <span>{item.messages[0].text}</span>
              </span>
            </button>
          ))}
        </div>
        <div className="lp-chat-own">
          <p><strong>E no seu negócio?</strong></p>
          <p>Conte para a Maia o que seus clientes mais perguntam.</p>
          <WhatsAppLink message="Oi, Maia! Quero um atendente para o meu negócio.">Conversar com a Maia</WhatsAppLink>
        </div>
      </div>
      <div className="lp-chat-main">
        <div className="lp-chat-head">
          <span aria-hidden="true" className="lp-avatar" style={{ background: demo.color }}>{demo.initial}</span>
          <div>
            <p><strong>{demo.name}</strong></p>
            <p>Atendente de IA</p>
          </div>
        </div>
        <div className="lp-chat-messages" aria-live="polite">
          {demo.messages.map((message, index) => (
            <Bubble key={message.text} time={message.time} sent={index % 2 === 1}>
              {message.source && (
                <span className="lp-source">
                  <svg width="14" height="16" viewBox="0 0 14 16" aria-hidden="true">
                    <path d="M1 1h8l4 4v10H1zM4 8h6M4 11h6" fill="none" stroke="currentColor" strokeWidth="1.5" />
                  </svg>
                  {message.source}
                </span>
              )}
              {message.text}
            </Bubble>
          ))}
        </div>
      </div>
    </div>
  );
}
