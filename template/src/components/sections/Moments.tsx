import { useEffect, useRef, useState } from "react";
import { AnimatePresence, animate, motion, useMotionValue, useTransform } from "framer-motion";
import { ChevronLeft, ChevronRight, Pause, Play, X } from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { EASE, Reveal } from "@/components/motion/primitives";
import { SectionHeading } from "./shared";

const photos = [
  { src: "/photos/graduation.jpg", alt: "Graduation — QMUL", tag: "Milestone", position: "object-top" },
  { src: "/photos/qmsu-3.jpg", alt: "Russell Group Students' Unions event", tag: "Leadership" },
  { src: "/photos/hackathon-encode.jpg", alt: "EncodeClub — 2nd Place", tag: "Hackathon" },
  { src: "/photos/IMG_4943.jpeg", alt: "The Education Awards 2026", tag: "Awards" },
  { src: "/photos/fb966db1-46b7-47fc-a01d-16b606f0d62e.JPG", alt: "AI panel discussion — Eros Innovation", tag: "Speaking" },
  { src: "/photos/alphamolly.jpeg", alt: "AlphaMolly — Full Stack Developer Intern", tag: "Work" },
  { src: "/photos/bailey-gifford.jpeg", alt: "Baillie Gifford — Technology Solutions Day", tag: "Industry" },
  { src: "/photos/qmul-education-2.jpg", alt: "Graduation Day — QMUL Library", tag: "Milestone" },
  { src: "/photos/qmsu-2.jpg", alt: "QMSU — Leadership meeting", tag: "Leadership" },
  { src: "/photos/c8410122-79e2-4be2-a1eb-5c2015504ba5.JPG", alt: "INSA UK student association event", tag: "Community" },
  { src: "/photos/IMG_1411.jpeg", alt: "QMSU Computer Science Society fair", tag: "Community" },
  { src: "/photos/IMG_2799.jpeg", alt: "Team workshop session", tag: "Workshop" },
  { src: "/photos/IMG_3223.jpeg", alt: "QMSU campaign event", tag: "Campaign" },
  { src: "/photos/IMG_5579.jpeg", alt: "Education Awards — with guest", tag: "Awards" },
  { src: "/photos/IMG_3154.jpeg", alt: "Site visit — Willmott Dixon", tag: "Industry" },
  { src: "/photos/IMG_3187.JPG", alt: "QMUL construction site visit", tag: "Industry" },
  { src: "/photos/qmsu-1.jpg", alt: "Queen Mary Students' Union", tag: "Leadership" },
];

const reel = photos.slice(0, 7);
const SLIDE_MS = 5000;

