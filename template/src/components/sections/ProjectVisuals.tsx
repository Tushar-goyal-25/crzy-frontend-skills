import { motion } from "framer-motion";

/* Small looping motion graphics that stand in for product videos. */

const agents = [
  { name: "claude", state: "running", color: "#9aa3ae" },
  { name: "codex", state: "needs input", color: "#ff2424" },
  { name: "gemini", state: "done", color: "#e6e9ee" },
  { name: "aider", state: "running", color: "#9aa3ae" },
];

export const AgentGridVisual = () => (
  <div className="grid h-full w-full grid-cols-2 gap-2 p-5 md:p-6">
    {agents.map((a, i) => (
      <motion.div
        key={a.name}
        className="relative flex flex-col overflow-hidden rounded-xl border bg-black/80 p-3 font-mono text-[10px] text-white/70"
        animate={{ borderColor: [a.color, "rgba(255,255,255,0.08)", a.color] }}
        transition={{ duration: 2.4, repeat: Infinity, delay: i * 0.4 }}
      >
        <div className="mb-2 flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-[#ff5f57]" />
          <span className="h-1.5 w-1.5 rounded-full bg-[#febc2e]" />
          <span className="h-1.5 w-1.5 rounded-full bg-[#28c840]" />
          <span className="ml-auto text-[9px] text-white/40">{a.name}</span>
        </div>
        {[0.9, 0.6, 0.75, 0.4].map((w, j) => (
          <motion.span
            key={j}
            className="mb-1.5 block h-1 rounded-full bg-white/25"
            initial={{ width: 0 }}
            animate={{ width: [`0%`, `${w * 100}%`, `${w * 100}%`] }}
            transition={{ duration: 3, delay: i * 0.3 + j * 0.25, repeat: Infinity, repeatDelay: 1.2, times: [0, 0.4, 1] }}
          />
        ))}
        <span className="mt-auto flex items-center gap-1 text-[9px]" style={{ color: a.color }}>
          <motion.span
            className="inline-block h-2.5 w-1 bg-current"
            animate={{ opacity: [1, 0, 1] }}
            transition={{ duration: 1, repeat: Infinity }}
          />
          {a.state}
        </span>
      </motion.div>
    ))}
  </div>
);

const messages = ["Mum: dinner at 8?", "Promo: 70% off!!!", "Boss: call me", "Unknown: verify acct"];
const outcomes = [
  { label: "Deliver", color: "#e6e9ee" },
  { label: "Quiet", color: "#6b7380" },
  { label: "Deliver", color: "#e6e9ee" },
  { label: "Block", color: "#ff2424" },
];

export const RouterVisual = () => (
  <div className="relative flex h-full w-full items-center justify-between gap-3 p-5 md:p-7">
    <div className="flex w-[38%] flex-col gap-2">
      {messages.map((m, i) => (
        <motion.div
          key={m}
          className="truncate rounded-2xl rounded-bl-sm bg-foreground/10 px-3 py-1.5 text-[10.5px] text-foreground/80 backdrop-blur"
          animate={{ x: [-20, 0, 0, 30], opacity: [0, 1, 1, 0] }}
          transition={{ duration: 4, repeat: Infinity, delay: i * 1, times: [0, 0.15, 0.7, 1] }}
        >
          {m}
        </motion.div>
      ))}
    </div>
    <div className="relative flex h-20 w-20 shrink-0 items-center justify-center">
      <motion.span
        className="absolute inset-0 rounded-full bg-gradient-to-br from-glow-1 via-glow-3 to-glow-1 blur-md"
        animate={{ scale: [1, 1.15, 1], opacity: [0.6, 0.9, 0.6] }}
        transition={{ duration: 2, repeat: Infinity }}
      />
      <span className="relative flex h-16 w-16 items-center justify-center rounded-full bg-background font-mono text-[10px] font-medium">
        Claude
      </span>
    </div>
    <div className="flex w-[30%] flex-col gap-2">
      {outcomes.map((o, i) => (
        <motion.div
          key={i}
          className="flex items-center gap-2 rounded-full border border-foreground/10 px-3 py-1.5 font-mono text-[10px]"
          animate={{ opacity: [0.25, 1, 0.25] }}
          transition={{ duration: 4, repeat: Infinity, delay: i * 1 + 1.6 }}
        >
          <span className="h-1.5 w-1.5 rounded-full" style={{ background: o.color }} />
          {o.label}
        </motion.div>
      ))}
    </div>
  </div>
);

export const EngineVisual = () => (
  <div className="flex h-full w-full flex-col justify-between p-5 md:p-7">
    <div className="flex items-baseline justify-between font-mono text-[10px] uppercase tracking-[0.15em] text-foreground/50">
      <span>throughput</span>
      <span className="text-primary">● live</span>
    </div>
    <p className="text-4xl font-semibold tracking-[-0.05em] md:text-5xl">
      33,000<span className="ml-1 text-base font-normal text-foreground/50">rec/s</span>
    </p>
    <div className="flex h-24 items-end gap-1">
      {Array.from({ length: 28 }).map((_, i) => (
        <motion.span
          key={i}
          className="flex-1 rounded-t-sm bg-gradient-to-t from-steel/25 to-glow-1"
          animate={{ height: [`${20 + ((i * 37) % 60)}%`, `${40 + ((i * 53) % 60)}%`, `${20 + ((i * 37) % 60)}%`] }}
          transition={{ duration: 1.6 + (i % 5) * 0.2, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
    </div>
  </div>
);

export const GatewayVisual = () => (
  <div className="relative flex h-full w-full items-center justify-center gap-4 p-6 md:gap-8">
    <motion.div
      className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-[#e6e9ee] to-[#5b636e] font-mono text-xs font-bold text-black shadow-[0_0_40px_rgba(195,201,210,0.35)]"
      animate={{ rotateY: [0, 360] }}
      transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
    >
      USDC
    </motion.div>
    <div className="relative h-px w-20 bg-foreground/15 md:w-28">
      <motion.span
        className="absolute -top-[3px] h-[7px] w-7 rounded-full bg-gradient-to-r from-transparent via-glow-3 to-glow-1"
        animate={{ left: ["-10%", "100%"] }}
        transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
      />
      <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap font-mono text-[10px] text-foreground/50">
        &lt; 5s
      </span>
    </div>
    <div className="relative flex h-20 w-20 items-center justify-center rounded-full border border-foreground/15 bg-foreground/5 text-2xl font-semibold">
      $
      <motion.span
        className="absolute -right-1 -top-1 flex h-6 w-6 items-center justify-center rounded-full bg-primary text-[11px] text-white"
        animate={{ scale: [0, 1.15, 1, 1, 0] }}
        transition={{ duration: 2.8, repeat: Infinity, times: [0, 0.2, 0.3, 0.85, 1] }}
      >
        ✓
      </motion.span>
    </div>
  </div>
);
