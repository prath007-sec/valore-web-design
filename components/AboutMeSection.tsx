"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import ValoreLogo from "./ui/ValoreLogo";
import MaskedText from "./ui/MaskedText";

const principles = [
  { title: "You talk to the builder", desc: "No account managers. You work directly with Pratham, start to finish." },
  { title: "You own everything", desc: "Your site, code and domain are yours. No rented templates, no lock-in." },
  { title: "No long contracts", desc: "Fixed prices up front, and care plans are month to month." },
];

const steps = [
  { title: "Free 15-minute call", desc: "We talk about your business and what your site needs to do." },
  { title: "A homepage mockup", desc: "You see your new homepage before you commit to anything." },
  { title: "Live in 1–2 weeks", desc: "We build, you review, and your site goes live." },
];

export default function AboutMeSection() {
  return (
    <section className="bg-background text-foreground border-b border-border py-24 sm:py-32 transition-colors duration-300">
      <div className="mx-auto max-w-[1140px] px-6">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Story */}
          <div className="lg:col-span-7">
            <span className="font-mono text-[11px] tracking-[0.25em] text-muted-foreground uppercase">
              Springfield, Missouri
            </span>
            <MaskedText
              as="h2"
              text={["BASED IN SPRINGFIELD.", "FOCUSED ON YOUR BUSINESS."]}
              className="mt-3 mb-6 text-foreground font-sans font-bold leading-[1.02] tracking-[-0.03em] uppercase"
              lineClassName="text-[clamp(2rem,4.5vw,3.25rem)] text-foreground"
              delay={0.1}
              stagger={0.1}
            />

            <p className="text-muted-foreground font-sans text-base leading-relaxed mb-5">
              Founded and led by <strong className="text-foreground font-semibold">Pratham Verma</strong> in{" "}
              <strong className="text-foreground font-semibold">Springfield, Missouri</strong>, Valore builds custom websites
              and digital systems for local businesses that want more customers finding them on Google.
            </p>
            <p className="text-muted-foreground font-sans text-sm sm:text-base leading-relaxed mb-10">
              Local means you can meet the person building your site, in person, in the 417. We work with businesses across
              Springfield, Nixa, Ozark, Republic, Joplin and Branson, and we know what people around here search for when they
              need you.
            </p>

            <ul className="grid gap-4 sm:grid-cols-3 mb-10">
              {principles.map((item) => (
                <li key={item.title} className="border-t border-border pt-4">
                  <h3 className="font-sans font-bold text-sm text-foreground">{item.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{item.desc}</p>
                </li>
              ))}
            </ul>

            <a
              href="#book-discovery"
              className="group inline-flex items-center gap-2 rounded-full bg-foreground text-background font-mono text-[11px] font-bold tracking-wider uppercase px-7 py-3.5 hover:opacity-90 transition-opacity"
            >
              Book a free call
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>

          {/* How it works */}
          <motion.div
            className="lg:col-span-5 rounded-3xl border border-border bg-card p-7 sm:p-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex items-center justify-between border-b border-border pb-5">
              <div>
                <p className="font-sans font-bold text-lg text-foreground">How it works</p>
                <p className="text-sm text-muted-foreground mt-0.5">Pratham Verma · Founder</p>
              </div>
              <ValoreLogo iconOnly size="sm" />
            </div>
            <ol className="mt-6 space-y-6">
              {steps.map((step, i) => (
                <li key={step.title} className="flex gap-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border font-mono text-xs text-foreground">
                    {i + 1}
                  </span>
                  <div>
                    <p className="font-sans font-semibold text-sm text-foreground">{step.title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{step.desc}</p>
                  </div>
                </li>
              ))}
            </ol>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
