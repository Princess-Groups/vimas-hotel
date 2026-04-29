import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import logo from "@/assets/vimas-logo.png";

const links = [
  { label: "Home", to: "/#home" },
  { label: "About", to: "/#about" },
  { label: "Rooms", to: "/#rooms" },
  { label: "Gallery", to: "/#gallery" },
  { label: "Facilities", to: "/#facilities" },
  { label: "Party Hall", to: "/party-hall" },
  { label: "Contact", to: "/#contact" },
];

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
        scrolled || pathname !== "/"
          ? "bg-bistre/95 backdrop-blur-md shadow-elegant py-3"
          : "bg-transparent py-5"
      )}
    >
      <div className="container flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 group">
          <img
            src={logo}
            alt="Hotel Vimas International logo"
            className="h-12 md:h-14 w-auto drop-shadow-[0_2px_8px_hsl(var(--gold)/0.5)] group-hover:scale-105 transition-transform"
          />
          <span className="flex flex-col leading-tight">
            <span className="font-display text-2xl md:text-3xl text-gold tracking-wide group-hover:text-primary-glow transition-colors">
              Vimas
            </span>
            <span className="text-[10px] md:text-xs uppercase tracking-[0.3em] text-warm-white/70">
              International · Madurai
            </span>
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.to}
              href={l.to}
              className="text-sm uppercase tracking-widest text-warm-white/80 hover:text-gold transition-colors relative after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-px after:w-0 after:bg-gold after:transition-all hover:after:w-full"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#rooms"
            className="px-5 py-2.5 rounded-full bg-gradient-gold text-bistre font-medium text-sm uppercase tracking-wider hover:glow-gold transition-all"
          >
            Book Now
          </a>
        </nav>

        <button
          aria-label="Toggle menu"
          className="lg:hidden text-warm-white p-2"
          onClick={() => setOpen((s) => !s)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden bg-bistre border-t border-gold/20 animate-fade-in">
          <div className="container py-6 flex flex-col gap-4">
            {links.map((l) => (
              <a
                key={l.to}
                href={l.to}
                className="text-warm-white/90 hover:text-gold uppercase tracking-wider text-sm py-2 border-b border-gold/10"
              >
                {l.label}
              </a>
            ))}
            <a href="#rooms" className="mt-2 px-5 py-3 rounded-full bg-gradient-gold text-bistre text-center font-medium uppercase tracking-wider">
              Book Now
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
