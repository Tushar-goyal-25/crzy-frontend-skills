import {
  AnimatePresence,
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  wrap,
  type MotionValue,
} from "framer-motion";
import {
  Children,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ElementType,
  type MouseEvent,
  type ReactNode,
} from "react";
import { cn } from "@/lib/utils";

export const EASE = [0.22, 1, 0.36, 1] as const;

/* ------------------------------------------------------------------ Reveal */
export const Reveal = ({
  children,
  className,
  delay = 0,
  y = 28,
  blur = 10,
  once = true,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  blur?: number;
  once?: boolean;
  as?: "div" | "li" | "section" | "article" | "span";
}) => {
  const Comp = motion[as];
  return (
    <Comp
      className={className}
      initial={{ opacity: 0, y, filter: `blur(${blur}px)` }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once, margin: "-80px" }}
      transition={{ duration: 0.9, delay, ease: EASE }}
    >
      {children}
    </Comp>
  );
};

/* -------------------------------------------------------------- SplitText */
export const SplitText = ({
  text,
  className,
  wordClassName,
  by = "word",
  delay = 0,
  stagger,
  as: Tag = "span",
  trigger = "inView",
  gradient = false,
}: {
  text: string;
  gradient?: boolean;
  className?: string;
  wordClassName?: string;
  by?: "word" | "char";
  delay?: number;
  stagger?: number;
  as?: ElementType;
  trigger?: "inView" | "mount";
}) => {
  // background-clip:text can't paint through animated child layers, so gradient text animates per word.
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const show = trigger === "mount" || inView;
  const words = text.split(" ");
  const step = stagger ?? (by === "char" ? 0.025 : 0.07);
  let i = 0;

  return (
    <Tag ref={ref} className={className} aria-label={text}>
      {words.map((word, wi) => (
        <span key={wi} aria-hidden className={cn("inline-block whitespace-nowrap", wordClassName)}>
          {(by === "char" && !gradient ? word.split("") : [word]).map((part, pi) => {
            const d = delay + i++ * step;
            return (
              <motion.span
                key={pi}
                className={cn("inline-block will-change-transform", gradient && "text-gradient pr-[0.08em]")}
                initial={{ opacity: 0, y: "0.45em", filter: "blur(12px)" }}
                animate={show ? { opacity: 1, y: 0, filter: "blur(0px)" } : undefined}
                transition={{ duration: 0.9, delay: d, ease: EASE }}
              >
                {part}
              </motion.span>
            );
          })}
          {wi < words.length - 1 && <span className="inline-block">&nbsp;</span>}
        </span>
      ))}
    </Tag>
  );
};

/* ----------------------------------------------------------- RotatingText */
export const RotatingText = ({
  words,
  interval = 2600,
  className,
}: {
  words: string[];
  interval?: number;
  className?: string;
}) => {
  const [index, setIndex] = useState(0);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) return;
    const id = window.setInterval(() => setIndex((v) => (v + 1) % words.length), interval);
    return () => window.clearInterval(id);
  }, [words.length, interval, reduce]);

  return (
    <span className={cn("relative inline-flex overflow-hidden align-bottom", className)}>
      {/* invisible copy holds the line's size while words swap */}
      <span aria-hidden className="invisible whitespace-nowrap">{words[index]}</span>
      <span className="sr-only">{words[index]}</span>
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={words[index]}
          aria-hidden
          className="absolute left-0 top-0 inline-flex whitespace-nowrap"
          initial="enter"
          animate="center"
          exit="exit"
        >
          {words[index].split("").map((ch, i) => (
            <motion.span
              key={i}
              className="inline-block"
              variants={{
                enter: { y: "110%", opacity: 0 },
                center: { y: 0, opacity: 1 },
                exit: { y: "-110%", opacity: 0 },
              }}
              transition={{ duration: 0.45, ease: EASE, delay: i * 0.015 }}
            >
              {ch === " " ? "\u00A0" : ch}
            </motion.span>
          ))}
        </motion.span>
      </AnimatePresence>
    </span>
  );
};

/* ------------------------------------------------------- ScrollRevealText */
const RevealWord = ({
  children,
  progress,
  range,
}: {
  children: string;
  progress: MotionValue<number>;
  range: [number, number];
}) => {
  const opacity = useTransform(progress, range, [0.14, 1]);
  const blur = useTransform(progress, range, [4, 0]);
  const filter = useTransform(blur, (b) => `blur(${b}px)`);
  return (
    <motion.span style={{ opacity, filter }} className="inline-block">
      {children}&nbsp;
    </motion.span>
  );
};

export const ScrollRevealText = ({ text, className }: { text: string; className?: string }) => {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] });
  const reduce = useReducedMotion();
  const words = text.split(" ");
  if (reduce) return <p className={className}>{text}</p>;
  return (
    <p ref={ref} className={className}>
      {words.map((w, i) => (
        <RevealWord key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
          {w}
        </RevealWord>
      ))}
    </p>
  );
};

