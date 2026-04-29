import { useState } from "react";
import { X } from "lucide-react";
import heroDay from "@/assets/hero-exterior.jpg";
import reception from "@/assets/gallery-reception.jpg";
import entrance from "@/assets/gallery-entrance.jpg";
import corridor from "@/assets/gallery-corridor.jpg";
import room from "@/assets/room-exec-double.jpg";
import party from "@/assets/party-hall-1.jpg";
import party2 from "@/assets/party-hall-2.jpg";
import balloonEntrance from "@/assets/gallery-balloon-entrance.jpg";
import receptionReal from "@/assets/gallery-reception-real.jpg";
import hallSeating from "@/assets/gallery-hall-seating.jpg";
import roomTwinOne from "@/assets/gallery-room-twin-1.png";
import roomTwinTwo from "@/assets/gallery-room-twin-2.png";
import room1127 from "@/assets/gallery-room-1127.jpg";
import room1128 from "@/assets/gallery-room-1128.jpg";
import room1129 from "@/assets/gallery-room-1129.jpg";
import room1130 from "@/assets/gallery-room-1130.jpg";
import room1131 from "@/assets/gallery-room-1131.jpg";
import room1132 from "@/assets/gallery-room-1132.jpg";
import room1133 from "@/assets/gallery-room-1133.jpg";
import room1134 from "@/assets/gallery-room-1134.jpg";

const images = [
  { src: heroDay, alt: "Hotel exterior — day", span: "md:col-span-2 md:row-span-2" },
  { src: receptionReal, alt: "Reception lobby with festive decor" },
  { src: balloonEntrance, alt: "Grand entrance with balloon arch" },
  { src: entrance, alt: "Decorated entrance" },
  { src: roomTwinOne, alt: "Twin room interior view" },
  { src: room, alt: "Executive room interior", span: "md:col-span-2" },
  { src: roomTwinTwo, alt: "Twin room with warm lighting" },
  { src: room1127, alt: "Compact twin room view" },
  { src: room1128, alt: "Twin room side angle" },
  { src: room1129, alt: "Room balcony and window view" },
  { src: room1130, alt: "Premium room with gold accents", span: "md:col-span-2" },
  { src: room1131, alt: "Premium room wardrobe and bed view" },
  { src: room1132, alt: "Premium room work corner" },
  { src: room1133, alt: "Wash basin area" },
  { src: room1134, alt: "Bathroom shower area" },
  { src: reception, alt: "Reception lobby" },
  { src: hallSeating, alt: "Banquet hall with theatre seating" },
  { src: corridor, alt: "Hotel corridor" },
  { src: party, alt: "Party hall banquet" },
  { src: party2, alt: "Decorated stage" },
];

export const Gallery = () => {
  const [active, setActive] = useState<number | null>(null);

  return (
    <section id="gallery" className="py-24 md:py-32 bg-gradient-section">
      <div className="container">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-[0.4em] text-primary mb-4 block">Gallery</span>
          <h2 className="font-display text-4xl md:text-5xl text-bistre">Moments of <em className="text-gradient-gold not-italic">Elegance</em></h2>
          <div className="gold-divider mx-auto my-6 max-w-[120px]" />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[180px] md:auto-rows-[220px] gap-4">
          {images.map((img, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={`relative overflow-hidden rounded-2xl group luxury-border shadow-soft hover:shadow-gold transition-shadow ${img.span ?? ""}`}
            >
              <img src={img.src} alt={img.alt} loading="lazy" className="w-full h-full object-cover image-zoom gallery-luxury-image" />
              <div className="absolute inset-0 gallery-luxury-overlay transition-all duration-500 flex items-end p-4">
                <span className="text-warm-white text-sm font-medium opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all">
                  {img.alt}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {active !== null && (
        <div
          className="fixed inset-0 z-[60] bg-bistre/95 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in"
          onClick={() => setActive(null)}
        >
          <button className="absolute top-6 right-6 text-warm-white p-2 hover:text-gold" onClick={() => setActive(null)}>
            <X className="size-8" />
          </button>
          <img
            src={images[active].src}
            alt={images[active].alt}
            className="max-w-full max-h-[90vh] rounded-xl shadow-gold luxury-border animate-scale-in gallery-luxury-image"
          />
        </div>
      )}
    </section>
  );
};
