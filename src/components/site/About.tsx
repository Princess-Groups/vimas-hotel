import receptionImg from "@/assets/gallery-reception.jpg";

export const About = () => (
  <section id="about" className="py-24 md:py-32 bg-gradient-section">
    <div className="container grid md:grid-cols-2 gap-16 items-center">
      <div className="relative group">
        <div className="absolute -inset-4 bg-gradient-gold opacity-20 blur-2xl rounded-full group-hover:opacity-40 transition-opacity" />
        <div className="relative rounded-2xl overflow-hidden luxury-border shadow-elegant">
          <img src={receptionImg} alt="Hotel Vimas elegant reception lobby" loading="lazy" width={1280} height={896} className="w-full h-[500px] object-cover image-zoom" />
        </div>
        <div className="absolute -bottom-6 -right-6 bg-bistre text-warm-white px-8 py-6 rounded-xl shadow-gold luxury-border">
          <div className="font-display text-4xl text-gold">25+</div>
          <div className="text-xs uppercase tracking-widest text-warm-white/80">Years of Hospitality</div>
        </div>
      </div>

      <div>
        <span className="text-xs uppercase tracking-[0.4em] text-primary mb-4 block">About Us</span>
        <h2 className="font-display text-4xl md:text-5xl text-bistre leading-tight">
          A Legacy of <em className="text-gradient-gold not-italic">Warm Hospitality</em> in the Heart of Madurai
        </h2>
        <div className="gold-divider my-8 max-w-[120px]" />
        <p className="text-muted-foreground leading-relaxed mb-4">
          Hotel Vimas International is Madurai's trusted premium stay, blending modern comfort with the timeless warmth
          of South Indian hospitality. Established in <strong className="text-bistre">2000</strong>, we have welcomed
          travellers, families, and pilgrims with care for over two decades.
        </p>
        <p className="text-muted-foreground leading-relaxed mb-8">
          Newly renovated in <strong className="text-bistre">2025</strong>, every corner now features refined interiors,
          modern amenities, and an atmosphere designed for restful, memorable stays — without compromising on affordability.
        </p>
        <div className="grid grid-cols-3 gap-4">
          {[
            { n: "2000", l: "Established" },
            { n: "2025", l: "Renovated" },
            { n: "10K+", l: "Happy Guests" },
          ].map((s) => (
            <div key={s.l} className="text-center p-4 rounded-xl bg-card luxury-border shadow-soft">
              <div className="font-display text-2xl text-primary">{s.n}</div>
              <div className="text-xs uppercase tracking-wider text-muted-foreground mt-1">{s.l}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);
