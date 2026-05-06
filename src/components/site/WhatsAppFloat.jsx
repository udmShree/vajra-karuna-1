import { FaWhatsapp } from "react-icons/fa";

export default function WhatsAppFloat() {
  // Your WhatsApp Number (with country code)
  const phoneNumber = "919999999999";

  // Default Message
  const message = "Hello, I need help";

  // WhatsApp URL
  const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
    message
  )}`;

  return (
    <div className="fixed bottom-5 right-5 z-[999999]">
      <a
        href={whatsappURL}
        target="_blank"
        rel="noopener noreferrer"
        className="
          relative
          flex
          items-center
          justify-center
          w-16
          h-16
          rounded-full
          bg-[#25D366]
          shadow-2xl
          hover:scale-110
          transition-all
          duration-300
        "
      >
        {/* Pulse Animation */}
        <span
          className="
            absolute
            inline-flex
            h-full
            w-full
            rounded-full
            bg-[#25D366]
            opacity-40
            animate-ping
          "
        ></span>

        {/* WhatsApp Icon */}
        <FaWhatsapp className="relative text-white text-4xl" />
      </a>
    </div>
  );
}