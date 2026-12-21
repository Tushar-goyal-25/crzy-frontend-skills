import { GraduationCap, MapPin, Sparkles } from "lucide-react";
import { contact, experience, projects } from "@/data/portfolioData";
import { CountUp, Reveal, ScrollRevealText, SpotlightCard, TiltCard } from "@/components/motion/primitives";

const stats = [
  { to: 30000, suffix: "+", label: "Students represented as VP Science & Engineering" },
  { to: 500, suffix: "+", label: "Students upskilled through industry workshops" },
  { to: projects.length, suffix: "+", label: "Projects shipped across AI, fintech & data" },
  { to: 4500, prefix: "£", suffix: "+", label: "Won at hackathons (EasyA & EncodeClub)" },
];

export const About = () => (
  <section id="about" className="section-pad relative mx-auto max-w-[1400px] scroll-mt-24 py-28 md:py-40">
    <Reveal className="mb-10 flex items-center gap-3">
      <span className="font-mono text-[11px] text-primary">01</span>
      <span className="h-px w-8 bg-border" />
      <span className="eyebrow">About</span>
    </Reveal>

    <ScrollRevealText
      className="max-w-6xl text-[clamp(1.9rem,4.6vw,4.2rem)] font-medium leading-[1.08] tracking-[-0.04em]"
      text="I'm a software engineer who loves the whole journey — from a rough idea on a whiteboard to a product people rely on every day. I build AI agents, full-stack platforms and data systems, lead teams as comfortably as I write code, and sweat the details that make software feel effortless."
    />

    <div className="mt-20 grid grid-cols-1 gap-4 md:mt-28 md:grid-cols-12">
      <Reveal className="md:col-span-5">
        <TiltCard max={7} className="rounded-[2rem]">
          <div className="relative h-[460px] overflow-hidden rounded-[2rem] border hairline md:h-full md:min-h-[560px]">
            <img
              src="/photos/profile.jpeg"
              alt={contact.name}
              className="absolute inset-0 h-full w-full object-cover transition-transform [transition-duration:1600ms] ease-out group-hover/tilt:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6 text-white" style={{ transform: "translateZ(40px)" }}>
              <div>
                <p className="text-2xl font-semibold tracking-[-0.03em]">{contact.name}</p>
                <p className="mt-1 flex items-center gap-1.5 text-sm text-white/70">
                  <MapPin className="h-3.5 w-3.5" /> {contact.location}
                </p>
              </div>
              <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.15em] backdrop-blur-md">
                Open to roles
              </span>
            </div>
          </div>
        </TiltCard>
      </Reveal>

      <div className="grid grid-cols-1 gap-4 md:col-span-7">
      <div className="grid grid-cols-2 gap-4">
      {stats.map((s, i) => (
        <Reveal key={s.label} delay={0.08 * i}>
          <SpotlightCard className="flex h-full min-h-[170px] flex-col justify-between p-5 md:p-6">
            <span className="text-[clamp(2rem,4vw,3.4rem)] font-semibold leading-none tracking-[-0.05em]">
              <CountUp to={s.to} prefix={s.prefix} suffix={s.suffix} />
            </span>
            <span className="mt-6 text-sm leading-snug text-muted-foreground">{s.label}</span>
          </SpotlightCard>
        </Reveal>
      ))}
      </div>

      <Reveal delay={0.1}>
        <SpotlightCard className="relative flex h-full flex-col justify-between gap-8 overflow-hidden p-7 md:flex-row md:items-end" color="var(--glow-2)">
          <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-glow-2/20 blur-3xl" />
          <div className="relative">
            <GraduationCap className="mb-5 h-6 w-6 text-primary" />
            <p className="eyebrow mb-2">Education</p>
            <p className="text-2xl font-semibold tracking-[-0.03em]">BSc Computer Science</p>
            <p className="mt-1 text-muted-foreground">Queen Mary University of London</p>
          </div>
          <div className="relative md:text-right">
            <p className="font-serif text-4xl italic text-gradient">First Class</p>
            <p className="eyebrow mt-1">Honours</p>
          </div>
        </SpotlightCard>
      </Reveal>
      </div>
    </div>

    <Reveal delay={0.1} className="mt-4">
      <SpotlightCard className="flex flex-col items-start justify-between gap-4 p-6 md:flex-row md:items-center" color="var(--glow-4)">
        <div className="flex items-center gap-4">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-glow-1 to-glow-3 text-white">
            <Sparkles className="h-5 w-5" />
          </span>
          <div>
            <p className="eyebrow">Currently</p>
            <p className="text-lg font-medium tracking-[-0.02em]">
              {experience[0].title} · <span className="text-muted-foreground">{experience[0].company}</span>
            </p>
          </div>
        </div>
        <a href="#work" className="font-mono text-xs uppercase tracking-[0.15em] text-primary">
          Experience ↓
        </a>
      </SpotlightCard>
    </Reveal>
  </section>
);
