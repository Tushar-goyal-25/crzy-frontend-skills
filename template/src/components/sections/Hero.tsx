import { lazy, Suspense, useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useTheme } from "next-themes";
import { ArrowDown, Github, Instagram, Linkedin } from "lucide-react";
import { contact, experience } from "@/data/portfolioData";
import { EASE, Magnetic, RotatingText, SplitText } from "@/components/motion/primitives";
import { Arrow, useLondonTime } from "./shared";

const HeroScene = lazy(() => import("@/components/three/HeroScene"));

const hasWebGL = () => {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
};

const OrbFallback = () => (
  <div className="absolute inset-0 flex items-center justify-center md:justify-end md:pr-[12vw]">
    <div className="relative h-[46vmin] w-[46vmin] animate-float">
      <div className="absolute inset-0 rounded-full bg-[conic-gradient(from_180deg,hsl(var(--glow-1)),hsl(var(--glow-2)),hsl(var(--glow-3)),hsl(var(--glow-1)))] opacity-70 blur-2xl" />
      <div className="absolute inset-[12%] rounded-full bg-[radial-gradient(circle_at_30%_30%,hsl(var(--foreground)/0.5),transparent_60%)] mix-blend-overlay" />
    </div>
  </div>
);

const [firstName, ...restName] = contact.name.split(" ");
const lastName = restName.join(" ");

const roles = ["AI agents", "full-stack products", "data engines", "fintech rails", "delightful interfaces"];

export const Hero = () => {
  const { resolvedTheme } = useTheme();
  const [webgl, setWebgl] = useState<boolean | null>(null);
  const time = useLondonTime();
  const { scrollY } = useScroll();
  const contentY = useTransform(scrollY, [0, 800], [0, -140]);
  const contentOpacity = useTransform(scrollY, [0, 500], [1, 0]);
  const current = experience[0];

  useEffect(() => setWebgl(hasWebGL()), []);

  return (
    <section id="top" className="relative isolate flex min-h-[100svh] flex-col overflow-hidden">
      {/* ambient light */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-[20%] -top-[30%] h-[80vh] w-[80vh] rounded-full bg-glow-4/25 blur-[140px]" />
        <div className="absolute -right-[10%] top-[10%] h-[70vh] w-[70vh] rounded-full bg-glow-3/25 blur-[140px]" />
        <div className="absolute bottom-[-30%] left-[30%] h-[60vh] w-[60vh] rounded-full bg-glow-1/10 blur-[140px]" />
        <div className="grid-bg mask-fade-b absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)]" />
      </div>

      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 -z-[4] h-[65%] bg-gradient-to-t from-background via-background/70 to-transparent md:hidden" />

      {/* 3D */}
      <div aria-hidden className="absolute inset-0 -z-[5]">
        {webgl === false && <OrbFallback />}
        {webgl && (
          <Suspense fallback={<OrbFallback />}>
            <motion.div
              className="absolute inset-0"
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.8, delay: 0.3, ease: EASE }}
            >
              <HeroScene dark={resolvedTheme !== "light"} />
            </motion.div>
          </Suspense>
        )}
      </div>

      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="section-pad relative mx-auto flex w-full max-w-[1400px] flex-1 flex-col justify-end pb-28 pt-32 md:justify-center md:pb-24"
      >
        <motion.a
          href="#work"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: EASE }}
          className="glass mb-8 inline-flex w-fit items-center gap-2.5 rounded-full py-1.5 pl-2 pr-4 text-[12.5px] text-foreground/80 transition-colors hover:text-foreground"
        >
          <span className="relative flex h-5 items-center gap-1.5 rounded-full bg-primary/15 px-2 font-mono text-[10px] uppercase tracking-wider text-primary">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-pulse-ring rounded-full bg-primary" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-primary" />
            </span>
            Now
          </span>
          <span>
            {current.title} <span className="text-muted-foreground">at</span> {current.company.split(" /")[0]}
          </span>
          <Arrow className="h-3 w-3 opacity-60" />
        </motion.a>

        <h1 className="text-[clamp(3.6rem,13vw,11.5rem)] font-semibold leading-[0.84] tracking-[-0.065em]">
          <SplitText text={firstName} by="char" trigger="mount" delay={0.5} stagger={0.045} className="block" />
          <SplitText
            text={`${lastName}.`}
            by="char"
            trigger="mount"
            delay={0.75}
            stagger={0.045}
            className="block font-serif font-normal italic tracking-[-0.04em]"
            gradient
          />
        </h1>

        <motion.div
          initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 1, delay: 1.25, ease: EASE }}
          className="mt-8 max-w-xl"
        >
          <p className="text-[clamp(1.25rem,2.2vw,1.75rem)] font-medium leading-snug tracking-[-0.02em]">
            Software engineer building
            <span className="block font-serif text-[1.35em] font-normal italic tracking-[-0.02em]">
              <RotatingText words={roles} className="pb-1 pr-2 text-primary" />
            </span>
          </p>
          <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-muted-foreground md:text-base">
            Full stack &amp; machine learning. First Class Honours in Computer Science from Queen Mary University
            of London. Based in {contact.location}.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.45, ease: EASE }}
          className="mt-10 flex flex-wrap items-center gap-3"
        >
          <Magnetic>
            <a
              href="#projects"
              data-cursor="View"
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-foreground px-6 py-3.5 text-sm font-medium text-background transition-colors duration-500 hover:text-white"
            >
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-glow-3 via-glow-1 to-glow-3 transition-transform duration-700 ease-out group-hover:translate-x-0" />
              <span className="relative">See my work</span>
              <ArrowDown className="relative h-4 w-4 transition-transform group-hover:translate-y-0.5" />
            </a>
          </Magnetic>
          <Magnetic>
            <a
              href={contact.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="glass inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-medium transition-colors hover:bg-foreground/10"
            >
              Book a call <Arrow />
            </a>
          </Magnetic>
          <div className="ml-1 flex items-center gap-1">
            {[
              { href: contact.github, icon: Github, label: "GitHub" },
              { href: contact.linkedin, icon: Linkedin, label: "LinkedIn" },
              { href: contact.instagram, icon: Instagram, label: "Instagram" },
            ].map(({ href, icon: Icon, label }) => (
              <Magnetic key={label} strength={0.5}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-11 w-11 items-center justify-center rounded-full text-foreground/70 transition-colors hover:bg-foreground/10 hover:text-foreground"
                >
                  <Icon className="h-[18px] w-[18px]" />
                </a>
              </Magnetic>
            ))}
          </div>
        </motion.div>
      </motion.div>

      {/* bottom bar */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.8 }}
        className="section-pad absolute inset-x-0 bottom-6 mx-auto flex w-full max-w-[1400px] items-end justify-between font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground"
      >
        <span className="hidden sm:block">
          London <span className="tabular-nums text-foreground/80">{time}</span>
        </span>
        <a href="#about" className="flex flex-col items-center gap-2" aria-label="Scroll to about">
          <span className="flex h-9 w-5 justify-center rounded-full border border-foreground/25 pt-1.5">
            <span className="h-1.5 w-1 animate-scroll-dot rounded-full bg-foreground/70" />
          </span>
          <span className="hidden md:block">Scroll</span>
        </a>
        <span className="hidden sm:block">51.52° N, 0.04° W</span>
      </motion.div>
    </section>
  );
};
