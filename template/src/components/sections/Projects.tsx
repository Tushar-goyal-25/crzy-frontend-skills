import { useState, type ComponentType, type MouseEvent } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import { Github } from "lucide-react";
import { contact, projects } from "@/data/portfolioData";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { EASE, Reveal, TiltCard } from "@/components/motion/primitives";
import { Arrow, Chip, SectionHeading } from "./shared";
import { AgentGridVisual, EngineVisual, GatewayVisual, RouterVisual } from "./ProjectVisuals";

type Project = (typeof projects)[number];

const featured: { name: string; visual: ComponentType; tint: string; tag: string; span: string }[] = [
  { name: "agentgrid", visual: AgentGridVisual, tint: "var(--glow-1)", tag: "Developer tools", span: "md:col-span-7" },
  { name: "WhatsApp Notification Router", visual: RouterVisual, tint: "var(--glow-2)", tag: "Applied AI", span: "md:col-span-5" },
  { name: "Financial Data Processing Engine", visual: EngineVisual, tint: "var(--glow-4)", tag: "Data engineering", span: "md:col-span-5" },
  { name: "Crypto-to-Fiat Payment Gateway", visual: GatewayVisual, tint: "var(--glow-3)", tag: "Fintech · Web3", span: "md:col-span-7" },
];

const categories: { key: string; test: RegExp }[] = [
  { key: "All", test: /.*/ },
  { key: "AI & ML", test: /LLM|Claude|Machine Learning|LSTM|NLP|\bAI\b/i },
  { key: "Web3", test: /Solidity|Web3|Blockchain|XRP|VeChain|crypto/i },
  { key: "Full stack", test: /React|Next|Django|Node|Spring|Supabase/i },
  { key: "Data", test: /SQL|PostgreSQL|ETL|Data|Redis/i },
  { key: "Games", test: /Unity|Game/i },
];

const archive = projects.filter((p) => !featured.some((f) => f.name === p.name));

const shortName = (n: string) => n.split(" - ")[0];

const FeaturedCard = ({ project, cfg, index, onOpen }: { project: Project; cfg: (typeof featured)[number]; index: number; onOpen: () => void }) => {
  const Visual = cfg.visual;
  return (
    <Reveal delay={0.08 * (index % 2)} className={cfg.span}>
      <TiltCard max={5} className="rounded-[2rem]">
        <button
          type="button"
          onClick={onOpen}
          data-cursor="Open"
          className="group flex h-full w-full flex-col overflow-hidden rounded-[2rem] border hairline bg-card/70 text-left"
        >
          <div className="relative h-[260px] overflow-hidden md:h-[300px]">
            <div
              aria-hidden
              className="absolute inset-0 opacity-80 transition-opacity duration-700 group-hover:opacity-100"
              style={{
                background: `radial-gradient(80% 90% at 20% 0%, hsl(${cfg.tint} / 0.35), transparent 60%), radial-gradient(70% 80% at 100% 100%, hsl(${cfg.tint} / 0.2), transparent 60%)`,
              }}
            />
            <div className="grid-bg absolute inset-0 opacity-60" />
            <div className="relative h-full transition-transform duration-700 ease-out group-hover:scale-[1.03]">
              <Visual />
            </div>
          </div>
          <div className="flex flex-1 flex-col gap-4 border-t hairline p-6 md:p-7">
            <div className="flex items-center justify-between gap-4">
              <span className="eyebrow">{cfg.tag}</span>
              <span className="flex h-9 w-9 items-center justify-center rounded-full border hairline transition-all duration-500 group-hover:rotate-45 group-hover:bg-foreground group-hover:text-background">
                <Arrow />
              </span>
            </div>
            <h3 className="text-2xl font-semibold tracking-[-0.035em] md:text-[28px]">{shortName(project.name)}</h3>
            <p className="line-clamp-2 text-[15px] leading-relaxed text-muted-foreground">{project.description}</p>
            <div className="mt-auto flex flex-wrap gap-1.5 pt-2">
              {project.tech.split(",").slice(0, 4).map((t) => (
                <Chip key={t}>{t.trim()}</Chip>
              ))}
            </div>
          </div>
        </button>
      </TiltCard>
    </Reveal>
  );
};

const ProjectDialog = ({ project, onClose }: { project: Project | null; onClose: () => void }) => (
  <Dialog open={!!project} onOpenChange={(o) => !o && onClose()}>
    <DialogContent className="glass max-h-[88vh] max-w-2xl overflow-y-auto rounded-3xl border-0 p-0 sm:rounded-3xl">
      {project && (
        <div>
          <div className="relative h-36 overflow-hidden rounded-t-3xl">
            <div className="absolute inset-0 bg-gradient-to-br from-glow-3/60 via-glow-4/40 to-glow-1/40" />
            <div className="grid-bg absolute inset-0" />
            <div className="absolute bottom-5 left-7 flex gap-2">
              {project.inProgress && <Chip className="bg-background/60">In progress</Chip>}
            </div>
          </div>
          <div className="p-7 md:p-9">
            <DialogTitle className="text-3xl font-semibold tracking-[-0.04em]">{project.name}</DialogTitle>
            <DialogDescription className="mt-3 text-base leading-relaxed text-muted-foreground">
              {project.description}
            </DialogDescription>
            <ul className="mt-7 grid gap-3">
              {project.highlights.map((h, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + i * 0.05, ease: EASE }}
                  className="flex gap-3 text-[15px] leading-relaxed text-foreground/80"
                >
                  <span className="mt-[0.55em] h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-br from-glow-1 to-glow-3" />
                  {h}
                </motion.li>
              ))}
            </ul>
            <div className="mt-7 flex flex-wrap gap-1.5">
              {project.tech.split(",").map((t) => (
                <Chip key={t}>{t.trim()}</Chip>
              ))}
            </div>
            {project.url ? (
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-3 text-sm font-medium text-background transition-transform hover:scale-[1.03]"
              >
                {project.url.includes("github") ? <Github className="h-4 w-4" /> : null}
                {project.url.includes("github") ? "View source" : "Visit live site"} <Arrow />
              </a>
            ) : (
              <p className="mt-8 font-mono text-xs uppercase tracking-[0.15em] text-muted-foreground">
                Private — happy to walk through it on a call
              </p>
            )}
          </div>
        </div>
      )}
    </DialogContent>
  </Dialog>
);

