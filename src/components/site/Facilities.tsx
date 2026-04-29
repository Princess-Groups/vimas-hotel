import { Snowflake, Sofa, BellRing, Users, PartyPopper, Wifi } from "lucide-react";

const items = [
  { icon: Snowflake, title: "Air-Conditioned Rooms", desc: "Cool, restful comfort across all premium categories." },
  { icon: Sofa, title: "Modern Interiors", desc: "Newly renovated 2025 — refined décor in every space." },
  { icon: BellRing, title: "Reception & Lobby", desc: "Welcoming 24/7 front desk and elegant lounge area." },
  { icon: Users, title: "Family-Friendly", desc: "Spacious rooms and warm service for families & groups." },
  { icon: PartyPopper, title: "Party Hall", desc: "Spacious banquet for celebrations, meetings & events." },
  { icon: Wifi, title: "Modern Amenities", desc: "Wi-Fi, hot water, fresh linens — all the essentials." },
];

export const Facilities = () => (
  <section id="facilities" className="py-24 md:py-32 bg-bistre text-warm-white">
    <div className="container">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <span className="text-xs uppercase tracking-[0.4em] text-gold mb-4 block">Facilities</span>
        <h2 className="font-display text-4xl md:text-5xl">Crafted for Your <em className="text-gradient-gold not-italic">Comfort</em></h2>
        <div className="gold-divider mx-auto my-6 max-w-[120px]" />
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map(({ icon: Icon, title, desc }) => (
          <div
            key={title}
            className="group p-8 rounded-2xl bg-secondary/40 luxury-border hover:bg-secondary/70 transition-all hover:-translate-y-1"
          >
            <div className="size-14 rounded-full bg-gradient-gold flex items-center justify-center mb-5 group-hover:glow-gold transition-shadow">
              <Icon className="size-6 text-bistre" />
            </div>
            <h3 className="font-display text-2xl text-gold mb-2">{title}</h3>
            <p className="text-warm-white/70 text-sm leading-relaxed">{desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);
