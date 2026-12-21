import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { skillCategories } from "@/data/portfolioData";
import { EASE, Reveal, SpotlightCard, VelocityMarquee } from "@/components/motion/primitives";
import { SectionHeading } from "./shared";

const technical = Object.entries(skillCategories).filter(([k]) => k !== "Soft Skills");
const sphereSkills = Array.from(new Set(technical.flatMap(([, v]) => v)));
const marqueeA = [...skillCategories["AI & LLMs"].slice(0, 6), ...skillCategories.Languages, ...skillCategories.Frameworks];
const marqueeB = [...skillCategories.Specializations, ...skillCategories["Cloud & Tools"]];

/* 3D tag sphere — Fibonacci-distributed labels rotated in CSS 3D, steered by the pointer. */
const TagSphere = ({ items }: { items: string[] }) => {
  const wrap = useRef<HTMLDivElement>(null);
  const nodes = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const n = items.length;
    const pts = items.map((_, i) => {
      const y = 1 - (i / (n - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const th = Math.PI * (3 - Math.sqrt(5)) * i;
      return { x: Math.cos(th) * r, y, z: Math.sin(th) * r };
    });
    let ax = 0.0016;
    let ay = 0.0032;
    let tx = ax;
    let ty = ay;
    let raf = 0;
    let visible = false;
    let dragging = false;
    let last = { x: 0, y: 0 };

    const rotate = (p: { x: number; y: number; z: number }, a: number, b: number) => {
      const cy = Math.cos(b), sy = Math.sin(b), cx = Math.cos(a), sx = Math.sin(a);
      const x1 = p.x * cy + p.z * sy;
      const z1 = -p.x * sy + p.z * cy;
      const y1 = p.y * cx - z1 * sx;
      const z2 = p.y * sx + z1 * cx;
      p.x = x1; p.y = y1; p.z = z2;
    };

    const render = () => {
      const R = el.clientWidth * 0.4;
      ax += (tx - ax) * 0.06;
      ay += (ty - ay) * 0.06;
      pts.forEach((p, i) => {
        rotate(p, ax, ay);
        const node = nodes.current[i];
        if (!node) return;
        const scale = (p.z + 2) / 3;
        node.style.transform = `translate3d(${p.x * R}px, ${p.y * R}px, ${p.z * R}px) translate(-50%, -50%) scale(${scale})`;
        node.style.opacity = String(0.72 + ((p.z + 1) / 2) * 0.28);
        node.style.zIndex = String(Math.round((p.z + 1) * 100));
        node.style.filter = p.z < -0.2 ? `blur(${(-p.z - 0.2) * 2.2}px)` : "none";
      });
    };

    const loop = () => {
      render();
      if (visible && !reduce) raf = requestAnimationFrame(loop);
    };

    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      if (dragging) {
        tx = (e.clientY - last.y) * 0.004;
        ty = (e.clientX - last.x) * 0.004;
        last = { x: e.clientX, y: e.clientY };
        return;
      }
      const dx = (e.clientX - (r.left + r.width / 2)) / r.width;
      const dy = (e.clientY - (r.top + r.height / 2)) / r.height;
      tx = -dy * 0.02;
      ty = dx * 0.02;
    };
    const onDown = (e: PointerEvent) => {
      dragging = true;
      last = { x: e.clientX, y: e.clientY };
      el.setPointerCapture(e.pointerId);
    };
    const onUp = () => {
      dragging = false;
    };
    const onLeave = () => {
      tx = 0.0016;
      ty = 0.0032;
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible) raf = requestAnimationFrame(loop);
    });
    io.observe(el);
    render();
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerdown", onDown);
    el.addEventListener("pointerup", onUp);
    el.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerdown", onDown);
      el.removeEventListener("pointerup", onUp);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, [items]);

  return (
    <div
      ref={wrap}
      data-cursor="Drag"
      className="relative mx-auto aspect-square w-full max-w-[560px] touch-none select-none"
      style={{ perspective: 900 }}
    >
      <div className="absolute inset-[18%] rounded-full bg-gradient-to-br from-glow-1/20 via-glow-4/15 to-glow-3/20 blur-3xl" />
      <div className="absolute inset-[8%] rounded-full border hairline" />
      <div className="absolute inset-[22%] rounded-full border border-dashed hairline" />
      <div className="absolute left-1/2 top-1/2" style={{ transformStyle: "preserve-3d" }}>
        {items.map((s, i) => (
          <span
            key={s}
            ref={(n) => (nodes.current[i] = n)}
            className="absolute left-0 top-0 whitespace-nowrap rounded-full border hairline bg-background/70 px-3 py-1 text-[13px] font-medium backdrop-blur-sm will-change-transform"
          >
            {s}
          </span>
        ))}
      </div>
    </div>
  );
};

export const Skills = () => (
  <section id="skills" className="relative scroll-mt-24 py-28 md:py-40">
    <div className="section-pad mx-auto max-w-[1400px]">
      <SectionHeading index="05" eyebrow="Capabilities" title="A toolkit for" accent="every layer." />
    </div>

    <div className="mb-20 flex flex-col gap-3 md:mb-28">
      <VelocityMarquee baseVelocity={-2.2} className="mask-fade-x">
        {marqueeA.map((s) => (
          <span key={s} className="mx-3 flex items-center gap-6 text-[clamp(2.2rem,6vw,5rem)] font-semibold tracking-[-0.05em] text-foreground/90">
            {s}
            <span className="text-gradient font-serif text-[0.7em] italic">✦</span>
          </span>
        ))}
      </VelocityMarquee>
      <VelocityMarquee baseVelocity={2.2} className="mask-fade-x">
        {marqueeB.map((s) => (
          <span key={s} className="mx-3 flex items-center gap-6 font-serif text-[clamp(2.2rem,6vw,5rem)] italic tracking-[-0.03em] text-muted-foreground">
            {s}
            <span className="font-sans text-[0.4em] not-italic text-foreground/40">●</span>
          </span>
        ))}
      </VelocityMarquee>
    </div>

    <div className="section-pad mx-auto grid max-w-[1400px] grid-cols-1 items-center gap-10 lg:grid-cols-2">
      <Reveal>
        <TagSphere items={sphereSkills} />
      </Reveal>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {Object.entries(skillCategories).map(([cat, items], ci) => (
          <Reveal key={cat} delay={ci * 0.06} className={cat === "AI & LLMs" || cat === "Specializations" || cat === "Soft Skills" ? "sm:col-span-2" : ""}>
            <SpotlightCard className="h-full p-5" color={ci % 2 ? "var(--glow-2)" : "var(--glow-1)"}>
              <p className="eyebrow mb-4">{cat}</p>
              <div className="flex flex-wrap gap-1.5">
                {items.map((s, i) => (
                  <motion.span
                    key={s}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.15 + i * 0.03, ease: EASE }}
                    whileHover={{ y: -2 }}
                    className="rounded-full border hairline bg-foreground/[0.04] px-3 py-1.5 text-[13px] text-foreground/85"
                  >
                    {s}
                  </motion.span>
                ))}
              </div>
            </SpotlightCard>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);
