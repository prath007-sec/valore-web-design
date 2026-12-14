"use client";

import AnimatedSection from "./AnimatedSection";
import MaskedText from "./ui/MaskedText";

// Only confirmed clients belong here. Add new quotes when a client gives one.
const testimonials = [
  {
    quote: "Pratham didn't just build us a website; he completely re-engineered our customer flow. Our online menu is lightning fast, and our carryout calls are smoother than ever during peak dinner rushes.",
    name: "Kyle & Xavier",
    title: "Founders",
    company: "Kick's Chicken (Springfield, MO)",
  },
  {
    quote: "Pratham built our site from scratch and made the whole thing easy. People can see how the studio works, reserve a station, pick a membership and sign the waiver in one place, and it looks the way the studio feels.",
    name: "Mackenzie M.",
    title: "Owner",
    company: "aligné studio (Springfield, MO)",
  },
  {
    quote: "Pratham had our website ready before we'd even finished setting up. Customers can see the whole menu, the weekend buffet and catering, and order online, and it looks as good as the food.",
    name: "Owner",
    title: "Nawab's Indian Cuisine",
    company: "Osage Beach, MO",
  },
];

export default function Testimonial() {
  return (
    <AnimatedSection>
      <section className="bg-background text-foreground border-b border-border py-28 sm:py-36 transition-colors duration-300">
        <div className="mx-auto max-w-[1180px] px-6">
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

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((testimonial) => (
              <figure
                key={testimonial.name}
                className="rounded-3xl border border-border bg-card p-8 sm:p-10 flex flex-col items-center text-center shadow-lg"
              >
                <blockquote className="text-foreground font-sans text-sm sm:text-base leading-relaxed max-w-lg mb-8 flex-1">
                  &ldquo;{testimonial.quote}&rdquo;
                </blockquote>
                <figcaption className="pt-6 border-t border-border w-full max-w-[280px] mx-auto text-center">
                  <p className="text-foreground font-sans font-bold text-sm">{testimonial.name}</p>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground mt-1">
                    {testimonial.title}, {testimonial.company}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    </AnimatedSection>
  );
}
