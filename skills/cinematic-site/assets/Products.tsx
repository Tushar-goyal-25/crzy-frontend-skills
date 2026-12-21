import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useTransform, type MotionValue } from "framer-motion";
import { Pause, Play } from "lucide-react";
import { products } from "@/data/portfolioData";
import { Reveal, SplitText } from "@/components/motion/primitives";
import { Arrow, Chip } from "./shared";

type Product = (typeof products)[number];

const kinds = ["Analytics · Calendar", "Commerce", "Creator tool"];
const slug = (name: string) => name.toLowerCase().replace(/\s+/g, "-");

const useIsDesktop = () => {
  const [desktop, setDesktop] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const on = () => setDesktop(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return desktop;
};

/** Looping promo video that only plays while on screen; the bar drives the real element. */
const useVideo = () => {
  const ref = useRef<HTMLVideoElement>(null);
  const [wanted, setWanted] = useState(true);
  const [visible, setVisible] = useState(false);
  const progress = useMotionValue(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setWanted(false);
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!(wanted && visible)) {
      el.pause();
      return;
    }
    el.play().catch(() => setWanted(false));
    let raf = 0;
    const tick = () => {
      if (el.duration) progress.set(el.currentTime / el.duration);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [wanted, visible, progress]);

  return { ref, playing: wanted, toggle: () => setWanted((w) => !w), progress };
};

const PlayerBar = ({ playing, toggle, progress }: { playing: boolean; toggle: () => void; progress: MotionValue<number> }) => {
  const width = useTransform(progress, (v) => `${v * 100}%`);
  return (
    <div className="flex items-center gap-3 rounded-full border border-white/15 bg-black/30 px-3 py-2 text-white backdrop-blur-xl">
      <button
        type="button"
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          toggle();
        }}
        aria-label={playing ? "Pause preview" : "Play preview"}
        className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-black"
      >
        {playing ? <Pause className="h-3 w-3 fill-current" /> : <Play className="ml-0.5 h-3 w-3 fill-current" />}
      </button>
      <div className="relative h-1 w-24 overflow-hidden rounded-full bg-white/20 md:w-36">
        <motion.span style={{ width }} className="absolute inset-y-0 left-0 rounded-full bg-white" />
      </div>
      <span className="font-mono text-[10px] tabular-nums text-white/70">{playing ? "PLAYING" : "PAUSED"}</span>
    </div>
  );
};

const ProductCard = ({ product, index, desktop }: { product: Product; index: number; desktop: boolean }) => {
  const video = useVideo();
  const src = `/videos/${slug(product.name)}-${desktop ? "landscape" : "portrait"}`;
  const Wrapper = product.url ? "a" : "div";
  return (
    <Wrapper
      {...(product.url ? { href: product.url, target: "_blank", rel: "noopener noreferrer" } : {})}
      className="group relative isolate flex h-[72vh] max-h-[720px] min-h-[500px] w-full select-none flex-col justify-between overflow-hidden rounded-[2rem] border hairline bg-[#060709] p-6 text-white md:p-10"
    >
      <video
        key={src}
        ref={video.ref}
        className="absolute inset-0 -z-10 h-full w-full object-cover transition-transform [transition-duration:1400ms] ease-out group-hover:scale-[1.03]"
        poster={`${src}.jpg`}
        muted
        loop
        playsInline
        preload="metadata"
        aria-label={`${product.name} preview`}
      >
        <source src={`${src}.mp4`} type="video/mp4" />
      </video>
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/90 via-black/35 to-black/20 lg:via-black/10" />

      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-2">
          <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] backdrop-blur-md">
            {String(index + 1).padStart(2, "0")} — {kinds[index % kinds.length]}
          </span>
          {product.inProgress && (
            <span className="rounded-full bg-[#c8101e] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.15em] text-white">
              In development
            </span>
          )}
        </div>
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-black transition-transform duration-500 group-hover:rotate-45">
          <Arrow className="h-4 w-4" />
        </span>
      </div>

      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div className="max-w-xl">
          <h3 className="text-[clamp(2.8rem,7vw,6rem)] font-semibold leading-[0.9] tracking-[-0.055em]">{product.name}</h3>
          <p className="mt-4 text-base leading-relaxed text-white/80 md:text-lg">{product.tagline}</p>
          <div className="mt-5 flex flex-wrap gap-1.5">
            {product.tech.split(",").slice(0, 4).map((t) => (
              <Chip key={t} className="border-white/15 bg-white/10 text-white/85 backdrop-blur-md">
                {t.trim()}
              </Chip>
            ))}
          </div>
        </div>
        <PlayerBar playing={video.playing} toggle={video.toggle} progress={video.progress} />
      </div>
    </Wrapper>
  );
};

