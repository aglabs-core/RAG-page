import { MessageCircle } from "lucide-react";
import { useChatbot } from "@/components/ChatbotContext";

export default function ChatButton() {
  const { isOpen, openChat } = useChatbot();

  return (
    <button type="button" className="lp-chat-button" onClick={openChat} aria-label="Abrir chat com IA" aria-expanded={isOpen}>
      <MessageCircle aria-hidden="true" />
    </button>
  );
}
