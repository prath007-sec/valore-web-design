"use client";

import { motion } from "framer-motion";
import { ArrowRight, CalendarCheck, Search, Smartphone } from "lucide-react";
import Link from "next/link";
import MaskedText from "./ui/MaskedText";

// What a business owner gets, in their words. Technical detail lives on /process.
const services = [
  {
    icon: Smartphone,
    title: "A website that wins the first click",
    desc: "A custom design that loads fast on phones and makes your business look as good as it is, with your phone number one tap away.",
  },
  {
    icon: Search,
    title: "Found on Google, nearby",
    desc: "Local search setup, service pages and the behind-the-scenes markup Google reads, so people searching near you find you first.",
  },
  {
    icon: CalendarCheck,
    title: "More bookings, less admin",
    desc: "Online booking, review requests, instant lead alerts and optional AI chat that answers common questions day and night.",
  },
];

export default function ServicesSection({ moreHref }: { moreHref?: string }) {
  return (
    <section className="bg-background text-foreground border-b border-border py-24 sm:py-32 transition-colors duration-300">
      <div className="mx-auto max-w-[1140px] px-6">
        <div className="max-w-2xl mb-14">
          <span className="font-mono text-[11px] tracking-[0.25em] text-muted-foreground uppercase">What we do</span>
          <MaskedText
            as="h2"
            text={["WEBSITES THAT BRING", "IN CUSTOMERS."]}
            className="mt-3 text-foreground font-sans font-bold leading-[1.02] tracking-[-0.03em] uppercase"
            lineClassName="text-[clamp(2.2rem,5vw,3.75rem)] text-foreground"
            delay={0.1}
            stagger={0.1}
          />
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {services.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                className="rounded-3xl border border-border bg-card p-7 sm:p-8"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-full border border-border">
                  <Icon className="h-5 w-5 text-[#D4AF37]" aria-hidden="true" />
                </div>
                <h3 className="mt-6 font-sans text-xl font-bold tracking-tight text-foreground">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.desc}</p>
              </motion.div>
            );
          })}
        </div>
        {moreHref && (
          <Link href={moreHref} className="group mt-10 inline-flex items-center gap-2 py-2 text-sm font-semibold text-foreground underline-offset-4 hover:underline">
            See a website upgrade, before and after
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        )}
      </div>
    </section>
  );
}
