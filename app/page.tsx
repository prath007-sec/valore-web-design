"use client";

import Hero from "@/components/Hero";
import ServicesSection from "@/components/ServicesSection";
import AboutMeSection from "@/components/AboutMeSection";
import PricingQuoteSection from "@/components/PricingQuoteSection";
import DiscoveryScheduler from "@/components/DiscoveryScheduler";
import FeaturedCaseStudy from "@/components/FeaturedCaseStudy";
import MultiAxisScrollShowcase from "@/components/MultiAxisScrollShowcase";
import AnimatedSection from "@/components/AnimatedSection";
import MaskedText from "@/components/ui/MaskedText";

// Only confirmed clients belong here. Add new quotes when a client gives one.
const testimonial = {
  quote: "Pratham didn't just build us a website; he completely re-engineered our customer flow. Our online menu is lightning fast, and our carryout calls are smoother than ever during peak dinner rushes.",
  name: "Kyle & Xavier",
  title: "Founders",
  company: "Kick's Chicken (Springfield, MO)",
};

export default function Home() {
  return (
    <>
      {/* ─── HERO SECTION ─── */}
      <Hero />

      {/* ─── CORE CAPABILITIES & CAPABILITY SPECIFICATIONS ─── */}
      <div id="services" className="scroll-mt-20">
        <ServicesSection />
      </div>

      {/* ─── PORTFOLIO SHOWCASE: 2D MULTI-AXIS SPATIAL JOURNEY (HORIZONTAL THEN DOWN) ─── */}
      <MultiAxisScrollShowcase />

      {/* ─── FEATURED CLIENT CASE STUDY (KICK'S CHICKEN) ─── */}
      <FeaturedCaseStudy />

      {/* ─── ABOUT ME / FOUNDER DISCIPLINE ─── */}
      <div id="about-me" className="scroll-mt-20">
        <AboutMeSection />
      </div>

      {/* ─── DIRECT CALENDAR SCHEDULER & PROJECT SPEC ─── */}
      <DiscoveryScheduler id="book-discovery" />

      {/* ─── PRICING & SCOPE SPECIFICATIONS ─── */}
      <PricingQuoteSection />

      {/* ─── TESTIMONIALS (FOUNDER FEEDBACK) ─── */}
      <AnimatedSection>
        <section className="bg-background text-foreground border-b border-border py-28 sm:py-36 transition-colors duration-300">
          <div className="mx-auto max-w-[980px] px-6">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <div className="mb-4">
                <span className="font-mono text-[10px] tracking-[0.25em] text-muted-foreground uppercase">
                  Client Feedback
                </span>
              </div>
              <MaskedText
                as="h2"
                text={[
                  "FROM OUR CLIENTS."
                ]}
                className="text-foreground font-sans font-bold leading-[1.05] tracking-[-0.03em] uppercase text-center"
                lineClassName="text-[clamp(2.2rem,4.5vw,3.5rem)] text-foreground"
                delay={0.1}
              />
            </div>

            <figure className="mx-auto max-w-2xl rounded-3xl border border-border bg-card p-8 sm:p-10 flex flex-col items-center text-center shadow-lg">
              <blockquote className="text-foreground font-sans text-sm sm:text-base leading-relaxed max-w-lg mb-8">
                &ldquo;{testimonial.quote}&rdquo;
              </blockquote>
              <figcaption className="pt-6 border-t border-border w-full max-w-[280px] mx-auto text-center">
                <p className="text-foreground font-sans font-bold text-sm">{testimonial.name}</p>
                <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground mt-1">
                  {testimonial.title}, {testimonial.company}
                </p>
              </figcaption>
            </figure>
          </div>
        </section>
      </AnimatedSection>
    </>
  );
}
