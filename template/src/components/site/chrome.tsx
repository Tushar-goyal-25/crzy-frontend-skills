import { AnimatePresence, motion, useMotionValue, useScroll, useSpring } from "framer-motion";
import Lenis from "lenis";
import { useTheme } from "next-themes";
import { useEffect, useState, type MouseEvent } from "react";
import { flushSync } from "react-dom";
import { Command, Menu, Moon, Sun, X } from "lucide-react";
import { contact } from "@/data/portfolioData";
import { cn } from "@/lib/utils";
import { EASE } from "@/components/motion/primitives";

/* ----------------------------------------------------------- Smooth scroll */
let lenis: Lenis | null = null;

export const scrollToHash = (hash: string) => {
  const el = hash === "#top" ? document.body : document.querySelector(hash);
  if (!el) return;
  if (lenis) lenis.scrollTo(el as HTMLElement, { offset: hash === "#top" ? 0 : -24, duration: 1.4 });
  else el.scrollIntoView({ behavior: "smooth" });
};

export const SmoothScroll = () => {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    lenis = new Lenis({ duration: 1.15, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
    let raf = 0;
    const loop = (time: number) => {
      lenis?.raf(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    const onClick = (e: globalThis.MouseEvent) => {
      const a = (e.target as HTMLElement).closest?.("a[href^='#']") as HTMLAnchorElement | null;
      if (!a) return;
      const hash = a.getAttribute("href");
      if (!hash || hash === "#") return;
      e.preventDefault();
      scrollToHash(hash);
    };
    document.addEventListener("click", onClick);
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("click", onClick);
      lenis?.destroy();
      lenis = null;
    };
  }, []);
  return null;
};

/* ---------------------------------------------------------- Scroll progress */
export const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });
  return (
    <motion.div
      aria-hidden
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[80] h-[2px] origin-left bg-gradient-to-r from-glow-3 via-glow-1 to-glow-1"
    />
  );
};

/* --------------------------------------------------------------- Preloader */
export const Preloader = () => {
  const [show, setShow] = useState(() => {
    if (typeof window === "undefined") return false;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
    return !sessionStorage.getItem("tg-intro");
  });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!show) return;
    sessionStorage.setItem("tg-intro", "1");
    document.documentElement.style.overflow = "hidden";
    const start = performance.now();
    const total = 1500;
    let raf = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / total);
      setCount(Math.round(100 * (1 - Math.pow(1 - t, 3))));
      if (t < 1) raf = requestAnimationFrame(tick);
      else
        setTimeout(() => {
          setShow(false);
          document.documentElement.style.overflow = "";
        }, 250);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      document.documentElement.style.overflow = "";
    };
  }, [show]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="preloader"
          className="fixed inset-0 z-[200] flex flex-col justify-between bg-background p-6 md:p-12"
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          initial={{ clipPath: "inset(0 0 0% 0)" }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
        >
          <div className="flex items-center justify-between">
            <span className="eyebrow">Portfolio — {new Date().getFullYear()}</span>
            <span className="eyebrow">London, UK</span>
          </div>
          <div className="overflow-hidden">
            <motion.h2
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              transition={{ duration: 0.9, ease: EASE }}
              className="text-[13vw] font-semibold leading-[0.85] tracking-[-0.06em] md:text-[9vw]"
            >
              {contact.name.split(" ")[0]}
              <span className="font-serif font-normal italic text-gradient"> {contact.name.split(" ").slice(1).join(" ")}</span>
            </motion.h2>
          </div>
          <div className="flex items-end justify-between">
            <div className="h-px w-1/2 overflow-hidden bg-border">
              <div className="h-full bg-foreground transition-[width] duration-75" style={{ width: `${count}%` }} />
            </div>
            <span className="font-mono text-5xl tabular-nums tracking-tight md:text-7xl">
              {String(count).padStart(3, "0")}
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

/* ------------------------------------------------------------ Theme toggle */
export const ThemeToggle = ({ className }: { className?: string }) => {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const dark = !mounted || resolvedTheme !== "light";

  const toggle = (e: MouseEvent<HTMLButtonElement>) => {
    const next = dark ? "light" : "dark";
    const apply = () => {
      const root = document.documentElement;
      root.classList.remove("dark", "light");
      root.classList.add(next);
      flushSync(() => setTheme(next));
    };
    const doc = document as Document & {
      startViewTransition?: (cb: () => void) => { ready: Promise<void> };
    };
    if (!doc.startViewTransition || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      apply();
      return;
    }
    const { clientX: x, clientY: y } = e;
    const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    doc.startViewTransition(apply).ready.then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
        { duration: 750, easing: "cubic-bezier(0.22, 1, 0.36, 1)", pseudoElement: "::view-transition-new(root)" },
      );
    });
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
      className={cn(
        "relative flex h-9 w-9 items-center justify-center overflow-hidden rounded-full text-foreground/80 transition-colors hover:bg-foreground/10 hover:text-foreground",
        className,
      )}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={dark ? "moon" : "sun"}
          initial={{ y: 18, rotate: -90, opacity: 0 }}
          animate={{ y: 0, rotate: 0, opacity: 1 }}
          exit={{ y: -18, rotate: 90, opacity: 0 }}
          transition={{ duration: 0.35, ease: EASE }}
        >
          {dark ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
        </motion.span>
      </AnimatePresence>
    </button>
  );
};

