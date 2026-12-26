import type { AnchorHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";
import { whatsapp } from "./content";

/** O símbolo já é o "AG", por isso ao lado vai só "LABS". */
export function Logo() {
  return (
    <>
      <img src="/home/logo-ag.png" alt="AG" width={48} height={30} />
      LABS
    </>
  );
}

interface ButtonLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  outline?: boolean;
}

export function ButtonLink({ outline, className, ...props }: ButtonLinkProps) {
  return <a className={cn("lp-btn", outline && "lp-btn-outline", className)} {...props} />;
}

/** Botão que abre o WhatsApp da AG LABS com a mensagem já escrita. */
export function WhatsAppLink({ message, ...props }: ButtonLinkProps & { message: string }) {
  return <ButtonLink href={whatsapp(message)} target="_blank" rel="noopener noreferrer" {...props} />;
}

interface BubbleProps {
  children: ReactNode;
  time: string;
  /** Mensagem enviada pelo atendente, à direita. */
  sent?: boolean;
  /** Mostra os tiques de lida. */
  read?: boolean;
  className?: string;
}

export function Bubble({ children, time, sent, read, className }: BubbleProps) {
  return (
    <div className={cn("lp-bubble", sent ? "lp-bubble-sent" : "lp-bubble-received", className)}>
      {children}
      <small>
        {time}
        {read && (
          <svg width="17" height="11" viewBox="0 0 17 11" aria-hidden="true">
            <path d="M1 6l3.5 3.5L11 2M7.5 8.8L8.3 9.5 15.5 2" />
          </svg>
        )}
      </small>
    </div>
  );
}

/** Avatar da Maia: os olhos são uma camada à parte para poderem piscar. */
export function Maia({ className }: { className?: string }) {
  return (
    <div className={cn("lp-maia", className)} role="img" aria-label="Maia, atendente de IA da AG LABS">
      <div className="lp-maia-body">
        <img src="/home/maia-corpo.webp" alt="" width={720} height={720} loading="lazy" decoding="async" />
        <img className="lp-maia-eyes" src="/home/maia-olhos.webp" alt="" width={720} height={720} loading="lazy" decoding="async" />
      </div>
    </div>
  );
}