/* Cinematic "film": Ken Burns photo sequence with story-style progress, timecode and play/pause. */
const Reel = ({ onOpen }: { onOpen: (i: number) => void }) => {
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [elapsed, setElapsed] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const visible = useRef(false);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => (visible.current = e.isIntersecting));
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!playing) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = now - last;
      last = now;
      if (visible.current) {
        setElapsed((e) => {
          const next = e + dt;
          if (next >= SLIDE_MS) {
            setI((v) => (v + 1) % reel.length);
            return 0;
          }
          return next;
        });
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing]);

  const go = (d: number) => {
    setI((v) => (v + d + reel.length) % reel.length);
    setElapsed(0);
  };
  const total = i * SLIDE_MS + elapsed;
  const tc = `00:${String(Math.floor(total / 60000)).padStart(2, "0")}:${String(Math.floor(total / 1000) % 60).padStart(2, "0")}:${String(Math.floor((total % 1000) / 41.6)).padStart(2, "0")}`;

  return (
    <div ref={ref} className="group relative aspect-[4/5] w-full overflow-hidden rounded-[2rem] border hairline bg-black sm:aspect-video lg:aspect-[21/9]">
      <AnimatePresence initial={false}>
        <motion.img
          key={reel[i].src}
          src={reel[i].src}
          alt={reel[i].alt}
          initial={{ opacity: 0, scale: 1.12 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ opacity: { duration: 1.2 }, scale: { duration: 1.4, ease: EASE } }}
          className={`absolute inset-0 h-full w-full cursor-pointer object-cover ${reel[i].position ?? ""}`}
          style={{ animation: playing ? `ken-burns ${SLIDE_MS + 1500}ms ease-out forwards` : "none" }}
          onClick={() => onOpen(i)}
        />
      </AnimatePresence>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/40" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[6%] bg-black lg:h-[4%]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[6%] bg-black lg:h-[4%]" />

      {/* progress segments */}
      <div className="absolute inset-x-5 top-[calc(6%+14px)] flex gap-1.5 md:inset-x-8 lg:top-[calc(4%+16px)]">
        {reel.map((_, k) => (
          <button key={k} type="button" aria-label={`Show slide ${k + 1}`} onClick={() => { setI(k); setElapsed(0); }} className="h-[3px] flex-1 overflow-hidden rounded-full bg-white/25">
            <span className="block h-full bg-white" style={{ width: k < i ? "100%" : k === i ? `${(elapsed / SLIDE_MS) * 100}%` : "0%" }} />
          </button>
        ))}
      </div>

      <div className="pointer-events-none absolute left-5 top-[calc(6%+32px)] flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-white/80 md:left-8 lg:top-[calc(4%+36px)]">
        <span className="h-2 w-2 animate-pulse rounded-full bg-red-500" /> REC · {tc}
      </div>

      <div className="absolute inset-x-5 bottom-[calc(6%+18px)] flex items-end justify-between gap-4 text-white md:inset-x-8 lg:bottom-[calc(4%+24px)]">
        <AnimatePresence mode="wait">
          <motion.div key={i} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.6, ease: EASE }}>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/60">
              {String(i + 1).padStart(2, "0")} / {String(reel.length).padStart(2, "0")} · {reel[i].tag}
            </p>
            <p className="mt-2 text-xl font-semibold tracking-[-0.03em] md:text-3xl">{reel[i].alt}</p>
          </motion.div>
        </AnimatePresence>
        <div className="flex shrink-0 items-center gap-1.5">
          <button type="button" aria-label="Previous" onClick={() => go(-1)} className="flex h-10 w-10 items-center justify-center rounded-full bg-white/15 backdrop-blur-md transition hover:bg-white/25">
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button type="button" aria-label={playing ? "Pause" : "Play"} onClick={() => setPlaying((p) => !p)} className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-black transition hover:scale-105">
            {playing ? <Pause className="h-4 w-4 fill-current" /> : <Play className="ml-0.5 h-4 w-4 fill-current" />}
          </button>
          <button type="button" aria-label="Next" onClick={() => go(1)} className="flex h-10 w-10 items-center justify-center rounded-full bg-white/15 backdrop-blur-md transition hover:bg-white/25">
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

