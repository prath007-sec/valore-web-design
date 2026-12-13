"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Check if user has already made a selection
    const consent = localStorage.getItem("valore_cookie_consent");
    if (!consent) {
      // Delay display slightly for clean page load experience
      const timer = setTimeout(() => setVisible(true), 1200);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleChoice = (preference: "essential" | "all") => {
    localStorage.setItem("valore_cookie_consent", preference);
    localStorage.setItem("valore_cookie_consent_date", new Date().toISOString());
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.98 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          role="region"
          aria-label="Cookie consent banner"
          className="fixed bottom-3 left-3 right-3 sm:right-auto sm:bottom-5 sm:left-5 z-50 sm:max-w-sm rounded-2xl border border-border bg-card/95 backdrop-blur-2xl p-4 shadow-2xl text-foreground"
        >
          <p className="text-xs text-muted-foreground font-sans leading-relaxed mb-3 pr-1">
            <ShieldCheck className="inline h-3.5 w-3.5 mr-1 -mt-0.5 text-[#D4AF37]" aria-hidden="true" />
            We only use essential cookies and never sell your data.{" "}
            <Link
              href="/privacy"
              className="text-foreground underline underline-offset-2 hover:opacity-80 transition-opacity font-medium"
            >
              Privacy Policy
            </Link>
          </p>

          <div className="flex items-center gap-2">
            <button
              onClick={() => handleChoice("essential")}
              className="flex-1 rounded-full border border-border bg-card px-4 py-2.5 font-mono text-[11px] uppercase tracking-wider text-foreground hover:border-foreground/30 transition-all active:scale-[0.98]"
            >
              Essential Only
            </button>
            <button
              onClick={() => handleChoice("all")}
              className="flex-1 rounded-full bg-foreground text-background px-4 py-2.5 font-mono text-[11px] uppercase tracking-wider font-semibold hover:opacity-90 transition-opacity active:scale-[0.98] shadow-sm"
            >
              Accept All
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