/* ---------------------------------------------------------------- Magnetic */
export const Magnetic = ({
  children,
  strength = 0.35,
  className,
}: {
  children: ReactNode;
  strength?: number;
  className?: string;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const x = useSpring(0, { stiffness: 220, damping: 16, mass: 0.4 });
  const y = useSpring(0, { stiffness: 220, damping: 16, mass: 0.4 });

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    x.set((e.clientX - (r.left + r.width / 2)) * strength);
    y.set((e.clientY - (r.top + r.height / 2)) * strength);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={reset}
      style={{ x, y }}
      className={cn("inline-block", className)}
    >
      {children}
    </motion.div>
  );
};

/* --------------------------------------------------------------- TiltCard */
export const TiltCard = ({
  children,
  className,
  max = 10,
  glare = true,
  style,
}: {
  children: ReactNode;
  className?: string;
  max?: number;
  glare?: boolean;
  style?: CSSProperties;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const rx = useSpring(0, { stiffness: 180, damping: 18 });
  const ry = useSpring(0, { stiffness: 180, damping: 18 });
  const gx = useMotionValue(50);
  const gy = useMotionValue(50);
  const glareBg = useTransform(
    [gx, gy] as MotionValue<number>[],
    ([x, y]) =>
      `radial-gradient(600px circle at ${x}% ${y}%, hsl(var(--foreground) / 0.12), transparent 45%)`,
  );

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    ry.set((px - 0.5) * max * 2);
    rx.set(-(py - 0.5) * max * 2);
    gx.set(px * 100);
    gy.set(py * 100);
    ref.current?.style.setProperty("--mx", `${e.clientX - r.left}px`);
    ref.current?.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  const reset = () => {
    rx.set(0);
    ry.set(0);
  };

  return (
    <div style={{ perspective: 1200 }} className="h-full">
      <motion.div
        ref={ref}
        onMouseMove={onMove}
        onMouseLeave={reset}
        style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d", ...style }}
        className={cn("group/tilt relative h-full", className)}
      >
        {children}
        {glare && (
          <motion.div
            aria-hidden
            style={{ background: glareBg }}
            className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-500 group-hover/tilt:opacity-100"
          />
        )}
      </motion.div>
    </div>
  );
};

/* ---------------------------------------------------------- SpotlightCard */
export const SpotlightCard = ({
  children,
  className,
  color = "var(--glow-1)",
}: {
  children: ReactNode;
  className?: string;
  color?: string;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    ref.current?.style.setProperty("--mx", `${e.clientX - r.left}px`);
    ref.current?.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      className={cn(
        "group/spot relative overflow-hidden rounded-3xl border hairline bg-card/60 transition-colors",
        className,
      )}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover/spot:opacity-100"
        style={{
          background: `radial-gradient(520px circle at var(--mx, 50%) var(--my, 50%), hsl(${color} / 0.16), transparent 42%)`,
        }}
      />
      {children}
    </div>
  );
};

/* ---------------------------------------------------------------- CountUp */
export const CountUp = ({
  to,
  prefix = "",
  suffix = "",
  duration = 2,
  className,
}: {
  to: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
  className?: string;
}) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / (duration * 1000));
      setVal(Math.round(to * (1 - Math.pow(1 - t, 4))));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to, duration]);

  return (
    <span ref={ref} className={cn("tabular-nums", className)}>
      {prefix}
      {val.toLocaleString("en-GB")}
      {suffix}
    </span>
  );
};

/* -------------------------------------------------------- VelocityMarquee */
export const VelocityMarquee = ({
  children,
  baseVelocity = 3,
  className,
}: {
  children: ReactNode;
  baseVelocity?: number;
  className?: string;
}) => {
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smooth = useSpring(scrollVelocity, { damping: 50, stiffness: 400 });
  const factor = useTransform(smooth, [-1000, 0, 1000], [-4, 0, 4], { clamp: false });
  const x = useTransform(baseX, (v) => `${wrap(-50, 0, v)}%`);
  const dir = useRef(1);
  const reduce = useReducedMotion();

  useAnimationFrame((_, delta) => {
    if (reduce) return;
    let move = dir.current * baseVelocity * (delta / 1000);
    const f = factor.get();
    if (f < 0) dir.current = -1;
    else if (f > 0) dir.current = 1;
    move += dir.current * move * f;
    baseX.set(baseX.get() + move);
  });

  const items = Children.toArray(children);
  return (
    <div className={cn("flex overflow-hidden whitespace-nowrap", className)}>
      <motion.div style={{ x }} className="flex shrink-0 flex-nowrap">
        {items}
        {items.map((c, i) => (
          <span key={`dup-${i}`} aria-hidden className="contents">
            {c}
          </span>
        ))}
      </motion.div>
    </div>
  );
};