/* 3D rolling cylinder gallery — auto-rotates, drag to spin. */
const RollingGallery = ({ onOpen }: { onOpen: (i: number) => void }) => {
  const items = photos.slice(7);
  const n = items.length;
  const [width, setWidth] = useState(1200);
  const rot = useMotionValue(0);
  const transform = useTransform(rot, (r) => `rotate3d(0, 1, 0, ${r}deg)`);
  const autoplay = useRef<ReturnType<typeof animate> | null>(null);
  const dragged = useRef(false);

  useEffect(() => {
    const on = () => setWidth(window.innerWidth);
    on();
    window.addEventListener("resize", on);
    return () => window.removeEventListener("resize", on);
  }, []);

  const start = () => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    autoplay.current?.stop();
    autoplay.current = animate(rot, rot.get() - 360, { duration: 60, ease: "linear", repeat: Infinity });
  };
  useEffect(() => {
    start();
    return () => autoplay.current?.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const cyl = width < 640 ? 1500 : width < 1024 ? 2100 : 2800;
  const face = cyl / n;
  const radius = cyl / (2 * Math.PI);

  return (
    <div className="relative h-[340px] w-full overflow-hidden md:h-[440px]" style={{ perspective: 1200 }} data-cursor="Drag">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-[12%] bg-gradient-to-r from-background to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-[12%] bg-gradient-to-l from-background to-transparent" />
      <div className="flex h-full items-center justify-center" style={{ transformStyle: "preserve-3d" }}>
        <motion.div
          drag="x"
          dragElastic={0}
          onDragStart={() => {
            dragged.current = true;
            autoplay.current?.stop();
          }}
          onDrag={(_, info) => rot.set(rot.get() + info.delta.x * 0.08)}
          onDragEnd={(_, info) => {
            animate(rot, rot.get() + info.velocity.x * 0.02, { type: "spring", stiffness: 60, damping: 20, onComplete: start });
            setTimeout(() => (dragged.current = false), 50);
          }}
          style={{ transform, width: cyl, transformStyle: "preserve-3d", x: 0 }}
          className="flex h-[220px] min-h-[200px] cursor-grab items-center justify-center active:cursor-grabbing md:h-[300px]"
        >
          {items.map((p, i) => (
            <div
              key={p.src}
              className="group absolute flex h-full items-center justify-center p-[3%] [backface-visibility:hidden]"
              style={{ width: face, transform: `rotateY(${(360 / n) * i}deg) translateZ(${radius}px)` }}
            >
              <button
                type="button"
                onClick={() => !dragged.current && onOpen(7 + i)}
                className="relative h-full w-full overflow-hidden rounded-2xl border hairline"
              >
                <img src={p.src} alt={p.alt} draggable={false} loading="lazy" className="pointer-events-none h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" />
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-3 text-left font-mono text-[9px] uppercase tracking-[0.15em] text-white/90 opacity-0 transition-opacity group-hover:opacity-100">
                  {p.tag}
                </span>
              </button>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

const Lightbox = ({ index, setIndex }: { index: number | null; setIndex: (i: number | null) => void }) => {
  const go = (d: number) => index !== null && setIndex((index + d + photos.length) % photos.length);
  useEffect(() => {
    if (index === null) return;
    const k = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  });
  const p = index !== null ? photos[index] : null;
  return (
    <Dialog open={index !== null} onOpenChange={(o) => !o && setIndex(null)}>
      <DialogContent className="max-w-6xl border-0 bg-transparent p-0 shadow-none [&>button]:hidden">
        <DialogTitle className="sr-only">{p?.alt ?? "Photo"}</DialogTitle>
        {p && (
          <div className="relative">
            <AnimatePresence mode="wait">
              <motion.img
                key={p.src}
                src={p.src}
                alt={p.alt}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.4, ease: EASE }}
                className="max-h-[80vh] w-full rounded-3xl object-contain"
              />
            </AnimatePresence>
            <div className="mt-4 flex items-center justify-between gap-4 text-white">
              <p className="text-sm">
                <span className="mr-3 font-mono text-[10px] uppercase tracking-[0.2em] text-white/60">{p.tag}</span>
                {p.alt}
              </p>
              <div className="flex gap-1.5">
                <button type="button" aria-label="Previous photo" onClick={() => go(-1)} className="flex h-10 w-10 items-center justify-center rounded-full bg-white/15 backdrop-blur hover:bg-white/25">
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button type="button" aria-label="Next photo" onClick={() => go(1)} className="flex h-10 w-10 items-center justify-center rounded-full bg-white/15 backdrop-blur hover:bg-white/25">
                  <ChevronRight className="h-4 w-4" />
                </button>
                <button type="button" aria-label="Close" onClick={() => setIndex(null)} className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-black">
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};

export const Moments = () => {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section id="moments" className="relative scroll-mt-24 py-28 md:py-40">
      <div className="section-pad mx-auto max-w-[1400px]">
        <SectionHeading
          index="06"
          eyebrow="Moments"
          title="Off the"
          accent="keyboard."
          aside={<p className="max-w-xs text-sm leading-relaxed text-muted-foreground">Hackathons, campaigns, award nights and the people who made them.</p>}
        />
        <Reveal>
          <Reel onOpen={setOpen} />
        </Reveal>
      </div>
      <Reveal className="mt-10 md:mt-16">
        <RollingGallery onOpen={setOpen} />
      </Reveal>
      <Lightbox index={open} setIndex={setOpen} />
    </section>
  );
};
