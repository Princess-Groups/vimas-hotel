import execDouble from "@/assets/room-exec-double.jpg";
import execSingle from "@/assets/room-exec-single.jpg";
import deluxeDouble from "@/assets/room-deluxe-double.jpg";
import deluxeSingle from "@/assets/room-deluxe-single.jpg";
import standardDouble from "@/assets/room-standard-double.jpg";
import standardSingle from "@/assets/room-standard-single.jpg";

const rooms = [
  { name: "Executive Double", price: 2750, img: execDouble, desc: "Spacious A/C room with king bed, premium linens, and modern amenities." },
  { name: "Executive Single", price: 1950, img: execSingle, desc: "Elegant single occupancy with refined comfort and warm wood accents." },
  { name: "Deluxe Double", price: 2350, img: deluxeDouble, desc: "Comfortable A/C double with stylish décor — perfect for couples & families." },
  { name: "Deluxe Single", price: 1499, img: deluxeSingle, desc: "Cozy A/C single room with all essential modern comforts." },
  { name: "Standard Non A/C Double", price: 1450, img: standardDouble, desc: "Clean, simple double room with ceiling fan — affordable comfort." },
  { name: "Standard Non A/C Single", price: 999, img: standardSingle, desc: "Budget-friendly single room with all basics for a restful stay." },
];

export const Rooms = () => (
  <section id="rooms" className="py-24 md:py-32 bg-bistre text-warm-white relative overflow-hidden">
    <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "radial-gradient(circle at 30% 20%, hsl(var(--gold)/0.4), transparent 50%)" }} />
    <div className="container relative">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <span className="text-xs uppercase tracking-[0.4em] text-gold mb-4 block">Our Rooms</span>
        <h2 className="font-display text-4xl md:text-5xl">Stay in <em className="text-gradient-gold not-italic">Refined Comfort</em></h2>
        <div className="gold-divider mx-auto my-6 max-w-[120px]" />
        <p className="text-warm-white/70">Choose from six thoughtfully designed room categories, each crafted for restful luxury at honest prices.</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {rooms.map((r, i) => (
          <article
            key={r.name}
            className="group rounded-2xl overflow-hidden bg-card text-card-foreground shadow-elegant hover:shadow-gold transition-all duration-500 hover:-translate-y-2 luxury-border"
            style={{ animationDelay: `${i * 0.1}s` }}
          >
            <div className="relative h-64 overflow-hidden">
              <img src={r.img} alt={r.name} loading="lazy" width={1280} height={896} className="w-full h-full object-cover image-zoom" />
              <div className="absolute top-4 right-4 bg-gradient-gold text-bistre px-4 py-2 rounded-full font-medium text-sm shadow-gold">
                ₹{r.price.toLocaleString("en-IN")}<span className="text-xs opacity-80">/night</span>
              </div>
            </div>
            <div className="p-6">
              <h3 className="font-display text-2xl text-bistre group-hover:text-primary transition-colors">{r.name}</h3>
              <p className="text-sm text-muted-foreground mt-2 mb-5 leading-relaxed">{r.desc}</p>
              <a
                href={`https://wa.me/919843361977?text=Hi,%20I'd%20like%20to%20book%20the%20${encodeURIComponent(r.name)}%20at%20Hotel%20Vimas.`}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-bistre text-warm-white text-sm uppercase tracking-wider hover:bg-primary transition-colors"
              >
                Book Now →
              </a>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);
