import { useState } from "react";
import { CommandPalette } from "@/components/Portfolio/CommandPalette";
import { Navbar, Preloader, ScrollProgress, SmoothScroll } from "@/components/site/chrome";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Experience } from "@/components/sections/Experience";
import { Projects } from "@/components/sections/Projects";
import { Products } from "@/components/sections/Products";
import { Skills } from "@/components/sections/Skills";
import { Moments } from "@/components/sections/Moments";
import { Awards } from "@/components/sections/Awards";
import { Contact, Footer } from "@/components/sections/Contact";

const Home = () => {
  const [paletteOpen, setPaletteOpen] = useState(false);

  return (
    <div className="relative min-h-screen bg-background text-foreground">
      <SmoothScroll />
      <Preloader />
      <ScrollProgress />
      <div aria-hidden className="noise" />
      <CommandPalette open={paletteOpen} setOpen={setPaletteOpen} />
      <Navbar onOpenPalette={() => setPaletteOpen(true)} />

      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Products />
        <Skills />
        <Moments />
        <Awards />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default Home;