export const Products = () => {
  const desktop = useIsDesktop();
  const track = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);
  const progress = useMotionValue(0);
  const bar = useTransform(progress, (v) => `${(1 / products.length + v * (1 - 1 / products.length)) * 100}%`);
  const drag = useRef({ down: false, moved: false, x: 0, left: 0 });

  const cards = () => Array.from(track.current?.children ?? []) as HTMLElement[];
  const go = (i: number) => {
    const el = track.current;
    const card = cards()[Math.max(0, Math.min(products.length - 1, i))];
    if (el && card) el.scrollTo({ left: card.offsetLeft - el.offsetLeft - parseFloat(getComputedStyle(el).paddingLeft), behavior: "smooth" });
  };

  const onScroll = () => {
    const el = track.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    progress.set(max > 0 ? el.scrollLeft / max : 0);
    const mid = el.scrollLeft + el.clientWidth / 2;
    let best = 0;
    cards().forEach((c, i) => {
      if (Math.abs(c.offsetLeft - el.offsetLeft + c.offsetWidth / 2 - mid) < Math.abs(cards()[best].offsetLeft - el.offsetLeft + cards()[best].offsetWidth / 2 - mid)) best = i;
    });
    setCurrent(best);
  };

  // Mouse: click-and-drag to scroll. Touch and trackpads use native scrolling with snap.
  const onPointerDown = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !track.current) return;
    drag.current = { down: true, moved: false, x: e.clientX, left: track.current.scrollLeft };
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const d = drag.current;
    const el = track.current;
    if (!d.down || !el) return;
    const dx = e.clientX - d.x;
    if (!d.moved && Math.abs(dx) > 6) {
      d.moved = true;
      el.style.scrollSnapType = "none";
      el.style.cursor = "grabbing";
      el.setPointerCapture(e.pointerId);
    }
    if (d.moved) el.scrollLeft = d.left - dx;
  };
  const endDrag = () => {
    const d = drag.current;
    const el = track.current;
    if (!d.down || !el) return;
    d.down = false;
    el.style.cursor = "";
    if (d.moved) {
      go(current);
      window.setTimeout(() => (el.style.scrollSnapType = ""), 600);
    }
  };

  return (
    <section id="products" className="relative scroll-mt-24 py-28 md:py-40">
      <div className="section-pad mx-auto mb-12 flex max-w-[1400px] flex-col gap-8 md:mb-16 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <Reveal className="mb-5 flex items-center gap-3">
            <span className="font-mono text-[11px] text-primary">04</span>
            <span className="h-px w-8 bg-border" />
            <span className="eyebrow">Products</span>
          </Reveal>
          <h2 className="text-[clamp(2.6rem,6vw,5.5rem)] font-semibold leading-[0.92] tracking-[-0.05em]">
            <SplitText text="Products," />{" "}
            <SplitText text="not prototypes." delay={0.15} className="font-serif font-normal italic tracking-[-0.02em]" gradient />
          </h2>
          <Reveal delay={0.2}>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-muted-foreground">
              Tools I design, build and run for real users — from creator analytics to on-device recording.
            </p>
          </Reveal>
        </div>
        <Reveal delay={0.25} className="flex items-center gap-3">
          <span className="mr-2 font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
            {desktop ? "Drag" : "Swipe"} to explore
          </span>
          {[-1, 1].map((dir) => (
            <button
              key={dir}
              type="button"
              onClick={() => go(current + dir)}
              disabled={dir < 0 ? current === 0 : current === products.length - 1}
              aria-label={dir < 0 ? "Previous product" : "Next product"}
              className="flex h-12 w-12 items-center justify-center rounded-full border hairline transition-colors hover:bg-foreground hover:text-background disabled:pointer-events-none disabled:opacity-30"
            >
              <Arrow className={dir < 0 ? "h-4 w-4 -rotate-[135deg]" : "h-4 w-4 rotate-45"} />
            </button>
          ))}
        </Reveal>
      </div>

      <div
        ref={track}
        data-lenis-prevent-wheel
        onScroll={onScroll}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onPointerLeave={endDrag}
        onClickCapture={(e) => {
          if (drag.current.moved) {
            e.preventDefault();
            e.stopPropagation();
            drag.current.moved = false;
          }
        }}
        onDragStart={(e) => e.preventDefault()}
        className="section-pad no-scrollbar flex cursor-grab snap-x snap-mandatory lg:snap-proximity gap-4 overflow-x-auto overscroll-x-contain md:gap-6 [scroll-padding-inline:1.25rem] sm:[scroll-padding-inline:2rem] md:[scroll-padding-inline:3rem] lg:[scroll-padding-inline:4rem]"
      >
        {products.map((p, i) => (
          <div key={p.name} className="w-[86vw] shrink-0 snap-start sm:w-[78vw] lg:w-[min(72vw,1040px)]">
            <ProductCard product={p} index={i} desktop={desktop} />
          </div>
        ))}
        <div aria-hidden className="w-px shrink-0" />
      </div>

      <div className="section-pad mx-auto mt-8 flex max-w-[1400px] items-center gap-4">
        <span className="font-mono text-[11px] tabular-nums text-muted-foreground">
          {String(current + 1).padStart(2, "0")} / {String(products.length).padStart(2, "0")}
        </span>
        <div className="relative h-px flex-1 bg-border">
          <motion.span style={{ width: bar }} className="absolute inset-y-0 left-0 bg-foreground" />
        </div>
      </div>
    </section>
  );
};
