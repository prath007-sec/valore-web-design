"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Check, ArrowUpRight, Globe, Layers, ShieldCheck } from "lucide-react";
import MaskedText from "./ui/MaskedText";
import RollingText from "./ui/RollingText";

// Prices are "starting at" and only shown on /pricing; the homepage shows no numbers.
export default function PricingQuoteSection({
  showHeader = true,
  showPrices = false,
}: {
  showHeader?: boolean;
  showPrices?: boolean;
}) {
  // Rendered on both "/" and "/pricing", which each contain #book-discovery.
  const pathname = usePathname();
  // Prices and contents follow the Stand Out Plan pricing ladder (Obsidian, Step 4b).
  const tiers = [
    {
      title: "Starter Site",
      tagline: "For getting found",
      description: "A fast, custom website that makes your business look established and easy to contact.",
      price: "From $997",
      priceNote: "one-time · fixed quote before we start",
      icon: Globe,
      timeline: "Live in 1–2 weeks",
      specs: [
        "1–5 custom pages, designed for your business",
        "Built for phones first, with tap-to-call",
        "Local search setup so nearby customers find you",
        "Contact form that emails you every lead",
        "You own the site, the code and the domain",
      ],
      highlighted: false,
      ctaText: "Start a Starter Site",
      focusParam: "Starter Site",
    },
    {
      title: "Growth Site",
      tagline: "For getting booked",
      description: "Everything in Starter, plus the tools that turn visitors into booked appointments and sales.",
      price: "From $1,997",
      priceNote: "one-time · fixed quote before we start",
      icon: Layers,
      timeline: "Live in 2–3 weeks",
      specs: [
        "Everything in Starter Site",
        "Online booking or Stripe payments",
        "A page for each service you offer",
        "Automatic review requests after each visit",
        "Instant text alerts when a new lead comes in",
        "Optional AI chat to answer questions 24/7",
      ],
      highlighted: true,
      badge: "Most Popular",
      ctaText: "Start a Growth Site",
      focusParam: "Growth Site",
    },
    {
      title: "Care Plan",
      tagline: "For staying fast",
      description: "We host, update and look after your site every month, so it never falls behind.",
      price: "From $79/mo",
      priceNote: "month to month · Growth plan from $299/mo",
      icon: ShieldCheck,
      timeline: "No contract",
      specs: [
        "Hosting and SSL included",
        "Updates and fixes, usually within a day",
        "Monthly speed and uptime checks",
        "Small text and photo changes included",
        "Growth plan option: adds local search work, Google posts and a monthly report",
      ],
      highlighted: false,
      ctaText: "Ask About Care",
      focusParam: "Care Plan",
    },
  ];

  return (
    <section id="pricing" className={`bg-background text-foreground border-b border-border relative overflow-hidden ${showHeader ? "py-28 sm:py-36" : "pt-4 pb-24 sm:pb-32"} transition-colors duration-300`}>
      <div className="mx-auto max-w-[1140px] px-6 relative z-10">
        {/* Header (hidden on /pricing, whose page hero already says it) */}
        {showHeader && (
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-4"
          >
            <span className="font-mono text-[10px] tracking-[0.25em] text-muted-foreground uppercase">
              Pricing
            </span>
          </motion.div>

          <MaskedText
            as="h2"
            text={[
              "SIMPLE, FIXED PRICES."
            ]}
            className="text-foreground font-sans font-bold leading-[1.05] tracking-[-0.03em] uppercase text-center"
            lineClassName="text-[clamp(2.2rem,5vw,3.75rem)] text-foreground"
            delay={0.1}
            stagger={0.12}
          />

          <motion.p
            className="mt-6 text-sm sm:text-base text-muted-foreground font-sans leading-relaxed tracking-tight max-w-xl mx-auto"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.25 }}
          >
            A fixed, written quote before any work starts. No hidden fees, no long contracts, and you own your site and domain.
          </motion.p>
        </div>
        )}

        {/* Tiers Grid */}
        <div className="grid gap-6 lg:grid-cols-3 items-stretch">
          {tiers.map((tier, idx) => {
            const Icon = tier.icon;
            return (
              <motion.div
                key={tier.title}
                className={`group relative flex flex-col justify-between rounded-3xl p-8 sm:p-9 transition-all duration-500 ${
                  tier.highlighted
                    ? "bg-card border-2 border-foreground/30 shadow-2xl relative lg:-translate-y-2"
                    : "bg-card border border-border hover:border-foreground/30 shadow-md"
                }`}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  type: "spring",
                  bounce: 0,
                  duration: 0.5,
                  delay: idx * 0.1,
                }}
              >
                <div>
                  {/* Top Badge */}
                  <div className="flex items-center justify-between pb-6 mb-6 border-b border-border">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full border border-border flex items-center justify-center text-muted-foreground">
                        <Icon className="h-4 w-4" />
                      </div>
                      <span className="whitespace-nowrap font-mono text-[10px] tracking-[0.2em] text-muted-foreground uppercase">
                        {tier.tagline}
                      </span>
                    </div>
                    {tier.badge && (
                      <span className="whitespace-nowrap font-mono text-[9px] tracking-widest uppercase bg-foreground text-background font-bold px-3 py-1 rounded-full">
                        {tier.badge}
                      </span>
                    )}
                  </div>

                  <h3 className="font-sans font-bold text-2xl text-foreground uppercase tracking-tight mb-2">
                    {tier.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed mb-6">
                    {tier.description}
                  </p>

                  <div className="mb-5">
                    <p className="font-sans font-bold text-4xl tracking-tight text-foreground">
                      {showPrices ? tier.price : "Free quote"}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">{showPrices ? tier.priceNote : "Fixed price, within 24 hours"}</p>
                  </div>

                  <div className="inline-block font-mono text-[11px] tracking-wider uppercase text-foreground mb-8 py-1 px-3 rounded-full bg-muted border border-border">
                    {tier.timeline}
                  </div>

                  {/* Feature specs */}
                  <div className="space-y-3 pt-6 border-t border-border">
                    <span className="block font-mono text-[9px] uppercase tracking-[0.2em] text-muted-foreground">
                      What you get
                    </span>
                    <ul className="space-y-2.5">
                      {tier.specs.map((spec, sIdx) => (
                        <li key={sIdx} className="flex items-start gap-2.5 text-xs text-foreground/90">
                          <Check className="h-4 w-4 text-[#D4AF37] shrink-0 mt-0.5" />
                          <span>{spec}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Tier CTA with Instant Active Response */}
                <div className="mt-10 pt-6 border-t border-border">
                  <Link
                    href={`${pathname}?tier=${encodeURIComponent(tier.focusParam)}#book-discovery`}
                    className={`group/btn relative w-full inline-flex items-center justify-center gap-2 rounded-full py-3.5 px-6 font-mono text-[11px] tracking-wider uppercase transition-all duration-200 active:scale-[0.97] ${
                      tier.highlighted
                        ? "bg-foreground text-background font-bold hover:opacity-90 shadow-md"
                        : "border border-border bg-muted/50 text-foreground hover:bg-foreground hover:text-background"
                    }`}
                  >
                    <RollingText duplicateClassName={tier.highlighted ? "text-background" : "text-background"}>
                      {tier.ctaText}
                    </RollingText>
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Switch & Own: fixed-price move off a site builder or rented template */}
        <div className="mt-8 rounded-3xl border border-border bg-card p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="font-sans font-bold text-lg text-foreground uppercase tracking-tight">
              Switch &amp; Own{showPrices && <span className="text-[#D4AF37]"> from $1,497</span>}
            </p>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed mt-1 max-w-2xl">
              Stuck on Wix, Squarespace or a rented template site? We rebuild it, move all your content and
              set up redirects for one fixed price. Then the code and the domain are yours.
            </p>
          </div>
          <Link
            href={`${pathname}?tier=${encodeURIComponent("Switch & Own")}#book-discovery`}
            className="shrink-0 inline-flex items-center justify-center gap-2 rounded-full border border-border bg-muted/50 text-foreground hover:bg-foreground hover:text-background py-3.5 px-6 font-mono text-[11px] tracking-wider uppercase transition-all duration-200"
          >
            Plan My Switch
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
