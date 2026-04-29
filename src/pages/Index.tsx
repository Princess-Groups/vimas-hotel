import { Navbar } from "@/components/site/Navbar";
import { Hero } from "@/components/site/Hero";
import { About } from "@/components/site/About";
import { Rooms } from "@/components/site/Rooms";
import { Gallery } from "@/components/site/Gallery";
import { Facilities } from "@/components/site/Facilities";
import { Contact } from "@/components/site/Contact";
import { Footer } from "@/components/site/Footer";
import { WhatsAppFloat } from "@/components/site/WhatsAppFloat";

const Index = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <main>
      <Hero />
      <About />
      <Rooms />
      <Gallery />
      <Facilities />
      <Contact />
    </main>
    <Footer />
    <WhatsAppFloat />
  </div>
);

export default Index;
