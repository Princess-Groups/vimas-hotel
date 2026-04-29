import { Phone, MessageCircle, Sparkles, Users, Cake, Briefcase } from "lucide-react";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { WhatsAppFloat } from "@/components/site/WhatsAppFloat";
import hall1 from "@/assets/party-hall-1.jpg";
import hall2 from "@/assets/party-hall-2.jpg";
import entrance from "@/assets/gallery-entrance.jpg";

const features = [
  { icon: Users, label: "Spacious Capacity" },
  { icon: Cake, label: "Birthdays & Weddings" },
  { icon: Briefcase, label: "Business Meetings" },
  { icon: Sparkles, label: "Elegant Décor" },
];

const PartyHall = () => (
  <div className="min-h-screen bg-background">
    <Navbar />

    {/* Hero */}
    <section className="relative h-[85vh] min-h-[560px] overflow-hidden">
      <img src={hall1} alt="Vimas party hall banquet" className="absolute inset-0 w-full h-full object-cover" />
      <div className="absolute inset-0" style={{ background: "var(--gradient-hero)" }} />
      <div className="absolute inset-0 bg-gradient-to-t from-bistre via-bistre/30 to-transparent" />
      <div className="relative z-10 h-full container flex flex-col justify-center text-warm-white">
        <span className="text-xs md:text-sm uppercase tracking-[0.4em] text-gold mb-6 animate-fade-in opacity-0" style={{ animationDelay: "0.2s" }}>
          ✦  Party Hall  ✦
        </span>
        <h1 className="font-display text-5xl md:text-7xl lg:text-8xl max-w-4xl leading-[1.05] animate-fade-in-up opacity-0" style={{ animationDelay: "0.4s" }}>
          Celebrate Your <em className="text-gradient-gold not-italic">Special Moments</em> at Vimas
        </h1>
        <p className="mt-6 text-lg md:text-xl text-warm-white/85 max-w-2xl animate-fade-in opacity-0" style={{ animationDelay: "0.8s" }}>
          A spacious, elegant venue for weddings, birthdays, receptions, and corporate gatherings — designed to make every moment unforgettable.
        </p>
        <div className="mt-10 flex flex-wrap gap-4 animate-fade-in opacity-0" style={{ animationDelay: "1.1s" }}>
          <a href="https://wa.me/919843361977?text=Hi,%20I'd%20like%20to%20enquire%20about%20the%20Vimas%20Party%20Hall." className="px-8 py-4 rounded-full bg-gradient-gold text-bistre font-medium uppercase tracking-widest text-sm shadow-gold hover:scale-105 transition-transform">
            Enquire Now
          </a>
          <a href="tel:9843361977" className="px-8 py-4 rounded-full border border-gold/60 text-warm-white uppercase tracking-widest text-sm hover:bg-gold/10 transition-all inline-flex items-center gap-2">
            <Phone className="size-4" /> +91 98433 61977
          </a>
        </div>
      </div>
    </section>

    {/* About */}
    <section className="py-24 bg-gradient-section">
      <div className="container grid md:grid-cols-2 gap-16 items-center">
        <div>
          <span className="text-xs uppercase tracking-[0.4em] text-primary mb-4 block">The Venue</span>
          <h2 className="font-display text-4xl md:text-5xl text-bistre leading-tight">
            A <em className="text-gradient-gold not-italic">Grand Setting</em> for Every Occasion
          </h2>
          <div className="gold-divider my-8 max-w-[120px]" />
          <p className="text-muted-foreground leading-relaxed mb-4">
            From intimate birthdays to grand wedding receptions, the Vimas Party Hall offers a spacious, beautifully
            appointed space with elegant décor, ambient lighting, and dedicated hospitality.
          </p>
          <p className="text-muted-foreground leading-relaxed mb-8">
            Our team works with you to customize seating, stage décor, and catering to make your celebration seamless.
          </p>
          <div className="grid grid-cols-2 gap-4">
            {features.map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-3 p-4 rounded-xl bg-card luxury-border shadow-soft">
                <div className="size-10 rounded-full bg-gradient-gold flex items-center justify-center shrink-0">
                  <Icon className="size-5 text-bistre" />
                </div>
                <span className="text-sm text-bistre font-medium">{label}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="relative group">
          <div className="absolute -inset-4 bg-gradient-gold opacity-20 blur-2xl rounded-full" />
          <div className="relative rounded-2xl overflow-hidden luxury-border shadow-elegant">
            <img src={hall2} alt="Decorated stage at Vimas party hall" loading="lazy" className="w-full h-[520px] object-cover image-zoom" />
          </div>
        </div>
      </div>
    </section>

    {/* Gallery strip */}
    <section className="py-24 bg-bistre">
      <div className="container">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs uppercase tracking-[0.4em] text-gold mb-4 block">Gallery</span>
          <h2 className="font-display text-4xl md:text-5xl text-warm-white">Inside the <em className="text-gradient-gold not-italic">Hall</em></h2>
          <div className="gold-divider mx-auto my-6 max-w-[120px]" />
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {[hall1, hall2, entrance].map((src, i) => (
            <div key={i} className="rounded-2xl overflow-hidden luxury-border shadow-elegant group">
              <img src={src} alt={`Party hall view ${i + 1}`} loading="lazy" className="w-full h-72 object-cover image-zoom" />
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* CTA */}
    <section className="py-24 bg-gradient-section">
      <div className="container max-w-3xl text-center">
        <h2 className="font-display text-4xl md:text-5xl text-bistre">Plan Your <em className="text-gradient-gold not-italic">Celebration</em></h2>
        <div className="gold-divider mx-auto my-6 max-w-[120px]" />
        <p className="text-muted-foreground mb-10">Reach out to check dates, capacity, and customizations for your event.</p>
        <div className="flex flex-wrap gap-4 justify-center">
          <a href="https://wa.me/919843361977?text=Hi,%20I'd%20like%20to%20enquire%20about%20the%20Vimas%20Party%20Hall." target="_blank" rel="noopener noreferrer" className="px-8 py-4 rounded-full bg-[#25D366] text-white font-medium uppercase tracking-widest text-sm hover:scale-105 transition-transform inline-flex items-center gap-2">
            <MessageCircle className="size-5" /> WhatsApp Enquiry
          </a>
          <a href="tel:9843361977" className="px-8 py-4 rounded-full bg-gradient-gold text-bistre font-medium uppercase tracking-widest text-sm shadow-gold hover:scale-105 transition-transform inline-flex items-center gap-2">
            <Phone className="size-5" /> Call Now
          </a>
        </div>
      </div>
    </section>

    <Footer />
    <WhatsAppFloat />
  </div>
);

export default PartyHall;