/* ------------------------------------------------------------------ Navbar */
export const navLinks = [
  { href: "#about", label: "About" },
  { href: "#work", label: "Work" },
  { href: "#projects", label: "Projects" },
  { href: "#products", label: "Products" },
  { href: "#skills", label: "Skills" },
  { href: "#moments", label: "Moments" },
];

const useActiveSection = () => {
  const [active, setActive] = useState<string | null>(null);
  useEffect(() => {
    const ids = [...navLinks.map((l) => l.href.slice(1)), "contact"];
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(`#${e.target.id}`));
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return active;
};

export const Navbar = ({ onOpenPalette }: { onOpenPalette: () => void }) => {
  const active = useActiveSection();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
  }, [open]);

  const pill = hovered ?? active;

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, delay: 0.2, ease: EASE }}
        className="fixed inset-x-0 top-3 z-[70] flex justify-center px-3 md:top-5"
      >
        <nav
          className={cn(
            "flex w-full max-w-5xl items-center justify-between gap-2 rounded-full py-1.5 pl-4 pr-1.5 transition-all duration-500",
            scrolled ? "glass shadow-[0_8px_40px_-12px_rgba(0,0,0,0.35)]" : "border border-transparent",
          )}
        >
          <a href="#top" className="group flex items-center gap-2 text-sm font-semibold tracking-tight">
            <span className="relative flex h-7 w-7 items-center justify-center overflow-hidden rounded-full bg-foreground text-[11px] font-bold text-background">
              TG
            </span>
            <span className="hidden sm:inline">{contact.name}</span>
          </a>

          <div className="hidden items-center md:flex" onMouseLeave={() => setHovered(null)}>
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onMouseEnter={() => setHovered(link.href)}
                className={cn(
                  "relative rounded-full px-3.5 py-1.5 text-[13px] transition-colors",
                  pill === link.href ? "text-foreground" : "text-foreground/75 hover:text-foreground",
                )}
              >
                {pill === link.href && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 -z-10 rounded-full bg-foreground/[0.08]"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={onOpenPalette}
              aria-label="Open command menu"
              className="hidden h-9 items-center gap-1 rounded-full px-3 font-mono text-[11px] text-foreground/75 transition-colors hover:bg-foreground/10 hover:text-foreground lg:flex"
            >
              <Command className="h-3 w-3" />K
            </button>
            <ThemeToggle />
            <a
              href="#contact"
              className="hidden rounded-full bg-foreground px-4 py-2 text-[13px] font-medium text-background transition-transform hover:scale-[1.03] active:scale-95 sm:inline-flex"
            >
              Let's talk
            </a>
            <button
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
              className="flex h-9 w-9 items-center justify-center rounded-full hover:bg-foreground/10 md:hidden"
            >
              {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ clipPath: "circle(0% at 92% 4%)" }}
            animate={{ clipPath: "circle(150% at 92% 4%)" }}
            exit={{ clipPath: "circle(0% at 92% 4%)" }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[65] flex flex-col justify-between bg-background px-6 pb-10 pt-28 md:hidden"
          >
            <ul className="flex flex-col gap-1">
              {[...navLinks, { href: "#contact", label: "Contact" }].map((link, i) => (
                <motion.li
                  key={link.href}
                  initial={{ y: 40, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.15 + i * 0.05, duration: 0.6, ease: EASE }}
                >
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="flex items-baseline gap-3 py-1 text-5xl font-semibold tracking-[-0.04em]"
                  >
                    <span className="font-mono text-xs text-muted-foreground">0{i + 1}</span>
                    {link.label}
                  </a>
                </motion.li>
              ))}
            </ul>
            <div className="flex gap-5 font-mono text-xs uppercase tracking-[0.15em] text-muted-foreground">
              <a href={contact.github} target="_blank" rel="noopener noreferrer">GitHub</a>
              <a href={contact.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
              <a href={contact.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
