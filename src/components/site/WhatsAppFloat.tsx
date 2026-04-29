import { MessageCircle } from "lucide-react";

export const WhatsAppFloat = () => (
  <a
    href="https://wa.me/919843361977?text=Hello%20Hotel%20Vimas%20International,%20I'd%20like%20to%20enquire%20about..."
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Chat on WhatsApp"
    className="fixed bottom-6 right-6 z-40 size-14 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-elegant animate-glow-pulse hover:scale-110 transition-transform"
  >
    <MessageCircle className="size-7" />
  </a>
);
