"use client";

import HeroBackground from "@/components/HeroBackground";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
import DiscoveryScheduler from "@/components/DiscoveryScheduler";

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-14 bg-background transition-colors duration-300 relative overflow-hidden">
        <HeroBackground />
        <div className="mx-auto max-w-[980px] px-6 relative z-10 text-center">
          <div className="mb-6 flex justify-center">
            <Breadcrumbs items={[{ label: "Contact", href: "/contact" }]} />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="apple-badge mb-4">
              <Sparkles className="h-3.5 w-3.5 text-[#D4AF37]" />
              Reply within 24 hours
            </div>
          </motion.div>

          <motion.h1
            className="text-foreground font-sans font-bold uppercase tracking-tight"
            style={{
              fontSize: "clamp(2.2rem, 5vw, 3.5rem)",
              lineHeight: "1.06",
            }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Let&apos;s Talk About Your Website<span className="text-[#D4AF37]">.</span>
          </motion.h1>

          <motion.p
            className="mx-auto mt-4 max-w-xl text-muted-foreground font-sans text-base leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Talk directly with Pratham Verma. Book a free 15-minute call below, or send a few details and get a written quote.
          </motion.p>
        </div>
      </section>

      {/* Embedded Discovery Call Scheduler */}
      <DiscoveryScheduler id="book-discovery" />
    </>
  );
}
