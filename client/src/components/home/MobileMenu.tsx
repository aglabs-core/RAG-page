import { useRef } from "react";
import { Menu, X } from "lucide-react";
import { useChatbot } from "@/components/ChatbotContext";

interface MobileMenuProps {
  links: { label: string; href: string }[];
}

/**
 * Menu do celular. É um <details> para abrir mesmo antes de o JavaScript
 * chegar. O chat do site fica aqui, porque o botão flutuante cobriria o texto.
 */
export function MobileMenu({ links }: MobileMenuProps) {
  const { openChat } = useChatbot();
  const details = useRef<HTMLDetailsElement>(null);

  function close() {
    details.current?.removeAttribute("open");
  }

  return (
    <details
      ref={details}
      className="lp-menu"
      onKeyDown={(event) => event.key === "Escape" && close()}
      onBlur={(event) => {
        // Só fecha quando o foco vai para outro ponto da página.
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) close();
      }}
    >
      <summary aria-label="Menu">
        <Menu aria-hidden="true" />
        <X aria-hidden="true" />
      </summary>
      <nav aria-label="Menu do celular">
        {links.map(({ label, href }) => <a key={href} href={href} onClick={close}>{label}</a>)}
        <button type="button" onClick={() => { close(); openChat(); }}>Conversar no chat do site</button>
      </nav>
    </details>
  );
}
