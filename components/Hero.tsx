"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { useRouter } from "next/navigation";
import dynamic from "next/dynamic";
import { ArrowUpRight, ArrowRight, CheckCircle2, ChevronDown, Loader2 } from "lucide-react";
import MaskedText from "./ui/MaskedText";
import ScrambleText from "./ui/ScrambleText";
import InquiryError from "./InquiryError";
import { submitInquiry, inquiryMailto, type Inquiry } from "@/lib/submitInquiry";

// Dynamically load MeshGradient on client side to guarantee zero SSR hydration mismatches
const MeshGradient = dynamic(
  () => import("@paper-design/shaders-react").then((mod) => mod.MeshGradient),
  { ssr: false }
);

const scopeOptions = [
  { value: "custom-web", label: "Custom Website" },
  { value: "ecommerce", label: "E-Commerce Store" },
  { value: "replatform", label: "Redesign / Replatform" },
  { value: "ai-workflows", label: "AI & Automation" },
];

const labelClass = "block font-mono text-[10px] uppercase tracking-wider text-muted-foreground mb-1";
// text-base on mobile: iOS Safari zooms the page when a focused field is under 16px.
const fieldClass =
  "w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-base sm:text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-foreground transition-colors";

export default function Hero() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [scope, setScope] = useState("custom-web");
  const [budget, setBudget] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [failedInquiry, setFailedInquiry] = useState<Inquiry | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg("");

    const form = new FormData(e.currentTarget);
    const inquiry: Inquiry = {
      name,
      email,
      subject: `[Valore] New project spec from ${name}`,
      botcheck: form.get("botcheck") === "on",
      fields: {
        project_scope: scopeOptions.find((o) => o.value === scope)?.label,
        budget: budget || "Not specified",
        message,
      },
    };

    const result = await submitInquiry(inquiry);
    setSubmitting(false);
    if (result.ok) {
      setSubmitted(true);
      setTimeout(() => {
        router.push(`/thank-you?name=${encodeURIComponent(name)}&type=spec`);
      }, 1200);
    } else {
      setErrorMsg(result.message);
      setFailedInquiry(inquiry);
    }
  };

  return (
    <section className="relative lg:min-h-[94vh] flex flex-col justify-center bg-background text-foreground pt-28 sm:pt-32 pb-16 sm:pb-20 overflow-hidden transition-colors duration-300">
      {/* Ambient shader background */}
      <div className="absolute inset-0 pointer-events-none opacity-25 dark:opacity-40 overflow-hidden">
        <MeshGradient
          className="w-full h-full"
          colors={["#000000", "#1a1a1a", "#2e2e2e", "#ffffff"]}
          speed={0.85}
          distortion={0.35}
          swirl={0.15}
        />
      </div>

      <div className="mx-auto max-w-[1240px] px-6 z-10 w-full relative">
        <div className="grid lg:grid-cols-12 gap-10 xl:gap-16 items-center">
          {/* Left: headline and intro */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="mb-6"
            >
              <ScrambleText
                text="AI CONSULTING & WEB DESIGN"
                className="font-mono text-[11px] tracking-[0.25em] text-muted-foreground uppercase cursor-default"
                delay={200}
              />
            </motion.div>

            <div className="w-full">
              <MaskedText
                as="h1"
                text={["MORE TRAFFIC & SALES.", "POWERED BY AI."]}
                className="text-foreground font-sans font-bold leading-[0.98] tracking-[-0.035em] uppercase text-left text-balance"
                lineClassName="text-[clamp(2.4rem,5.6vw,4.75rem)] text-foreground"
                delay={0.15}
                stagger={0.12}
                duration={0.9}
              />
            </div>

            <motion.p
              className="mt-6 font-sans text-base text-muted-foreground leading-relaxed tracking-tight max-w-xl"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
            >
              We design fast, custom websites and set up AI systems that bring in more
              visitors, more leads and more sales.
            </motion.p>

            <motion.div
              className="mt-7"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              <Link
                href="/work"
                className="group inline-flex items-center gap-2 py-2 text-sm font-semibold text-foreground underline-offset-4 hover:underline"
              >
                See selected work
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </Link>
            </motion.div>
          </div>

          {/* Right: project inquiry form */}
          <div className="lg:col-span-5 w-full">
            <motion.div
              id="hero-spec-form"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="scroll-mt-28 rounded-3xl border border-border bg-card/95 backdrop-blur-2xl p-6 sm:p-8 shadow-2xl relative overflow-hidden"
            >
              <div className="pb-5 mb-5 border-b border-border">
                <h2 className="font-sans font-bold text-xl uppercase tracking-tight text-foreground">
                  Start a Project
                </h2>
                <p className="text-sm text-muted-foreground font-sans mt-1">
                  You work directly with Pratham Verma. Reply within 24 hours.
                </p>
              </div>

              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="py-12 flex flex-col items-center text-center"
                  >
                    <div className="h-12 w-12 rounded-full bg-foreground/10 text-foreground flex items-center justify-center mb-4">
                      <CheckCircle2 className="h-6 w-6 text-[#D4AF37]" />
                    </div>
                    <h3 className="font-sans font-bold text-lg uppercase tracking-tight text-foreground">
                      Inquiry sent
                    </h3>
                    <p className="text-sm text-muted-foreground font-sans mt-1 max-w-xs">
                      Thanks! Pratham will reply within 24 hours.
                    </p>
                  </motion.div>
                ) : (
                  <form key="form" onSubmit={handleSubmit} className="space-y-4">
                    {/* Honeypot: hidden from people, bots tick it */}
                    <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

                    <div className="grid gap-3.5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="hero-name-input" className={labelClass}>
                          Full Name *
                        </label>
                        <input
                          id="hero-name-input"
                          type="text"
                          required
                          autoComplete="name"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Jane Smith"
                          className={fieldClass}
                        />
                      </div>
                      <div>
                        <label htmlFor="hero-email-input" className={labelClass}>
                          Email *
                        </label>
                        <input
                          id="hero-email-input"
                          type="email"
                          required
                          autoComplete="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="jane@company.com"
                          className={fieldClass}
                        />
                      </div>
                    </div>

                    <div className="grid gap-3.5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="hero-scope-input" className={labelClass}>
                          Project Type
                        </label>
                        <div className="relative">
                          <select
                            id="hero-scope-input"
                            value={scope}
                            onChange={(e) => setScope(e.target.value)}
                            className={`${fieldClass} appearance-none pr-10 cursor-pointer`}
                          >
                            {scopeOptions.map((opt) => (
                              <option key={opt.value} value={opt.value} className="bg-card text-foreground">
                                {opt.label}
                              </option>
                            ))}
                          </select>
                          <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        </div>
                      </div>
                      <div>
                        <label htmlFor="hero-budget-input" className={labelClass}>
                          Budget
                        </label>
                        <input
                          id="hero-budget-input"
                          type="text"
                          value={budget}
                          onChange={(e) => setBudget(e.target.value)}
                          placeholder="A rough range, or not sure yet"
                          className={fieldClass}
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="hero-message-input" className={labelClass}>
                        About Your Project
                      </label>
                      <textarea
                        id="hero-message-input"
                        rows={3}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="What do you need, and when do you want to launch?"
                        className={`${fieldClass} resize-none`}
                      />
                    </div>

                    {errorMsg && failedInquiry && (
                      <InquiryError message={errorMsg} mailto={inquiryMailto(failedInquiry)} />
                    )}

                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full group inline-flex items-center justify-center gap-2 rounded-xl bg-foreground text-background py-3.5 font-mono text-xs uppercase tracking-wider font-bold hover:opacity-90 active:scale-[0.99] transition-all shadow-md disabled:opacity-50 cursor-pointer"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="h-3.5 w-3.5 animate-spin" />
                          <span>Sending...</span>
                        </>
                      ) : (
                        <>
                          <span>Send Inquiry</span>
                          <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </>
                      )}
                    </button>
                  </form>
                )}
              </AnimatePresence>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
