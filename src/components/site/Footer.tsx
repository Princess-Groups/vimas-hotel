import { Phone, MapPin, MessageCircle } from "lucide-react";
import logo from "@/assets/vimas-logo.png";

export const Footer = () => (
  <footer className="bg-gradient-dark text-warm-white pt-20 pb-8 relative overflow-hidden">
    <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: "radial-gradient(circle at 20% 20%, hsl(var(--gold)/0.4), transparent 40%), radial-gradient(circle at 80% 60%, hsl(var(--gold)/0.3), transparent 40%)" }} />
    <div className="container relative">
      <div className="grid md:grid-cols-3 gap-12 mb-12">
        <div>
          <img
            src={logo}
            alt="Hotel Vimas International logo"
            className="h-20 w-auto mb-4 drop-shadow-[0_2px_12px_hsl(var(--gold)/0.45)]"
          />
          <h3 className="font-display text-3xl text-gold mb-2">Hotel Vimas International</h3>
          <p className="text-warm-white/70 text-sm leading-relaxed">
            Madurai's premium destination for luxury stays, celebrations, and warm Tamil hospitality.
          </p>
          <div className="gold-divider my-6 max-w-[200px]" />
          <p className="text-xs uppercase tracking-[0.3em] text-gold/80">Since 2000 · Renovated 2025</p>
        </div>

        <div>
          <h4 className="font-display text-xl text-gold mb-4">Contact</h4>
          <ul className="space-y-3 text-sm text-warm-white/80">
            <li className="flex items-center gap-3"><MapPin className="size-4 text-gold" /> Madurai, Tamil Nadu</li>
            <li className="flex items-center gap-3"><Phone className="size-4 text-gold" /> <a href="tel:9843361977" className="hover:text-gold">+91 98433 61977</a></li>
            <li className="flex items-center gap-3"><MessageCircle className="size-4 text-gold" /> <a href="https://wa.me/919843361977" className="hover:text-gold">WhatsApp Chat</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-display text-xl text-gold mb-4">Explore</h4>
          <ul className="space-y-2 text-sm text-warm-white/80">
            <li><a href="/#rooms" className="hover:text-gold">Rooms & Suites</a></li>
            <li><a href="/#gallery" className="hover:text-gold">Gallery</a></li>
            <li><a href="/party-hall" className="hover:text-gold">Party Hall</a></li>
            <li><a href="/#contact" className="hover:text-gold">Contact</a></li>
          </ul>
        </div>
      </div>
      <div className="gold-divider mb-6" />
      <p className="text-center text-xs text-warm-white/50 tracking-wider">
        © {new Date().getFullYear()} Hotel Vimas International. All rights reserved.
      </p>
    </div>
  </footer>
);
