import { useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUp, Calendar, Check, Copy, Github, Instagram, Linkedin } from "lucide-react";
import { toast } from "sonner";
import { contact } from "@/data/portfolioData";
import { ContactForm } from "@/components/Portfolio/ContactForm";
import { ShaderCanvas } from "@/components/fx/ShaderCanvas";
import { Magnetic, Reveal, SplitText } from "@/components/motion/primitives";
import { scrollToHash } from "@/components/site/chrome";
import { Arrow, useLondonTime } from "./shared";

export const Contact = () => {
  const [copied, setCopied] = useState(false);
  const time = useLondonTime();

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      toast.success("Email copied to clipboard");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${contact.email}`;
    }
  };

  return (
    <section id="contact" className="relative isolate scroll-mt-0 overflow-hidden">
      <div aria-hidden className="absolute inset-0 -z-10 opacity-90">
        <ShaderCanvas shader="aurora" colors={["#ff2424", "#7a0014", "#8a929e"]} />
      </div>
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-background via-background/30 to-background" />

      <div className="section-pad mx-auto max-w-[1400px] pb-16 pt-32 md:pt-44">
        <Reveal className="mb-8 flex items-center gap-3">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-pulse-ring rounded-full bg-primary" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
          </span>
          <span className="eyebrow">Open to software engineering roles</span>
        </Reveal>

        <h2 className="max-w-6xl text-[clamp(3rem,10vw,9.5rem)] font-semibold leading-[0.86] tracking-[-0.065em]">
          <SplitText text="Let's build" by="char" stagger={0.03} className="block" />
          <SplitText
            text="something great."
            by="char"
            stagger={0.03}
            delay={0.3}
            className="block font-serif font-normal italic tracking-[-0.04em]"
            gradient
          />
        </h2>

        <div className="mt-16 grid grid-cols-1 gap-4 lg:grid-cols-12 md:mt-24">
          <Reveal className="lg:col-span-7">
            <div className="glass h-full rounded-[2rem] p-6 md:p-9">
              <p className="eyebrow mb-6">Send a message</p>
              <ContactForm />
            </div>
          </Reveal>

          <div className="grid gap-4 lg:col-span-5">
            <Reveal delay={0.1}>
              <a
                href={contact.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="Book"
                className="group relative flex h-full flex-col justify-between gap-10 overflow-hidden rounded-[2rem] bg-foreground p-7 text-background md:p-9"
              >
                <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-gradient-to-br from-glow-1 via-glow-3 to-glow-1 opacity-70 blur-3xl transition-transform duration-700 group-hover:scale-150" />
                <div className="relative flex items-center justify-between">
                  <Calendar className="h-6 w-6" />
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-background text-foreground transition-transform duration-500 group-hover:rotate-45">
                    <Arrow className="h-4 w-4" />
                  </span>
                </div>
                <div className="relative">
                  <p className="text-3xl font-semibold tracking-[-0.04em]">Book a 30-min call</p>
                  <p className="mt-2 opacity-70">Pick a time that suits you — straight into my calendar.</p>
                </div>
              </a>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="glass flex flex-col gap-5 rounded-[2rem] p-7 md:p-9">
                <div>
                  <p className="eyebrow mb-2">Email</p>
                  <button type="button" onClick={copy} className="group flex w-full items-center justify-between gap-3 text-left">
                    <span className="truncate text-lg font-medium tracking-[-0.02em] md:text-xl">{contact.email}</span>
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border hairline transition-colors group-hover:bg-foreground group-hover:text-background">
                      {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                    </span>
                  </button>
                </div>
                <div className="h-px bg-border" />
                <div className="flex items-center justify-between">
                  <div>
                    <p className="eyebrow mb-1">Local time</p>
                    <p className="font-mono text-sm tabular-nums">{time} · London</p>
                  </div>
                  <div className="flex gap-1">
                    {[
                      { href: contact.github, icon: Github, label: "GitHub" },
                      { href: contact.linkedin, icon: Linkedin, label: "LinkedIn" },
                      { href: contact.instagram, icon: Instagram, label: "Instagram" },
                    ].map(({ href, icon: Icon, label }) => (
                      <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="flex h-10 w-10 items-center justify-center rounded-full border hairline transition-colors hover:bg-foreground hover:text-background">
                        <Icon className="h-4 w-4" />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};

export const Footer = () => {
  const { scrollYProgress } = useScroll();
  const x = useTransform(scrollYProgress, [0.85, 1], ["8%", "0%"]);
  const [first, ...rest] = contact.name.split(" ");
  return (
    <footer className="relative overflow-hidden border-t hairline pt-16">
      <div className="section-pad mx-auto flex max-w-[1400px] flex-col justify-between gap-6 md:flex-row md:items-center">
        <p className="max-w-sm text-sm text-muted-foreground">
          Designed &amp; engineered by {contact.name} with React, Three.js, GLSL and Framer Motion.
        </p>
        <Magnetic>
          <button
            type="button"
            onClick={() => scrollToHash("#top")}
            className="glass flex items-center gap-2 rounded-full px-5 py-3 text-sm transition-colors hover:bg-foreground/10"
          >
            Back to top <ArrowUp className="h-4 w-4" />
          </button>
        </Magnetic>
      </div>
      <motion.p
        style={{ x }}
        aria-hidden
        className="mt-10 select-none whitespace-nowrap px-2 text-center text-[20.5vw] font-semibold leading-[0.78] tracking-[-0.07em] text-fade"
      >
        {first}
        <span className="font-serif font-normal italic tracking-[-0.05em]">{rest.join(" ")}</span>
      </motion.p>
      <div className="section-pad mx-auto flex max-w-[1400px] justify-between py-6 font-mono text-[11px] uppercase tracking-[0.15em] text-muted-foreground">
        <span>© {new Date().getFullYear()} {contact.name}</span>
        <span>{contact.location}</span>
      </div>
    </footer>
  );
};
