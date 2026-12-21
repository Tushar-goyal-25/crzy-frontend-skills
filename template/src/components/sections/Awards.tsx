import { Award, Medal, Trophy } from "lucide-react";
import { achievements, certifications } from "@/data/portfolioData";
import { CountUp, Reveal, TiltCard } from "@/components/motion/primitives";
import { Arrow, SectionHeading } from "./shared";

const prizeParts = (prize: string) => {
  const n = Number(prize.replace(/[^\d.]/g, ""));
  const prefix = prize.trim().startsWith("£") ? "£" : "";
  const suffix = prefix ? "" : ` ${prize.replace(/[\d.,\s£]/g, "")}`;
  return { n, prefix, suffix };
};

export const Awards = () => (
  <section id="awards" className="section-pad relative mx-auto max-w-[1400px] scroll-mt-24 py-28 md:py-40">
    <SectionHeading index="07" eyebrow="Recognition" title="Awards &" accent="certifications." />

    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      {achievements.map((a, i) => {
        const { n, prefix, suffix } = prizeParts(a.prize);
        const Icon = i === 0 ? Trophy : Medal;
        return (
          <Reveal key={a.title} delay={i * 0.1}>
            <TiltCard max={6} className="rounded-[2rem]">
              <div className="border-beam h-full rounded-[2rem]">
                <a
                  href={a.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="Code"
                  className="group relative flex h-full min-h-[300px] flex-col justify-between overflow-hidden rounded-[calc(2rem-1px)] bg-card p-7 md:p-9"
                >
                  <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-gradient-to-br from-glow-1/25 to-glow-3/20 blur-3xl transition-transform duration-700 group-hover:scale-125" />
                  <div className="relative flex items-start justify-between">
                    <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#ff3b3b] to-[#8a0014] text-white shadow-[0_10px_40px_-10px_rgba(255,36,36,0.7)]">
                      <Icon className="h-6 w-6" />
                    </span>
                    <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">{a.date}</span>
                  </div>
                  <div className="relative">
                    <p className="text-[clamp(3rem,6vw,5rem)] font-semibold leading-none tracking-[-0.06em]">
                      <CountUp to={n} prefix={prefix} />
                      <span className="text-[0.4em] tracking-[-0.02em] text-muted-foreground">{suffix}</span>
                    </p>
                    <h3 className="mt-5 flex items-center gap-2 text-2xl font-semibold tracking-[-0.03em]">
                      {a.title}
                      <Arrow className="opacity-0 transition-all duration-500 group-hover:translate-x-1 group-hover:opacity-100" />
                    </h3>
                    <p className="mt-1 text-muted-foreground">{a.description}</p>
                  </div>
                </a>
              </div>
            </TiltCard>
          </Reveal>
        );
      })}
    </div>

    <div className="mt-4 overflow-hidden rounded-[2rem] border hairline bg-card/60">
      {certifications.map((c, i) => (
        <Reveal key={c.title} delay={i * 0.05}>
          <a
            href={c.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative grid grid-cols-[auto_1fr_auto] items-center gap-5 border-b hairline px-6 py-5 transition-colors last:border-b-0 hover:bg-foreground/[0.03] md:px-8 md:py-6"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-xl border hairline bg-foreground/[0.04]">
              <Award className="h-4 w-4 text-primary" />
            </span>
            <span>
              <span className="block text-base font-medium tracking-[-0.015em] md:text-lg">{c.title}</span>
              <span className="mt-0.5 block font-mono text-[10.5px] uppercase tracking-[0.15em] text-muted-foreground">{c.icon}</span>
            </span>
            <span className="flex h-9 w-9 items-center justify-center rounded-full border hairline transition-all duration-500 group-hover:rotate-45 group-hover:bg-foreground group-hover:text-background">
              <Arrow />
            </span>
          </a>
        </Reveal>
      ))}
    </div>
  </section>
);
