import { FaWhatsapp } from "react-icons/fa";
import { messages, whatsappLink } from "../lib/whatsapp";

export default function WhatsAppButton({
  message = messages.general(),
  label = "Chat on WhatsApp",
  floating = false,
  className = "",
}) {
  return (
    <a
      href={whatsappLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className={
        floating
          ? "fixed bottom-5 right-5 z-30 grid place-items-center w-14 h-14 rounded-full bg-[#25D366] text-white shadow-lg hover:bg-[#1ebe5b] transition-colors"
          : `btn-whatsapp ${className}`
      }
    >
      <FaWhatsapp size={floating ? 30 : 20} aria-hidden="true" />
      {!floating && label}
    </a>
  );
}
