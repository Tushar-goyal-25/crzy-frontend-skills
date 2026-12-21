import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { contact } from "@/data/portfolioData";

type Status = "idle" | "submitting" | "success";

const field =
  "peer w-full rounded-2xl border hairline bg-foreground/[0.04] px-4 pb-2.5 pt-6 text-[15px] text-foreground outline-none transition-colors placeholder:text-transparent focus:border-primary/60 focus:bg-foreground/[0.06] disabled:opacity-60";
const label =
  "pointer-events-none absolute left-4 top-4 origin-left text-[15px] text-muted-foreground transition-all duration-200 peer-focus:top-2 peer-focus:text-[11px] peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:text-[11px]";

export const ContactForm = () => {
  const [status, setStatus] = useState<Status>("idle");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus("submitting");
    try {
      const response = await fetch(`https://formspree.io/f/${contact.formspreeId}`, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      if (!response.ok) throw new Error("Submission failed");
      setStatus("success");
      form.reset();
      toast.success("Message sent — I'll get back to you soon.");
    } catch {
      setStatus("idle");
      toast.error("Something went wrong. Please try again or email me directly.");
    }
  };

  return (
    <AnimatePresence mode="wait">
      {status === "success" ? (
        <motion.div
          key="done"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex h-full min-h-[340px] flex-col items-center justify-center gap-3 text-center"
        >
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-primary text-white">
            <Check className="h-6 w-6" />
          </span>
          <p className="text-2xl font-semibold tracking-[-0.03em]">Message sent.</p>
          <p className="text-muted-foreground">I'll reply as soon as I can.</p>
        </motion.div>
      ) : (
        <motion.form key="form" onSubmit={handleSubmit} className="flex flex-col gap-3" exit={{ opacity: 0, y: -10 }}>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="relative">
              <input id="cf-name" name="name" placeholder="Name" required disabled={status === "submitting"} className={field} />
              <label htmlFor="cf-name" className={label}>Your name</label>
            </div>
            <div className="relative">
              <input id="cf-email" type="email" name="email" placeholder="Email" required disabled={status === "submitting"} className={field} />
              <label htmlFor="cf-email" className={label}>Email address</label>
            </div>
          </div>
          <div className="relative">
            <textarea id="cf-msg" name="message" placeholder="Message" rows={5} required disabled={status === "submitting"} className={`${field} resize-none`} />
            <label htmlFor="cf-msg" className={label}>What would you like to build?</label>
          </div>
          <button
            type="submit"
            disabled={status === "submitting"}
            className="group mt-1 inline-flex items-center justify-center gap-2 rounded-full bg-foreground px-6 py-4 text-sm font-medium text-background transition-transform hover:scale-[1.01] active:scale-[0.98] disabled:opacity-70"
          >
            {status === "submitting" ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" /> Sending…
              </>
            ) : (
              <>
                Send message <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </>
            )}
          </button>
        </motion.form>
      )}
    </AnimatePresence>
  );
};
