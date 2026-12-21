import { useEffect, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Reveal, SplitText } from "@/components/motion/primitives";

export const SectionHeading = ({
  index,
  eyebrow,
  title,
  accent,
  aside,
  className,
}: {
  index: string;
  eyebrow: string;
  title: string;
  accent?: string;
  aside?: ReactNode;
  className?: string;
}) => (
  <div className={cn("mb-14 flex flex-col gap-6 md:mb-20 md:flex-row md:items-end md:justify-between", className)}>
    <div>
      <Reveal className="mb-5 flex items-center gap-3">
        <span className="font-mono text-[11px] text-primary">{index}</span>
        <span className="h-px w-8 bg-border" />
        <span className="eyebrow">{eyebrow}</span>
      </Reveal>
      <h2 className="max-w-4xl text-[clamp(2.6rem,7vw,6rem)] font-semibold leading-[0.92] tracking-[-0.05em]">
        <SplitText text={title} />
        {accent && (
          <>
            {" "}
            <SplitText
              text={accent}
              delay={0.15}
              className="font-serif font-normal italic tracking-[-0.02em]"
              gradient
            />
          </>
        )}
      </h2>
    </div>
    {aside && <Reveal delay={0.2}>{aside}</Reveal>}
  </div>
);

export const useLondonTime = () => {
  const fmt = () =>
    new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      timeZone: "Europe/London",
    }).format(new Date());
  const [time, setTime] = useState(fmt);
  useEffect(() => {
    const id = window.setInterval(() => setTime(fmt()), 1000);
    return () => window.clearInterval(id);
  }, []);
  return time;
};

export const Chip = ({ children, className }: { children: ReactNode; className?: string }) => (
  <span
    className={cn(
      "inline-flex items-center rounded-full border hairline bg-foreground/[0.03] px-3 py-1 font-mono text-[11px] text-foreground/75",
      className,
    )}
  >
    {children}
  </span>
);

export const Arrow = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 16 16" fill="none" className={cn("h-3.5 w-3.5", className)} aria-hidden>
    <path d="M4.5 11.5l7-7M5.5 4.5h6v6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