export const Projects = () => {
  const [active, setActive] = useState<Project | null>(null);
  const [filter, setFilter] = useState("All");
  const [hovered, setHovered] = useState<Project | null>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const px = useSpring(mx, { stiffness: 250, damping: 26 });
  const py = useSpring(my, { stiffness: 250, damping: 26 });

  const test = categories.find((c) => c.key === filter)!.test;
  const filtered = archive.filter((p) => test.test(`${p.name} ${p.tech} ${p.description}`));

  const onListMove = (e: MouseEvent) => {
    mx.set(e.clientX);
    my.set(e.clientY);
  };

  return (
    <section id="projects" className="section-pad relative mx-auto max-w-[1400px] scroll-mt-24 py-28 md:py-40">
      <SectionHeading
        index="03"
        eyebrow="Selected work"
        title="Things I've"
        accent="built & shipped."
        aside={
          <a
            href={contact.github}
            target="_blank"
            rel="noopener noreferrer"
            className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm transition-colors hover:bg-foreground/10"
          >
            <Github className="h-4 w-4" /> All repositories <Arrow />
          </a>
        }
      />

      <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
        {featured.map((cfg, i) => {
          const p = projects.find((x) => x.name === cfg.name);
          return p ? <FeaturedCard key={cfg.name} project={p} cfg={cfg} index={i} onOpen={() => setActive(p)} /> : null;
        })}
      </div>

      {/* Index */}
      <div className="mt-28 md:mt-36">
        <div className="mb-8 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow mb-3">Index</p>
            <h3 className="text-4xl font-semibold tracking-[-0.045em] md:text-5xl">
              Everything else <span className="text-muted-foreground">({archive.length})</span>
            </h3>
          </div>
          <div className="flex flex-wrap gap-1 rounded-full border hairline p-1">
            {categories.map((c) => (
              <button
                key={c.key}
                type="button"
                onClick={() => setFilter(c.key)}
                className={`relative rounded-full px-3.5 py-1.5 text-[13px] transition-colors ${filter === c.key ? "text-background" : "text-foreground/75 hover:text-foreground"}`}
              >
                {filter === c.key && (
                  <motion.span layoutId="filter-pill" className="absolute inset-0 rounded-full bg-foreground" transition={{ type: "spring", stiffness: 380, damping: 30 }} />
                )}
                <span className="relative">{c.key}</span>
              </button>
            ))}
          </div>
        </div>

        <motion.ul layout className="border-t hairline" onMouseMove={onListMove} onMouseLeave={() => setHovered(null)}>
          <AnimatePresence mode="popLayout" initial={false}>
            {filtered.map((p, i) => (
              <motion.li
                key={p.name}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.45, ease: EASE }}
                className="border-b hairline"
              >
                <button
                  type="button"
                  onClick={() => setActive(p)}
                  onMouseEnter={() => setHovered(p)}
                  data-cursor="Read"
                  className="group grid w-full grid-cols-[32px_1fr_auto] items-center gap-4 py-6 text-left md:grid-cols-[60px_1.3fr_1fr_40px] md:py-7"
                >
                  <span className="font-mono text-[11px] text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
                  <span className="flex flex-wrap items-center gap-3">
                    <span className="text-xl font-medium tracking-[-0.03em] transition-transform duration-500 ease-out group-hover:translate-x-2 md:text-[26px]">
                      {shortName(p.name)}
                    </span>
                    {p.inProgress && (
                      <span className="rounded-full bg-primary/10 px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.15em] text-primary">
                        Building
                      </span>
                    )}
                  </span>
                  <span className="hidden truncate font-mono text-[11.5px] text-muted-foreground md:block">{p.tech}</span>
                  <span className="flex h-9 w-9 items-center justify-center justify-self-end rounded-full border hairline transition-all duration-500 group-hover:rotate-45 group-hover:bg-foreground group-hover:text-background">
                    <Arrow />
                  </span>
                </button>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      </div>

      {/* Cursor-following preview */}
      <motion.div
        aria-hidden
        style={{ x: px, y: py }}
        className="pointer-events-none fixed left-0 top-0 z-[60] hidden lg:block"
      >
        <AnimatePresence>
          {hovered && (
            <motion.div
              key="preview"
              initial={{ opacity: 0, scale: 0.6, rotate: -6 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.6, rotate: 6 }}
              transition={{ type: "spring", stiffness: 260, damping: 22 }}
              className="ml-8 mt-[-90px] w-[300px] overflow-hidden rounded-2xl border hairline bg-card shadow-2xl"
            >
              <div className="relative h-28 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-glow-3/70 via-glow-4/50 to-glow-1/50" />
                <div className="grid-bg absolute inset-0" />
                <p className="absolute bottom-3 left-4 right-4 truncate text-lg font-semibold text-white">{shortName(hovered.name)}</p>
              </div>
              <p className="line-clamp-3 p-4 text-[13px] leading-relaxed text-muted-foreground">{hovered.description}</p>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      <ProjectDialog project={active} onClose={() => setActive(null)} />
    </section>
  );
};
