import heroDay from "@/assets/hero-exterior.jpg";

export const Hero = () => {
  return (
    <section id="home" className="relative h-screen min-h-[640px] w-full overflow-hidden">
      <img
        src={heroDay}
        alt="Hotel Vimas exterior at golden hour"
        width={1920}
        height={1080}
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0" style={{ background: "var(--gradient-hero)" }} />
      <div className="absolute inset-0 bg-gradient-to-t from-bistre via-transparent to-transparent" />

      <div className="relative z-10 h-full container flex flex-col justify-center items-start text-warm-white">
        <span className="text-xs md:text-sm uppercase tracking-[0.4em] text-gold mb-6 animate-fade-in opacity-0" style={{ animationDelay: "0.2s" }}>
          ✦  Madurai · Since 2000  ✦
        </span>
        <h1 className="font-display text-5xl md:text-7xl lg:text-8xl leading-[1.05] max-w-4xl animate-fade-in-up opacity-0" style={{ animationDelay: "0.4s" }}>
          Experience <em className="text-gradient-gold not-italic">Luxury</em> & Comfort at Hotel Vimas International
        </h1>
        <p className="mt-6 text-lg md:text-xl text-warm-white/85 max-w-2xl animate-fade-in opacity-0" style={{ animationDelay: "0.8s" }}>
          Serving Madurai with excellence since 2000 — newly renovated in 2025 for a refined, contemporary stay.
        </p>
        <div className="mt-10 flex flex-wrap gap-4 animate-fade-in opacity-0" style={{ animationDelay: "1.1s" }}>
          <a href="#rooms" className="px-8 py-4 rounded-full bg-gradient-gold text-bistre font-medium uppercase tracking-widest text-sm shadow-gold hover:scale-105 transition-transform">
            Book Now
          </a>
          <a href="#rooms" className="px-8 py-4 rounded-full border border-gold/60 text-warm-white uppercase tracking-widest text-sm hover:bg-gold/10 hover:border-gold transition-all">
            View Rooms
          </a>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-float">
        <div className="w-px h-12 bg-gradient-to-b from-transparent via-gold to-transparent" />
      </div>
    </section>
  );
};
