import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { experience } from "@/data/portfolioData";
import { Reveal, SpotlightCard } from "@/components/motion/primitives";
import { SectionHeading } from "./shared";

const years = experience.flatMap((j) => j.period.match(/\d{4}/g) ?? []).map(Number);
const startYear = Math.min(...years);

const monogram = (company: string) =>
  company
    .replace(/\(.*?\)/g, "")
    .split(/[\s/]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();

const hues = ["var(--glow-1)", "var(--glow-2)", "var(--glow-3)", "var(--glow-4)"];

export const Experience = () => {
  const list = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: list, offset: ["start 0.7", "end 0.6"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <section id="work" className="section-pad relative mx-auto max-w-[1400px] scroll-mt-24 py-28 md:py-40">
      <SectionHeading
        index="02"
        eyebrow="Experience"
        title="Where I've"
        accent="made an impact."
        aside={
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
            {startYear} — Present · {experience.length} roles
          </p>
        }
      />

      <ol ref={list} className="relative">
        <div aria-hidden className="absolute bottom-0 left-[19px] top-0 w-px bg-border md:left-[219px]" />
        <motion.div
          aria-hidden
          style={{ scaleY }}
          className="absolute bottom-0 left-[19px] top-0 w-px origin-top bg-gradient-to-b from-glow-1 via-glow-2 to-glow-3 md:left-[219px]"
        />

        {experience.map((job, idx) => {
          const current = /present/i.test(job.period);
          const hue = hues[idx % hues.length];
          return (
            <Reveal as="li" key={job.title + job.company} className="relative grid grid-cols-[40px_1fr] gap-4 pb-6 md:grid-cols-[200px_40px_1fr] md:gap-0 md:pb-8">
              <div className="hidden pr-8 pt-7 text-right md:block">
                <p className="font-mono text-[12px] text-foreground/80">{job.period}</p>
                <p className="mt-1 font-mono text-[11px] text-muted-foreground">{job.location}</p>
              </div>

              <div className="relative flex justify-center pt-7">
                <span className="relative z-10 flex h-3 w-3 items-center justify-center rounded-full border-2 border-background" style={{ background: `hsl(${hue})` }}>
                  {current && <span className="absolute inline-flex h-full w-full animate-pulse-ring rounded-full" style={{ background: `hsl(${hue})` }} />}
                </span>
              </div>

              <SpotlightCard color={hue} className="p-6 md:ml-4 md:p-8">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="flex items-start gap-4">
                    {job.logo ? (
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-2xl border hairline bg-white shadow-lg">
                        <img src={job.logo} alt={`${job.company} logo`} loading="lazy" className="h-full w-full object-contain p-1.5" />
                      </span>
                    ) : (
                      <span
                        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl font-mono text-sm font-medium text-white shadow-lg"
                        style={{ background: `linear-gradient(135deg, hsl(${hue}), hsl(${hue} / 0.55))` }}
                      >
                        {monogram(job.company)}
                      </span>
                    )}
                    <div>
                      <h3 className="text-xl font-semibold tracking-[-0.025em] md:text-2xl">{job.title}</h3>
                      <p className="mt-0.5 text-muted-foreground">{job.company}</p>
                      <p className="mt-1 font-mono text-[11px] text-muted-foreground md:hidden">
                        {job.period} · {job.location}
                      </p>
                    </div>
                  </div>
                  {current && (
                    <span className="rounded-full bg-primary/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.15em] text-primary ring-1 ring-primary/30">
                      Current
                    </span>
                  )}
                </div>
                <ul className="mt-6 grid gap-3">
                  {job.achievements.map((a, i) => (
                    <li key={i} className="flex gap-3 text-[15px] leading-relaxed text-foreground/75">
                      <span className="mt-[0.6em] h-1 w-1 shrink-0 rounded-full" style={{ background: `hsl(${hue})` }} />
                      {a}
                    </li>
                  ))}
                </ul>
              </SpotlightCard>
            </Reveal>
          );
        })}
      </ol>
    </section>
  );
};
