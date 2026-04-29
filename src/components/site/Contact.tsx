import { Phone, MapPin, MessageCircle } from "lucide-react";

export const Contact = () => (
  <section id="contact" className="py-24 md:py-32 bg-gradient-section">
    <div className="container">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <span className="text-xs uppercase tracking-[0.4em] text-primary mb-4 block">Contact</span>
        <h2 className="font-display text-4xl md:text-5xl text-bistre">We'd Love to <em className="text-gradient-gold not-italic">Welcome You</em></h2>
        <div className="gold-divider mx-auto my-6 max-w-[120px]" />
      </div>

      <div className="grid lg:grid-cols-2 gap-10">
        <div className="space-y-6">
          <div className="p-8 rounded-2xl bg-card luxury-border shadow-soft">
            <h3 className="font-display text-2xl text-bistre mb-6">Reach Us Directly</h3>
            <div className="space-y-5">
              <div className="flex items-start gap-4">
                <div className="size-11 rounded-full bg-gradient-gold flex items-center justify-center shrink-0"><MapPin className="size-5 text-bistre" /></div>
                <div>
                  <div className="text-xs uppercase tracking-widest text-muted-foreground">Location</div>
                  <div className="text-bistre font-medium mt-1">Madurai, Tamil Nadu, India</div>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="size-11 rounded-full bg-gradient-gold flex items-center justify-center shrink-0"><Phone className="size-5 text-bistre" /></div>
                <div>
                  <div className="text-xs uppercase tracking-widest text-muted-foreground">Phone</div>
                  <a href="tel:9843361977" className="text-bistre font-medium mt-1 block hover:text-primary">+91 98433 61977</a>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 mt-8">
              <a href="tel:9843361977" className="flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-bistre text-warm-white text-sm uppercase tracking-wider hover:bg-primary transition-colors">
                <Phone className="size-4" /> Call
              </a>
              <a href="https://wa.me/919843361977" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#25D366] text-white text-sm uppercase tracking-wider hover:opacity-90 transition-opacity">
                <MessageCircle className="size-4" /> WhatsApp
              </a>
            </div>
          </div>
        </div>

        <div className="rounded-2xl overflow-hidden luxury-border shadow-elegant min-h-[400px]">
          <iframe
            title="Hotel Vimas International — Madurai location"
            src="https://www.google.com/maps?q=Madurai,Tamil+Nadu&output=embed"
            className="w-full h-full min-h-[400px] border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </div>
  </section>
);
