"use client";

import HeroBackground from "@/components/HeroBackground";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ExternalLink, CheckCircle2, Sparkles, Utensils, ShoppingCart, Layers, Building, Music } from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";

const projects = [
  {
    id: "kicks-chicken",
    name: "Kick's Chicken",
    url: "https://www.kickschicken.com/",
    image: "/work/kicks-chicken.png",
    location: "Springfield, MO",
    tagline: "High-speed digital menu platform & local search architecture for a premier chicken brand.",
    description:
      "Kick's Chicken is a fast-casual chicken restaurant in Springfield, MO known for hand-breaded tenders, bone-in wings, loaded mac & cheese, and signature craft sauces. We built an ultra-fast, mobile-first digital menu and local search experience engineered to streamline high carryout order volume.",
    problem:
      "During peak lunch and dinner rushes, phone lines backed up with customers asking about menu options, sauces, and store hours. Their paper menus and social photos could not properly spotlight high-margin loaded macs and signature tenders, and diners lacked an instant mobile carryout interface.",
    solution:
      "Built a custom, mobile-first website with a categorized visual menu, item detail pop-ups, a scrolling strip of real Google reviews, and local business markup so Springfield searches can find it.",
    result:
      "Customers can now check the menu, sauces and hours on their phone before they call, and the site is ready for online ordering when the restaurant wants it.",
    elements: [
      "Interactive 20+ item visual menu with customization detail modals",
      "Springfield, MO LocalBusiness schema & geographic search ranking",
      "Scrolling strip of real Google reviews",
      "One-tap mobile call-to-order routing and native maps integration",
      "Sub-second page speeds with zero third-party ordering commissions",
    ],
    tech: ["Next.js", "Tailwind CSS", "Local SEO Schema", "Vercel Edge", "Semantic HTML5"],
    kind: "Client project",
    icon: Utensils,
  },
  {
    id: "aligne-studio",
    name: "aligné studio",
    url: "https://www.alignestudiomo.com/",
    image: "/work/aligne-studio.png",
    location: "Springfield, MO",
    tagline: "Booking-first website for an on-demand heated Pilates studio.",
    description:
      "aligné studio is an on-demand, self-guided heated Pilates studio in Springfield, MO: private stations, video-guided workouts and colorful mood lighting. We built a site that explains how the studio works and gets people booked.",
    problem:
      "The studio works differently from a class-based gym, with no live instructors and private stations you reserve, so first-time visitors need to understand it quickly, then book, choose a membership and sign the waiver in one place.",
    solution:
      "A hand-built site with a clear how-it-works walkthrough, station reservations, membership options, an online liability waiver, and hours, address and phone in the header of every page.",
    result:
      "Visitors can learn how the studio works, reserve a station, pick a membership and sign the waiver online.",
    elements: [
      "Reserve-a-station booking flow",
      "Membership and pass options",
      "Online liability waiver",
      "How-it-works walkthrough for first-time visitors",
      "Hours, address and phone on every page",
    ],
    tech: ["HTML5", "CSS3", "JavaScript"],
    kind: "Client project",
    icon: Sparkles,
  },
  {
    id: "nawabs",
    name: "Nawab's Indian Cuisine",
    url: "https://nawabsosagebeach.vercel.app/",
    image: "/work/nawabs.png",
    location: "Osage Beach, MO",
    tagline: "Menu, online ordering and catering for an Indian restaurant at the Lake of the Ozarks.",
    description:
      "Nawab's Indian Cuisine is a new Indian restaurant in Osage Beach, MO, serving dine-in, takeout and delivery with a weekend all-you-can-eat buffet. We built their first website ahead of launch.",
    problem:
      "A brand-new restaurant needed to be found and ordered from right away: a full menu, buffet times and catering options in one place, without relying on third-party apps.",
    solution:
      "A hand-built site with a categorized menu and cart for online orders, weekend buffet details, quarter-, half- and full-tray catering, real Google reviews, and tap-to-call and directions throughout.",
    result:
      "Guests can browse the menu, order for pickup, check buffet hours and plan catering from their phone, with the restaurant's own phone number one tap away.",
    elements: [
      "Categorized menu with cart for online orders",
      "Weekend buffet details and pricing",
      "Catering by tray size with call-to-order",
      "Real Google reviews on the homepage",
      "Halal and gluten-free options highlighted",
    ],
    tech: ["HTML5", "CSS3", "JavaScript", "Vercel"],
    kind: "Client project",
    icon: Utensils,
  },
  {
    id: "sonix-matrix",
    name: "SONIX Matrix",
    url: "https://sonix-matrix-audio.vercel.app/",
    image: "/work/sonix-matrix.png",
    location: "Audio / DSP Hardware",
    tagline: "Tactile quantum dot-matrix synthesizer & generative spatial audio workstation.",
    description:
      "Concept build: a product page for SONIX Matrix MK-IV, a fictional generative synthesizer with an illuminated dot-matrix interface. Built to show what real-time Web Audio synthesis and canvas animation can do in a browser.",
    problem:
      "Show a hardware product the way it would feel to use: sound you can trigger and a display that reacts, not just photos and a spec sheet.",
    solution:
      "Engineered an interactive optical dot-matrix web architecture featuring suspended requestAnimationFrame loops, real-time Web Audio harmonic synthesis, dynamic audio visualizers (♫ Music Logo, Spectrum Analyzer, Vinyl Grooves, Studio Monitors), and zero-latency hardware control modeling.",
    result:
      "A working in-browser demo: the synth plays chords and arpeggios live, and the dot-matrix display animates without slowing the page.",
    elements: [
      "Custom 24x24 optical micro-array canvas with visibility-gated RAF loop",
      "Interactive Web Audio API polyphonic chord & arpeggio synthesis",
      "Dynamic visualizer modes (♫ Music Logo, Equalizer, Vinyl, Studio Monitors)",
      "Interactive browser sound audition deck with live gain & filter modulation",
      "Comprehensive hardware engineering showcase with full DAW ecosystem compatibility",
    ],
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "HTML5 Canvas", "Web Audio API", "Vercel Edge"],
    kind: "Concept build",
    icon: Music,
  },
  {
    id: "lum-studio",
    name: "LÜM Studio",
    url: "https://lumstudio.netlify.app/",
    image: "/work/lum-studio.png",
    location: "St. Louis, MO",
    tagline: "Minimalist e-commerce storefront for a contemporary furniture designer.",
    description:
      "Concept build: a storefront for LÜM Studio, a fictional St. Louis furniture brand focused on clean, minimalist living. Built to show a luxury e-commerce experience with a short, simple checkout.",
    problem:
      "Design a store that feels as considered as the furniture: fast on phones, quiet typography and a checkout that takes a few taps.",
    solution:
      "Developed a custom Next.js storefront with tailored typography, sub-second product page transitions, seamless cart state management, and direct Stripe checkout.",
    result:
      "Product pages that load quickly and a cart-to-checkout flow shown end to end, matched to a minimalist design language.",
    elements: [
      "Full e-commerce cart & Stripe checkout flow",
      "Newsletter capture with instant promo code delivery",
      "Mobile-first luxury monochrome design language",
      "High-resolution image optimization with zero lag",
      "Clean semantic architecture with sub-second page loads",
    ],
    tech: ["Next.js", "Tailwind CSS", "Stripe API", "Netlify", "Framer Motion"],
    kind: "Concept build",
    icon: ShoppingCart,
  },
  {
    id: "vanguard-architects",
    name: "Vanguard Architects",
    url: "https://vangaurdarchitects.netlify.app/",
    image: "/work/vangaurd.png",
    location: "New York, NY",
    tagline: "High-impact visual showcase for an urban architectural firm.",
    description:
      "Concept build: an editorial web presence for Vanguard Architects, a fictional firm working in urban planning, interior architecture and sustainable commercial design.",
    problem:
      "Present work from several cities in one place, in a layout bold enough for an architecture audience and easy to keep up to date.",
    solution:
      "Engineered an editorial-style digital showcase with bold grid layouts, interactive project filter categories, and a clean global office presence directory.",
    result:
      "An editorial portfolio that shows a full range of projects across cities, from 4K screens down to phones.",
    elements: [
      "Dynamic service & portfolio showcase with detailed project briefs",
      "Multi-location corporate presence mapping",
      "Responsive fluid layout optimized for 4K displays down to mobile",
      "Editorial typography with smooth scroll transitions",
    ],
    tech: ["Next.js", "Tailwind CSS", "Framer Motion", "Netlify"],
    kind: "Concept build",
    icon: Building,
  },
  {
    id: "harbor-hearth",
    name: "Harbor & Hearth",
    url: "https://harbor-hearth.vercel.app/",
    image: "/work/harbor-hearth.png",
    location: "Ann Arbor, MI",
    tagline: "Interactive property management platform with live rental listings.",
    description:
      "Concept build: a listings platform for Harbor & Hearth, a fictional boutique property manager in Michigan, with interactive rental market charts.",
    problem:
      "Let prospective tenants see what's available, and the details, without downloading PDF flyers or waiting for a callback.",
    solution:
      "Constructed a dynamic listings catalog with instant search filters, unit specifications, and an interactive local rental market intelligence chart.",
    result:
      "Tenants can browse units, filter instantly and send an inquiry online.",
    elements: [
      "Filterable property catalog with 15+ sample units",
      "Interactive market intelligence and pricing charts",
      "Fast leasing inquiry forms with automated notifications",
      "Warm earth-toned responsive design system",
    ],
    tech: ["HTML5", "CSS3", "JavaScript", "Chart.js", "Vercel"],
    kind: "Concept build",
    icon: Layers,
  },
];

export default function WorkPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-16 bg-background transition-colors duration-300 relative overflow-hidden">
        <HeroBackground />
        <div className="mx-auto max-w-[1100px] px-6 relative z-10">
          <div className="mb-8">
            <Breadcrumbs items={[{ label: "Work", href: "/work" }]} />
          </div>

          <motion.div
            className="text-center mb-6"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="apple-badge mb-4">
              <Sparkles className="h-3.5 w-3.5 text-[#D4AF37]" />
              Recent Projects
            </div>
            <h1
              className="text-foreground font-sans font-bold uppercase tracking-tight"
              style={{ fontSize: "clamp(2.2rem, 5vw, 3.75rem)", lineHeight: "1.06" }}
            >
              Our Work<span className="text-[#D4AF37]">.</span>
            </h1>
            <p
              className="mx-auto mt-4 max-w-xl text-muted-foreground font-sans text-base leading-relaxed"
            >
              Each project below shows the problem the business had, what we built, and what changed.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Projects Detailed List */}
      <section className="bg-card border-y border-border transition-colors duration-300">
        <div className="mx-auto max-w-[1100px] px-6 apple-section-spacing">
          <div className="space-y-24">
            {projects.map((project, i) => (
              <motion.div
                key={project.id}
                id={project.id}
                className="scroll-mt-28 apple-bento-card p-6 sm:p-10 border border-border"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true, margin: "-60px" }}
              >
                {/* Header row */}
                <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                  <div className="flex items-center gap-3">
                    <span className="w-8 h-8 rounded-lg bg-[#D4AF37]/10 flex items-center justify-center text-[#D4AF37] border border-[#D4AF37]/20">
                      <project.icon className="h-4 w-4" />
                    </span>
                    <div>
                      <h2 className="text-foreground font-sans font-bold text-xl sm:text-2xl uppercase tracking-tight">
                        {project.name}
                      </h2>
                      <span className="text-[10px] text-[#D4AF37] font-bold uppercase tracking-wider">
                        {project.location}
                      </span>
                      <span className="ml-2 inline-block rounded-full border border-border px-2 py-0.5 text-[9px] font-mono uppercase tracking-wider text-muted-foreground align-middle">
                        {project.kind}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Preview Image */}
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block relative aspect-[16/9] w-full rounded-2xl overflow-hidden border border-border bg-muted mb-8 shadow-xl"
                >
                  <Image
                    src={project.image}
                    alt={`${project.name} live web architecture platform preview — ${project.location}`}
                    fill
                    className="object-cover object-top filter brightness-90 group-hover:brightness-100 transition-all duration-700 scale-[1.01] group-hover:scale-[1.03]"
                    sizes="(max-width: 1100px) 100vw, 1100px"
                    priority={i === 0}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end justify-end sm:justify-between gap-4 p-4 sm:p-6">
                    <span className="hidden sm:block text-white text-xs font-semibold">
                      {project.tagline}
                    </span>
                    <span className="inline-flex shrink-0 whitespace-nowrap items-center gap-1.5 px-4 py-2 rounded-full bg-[#D4AF37] text-black text-xs font-bold uppercase tracking-wider shadow-lg group-hover:bg-white transition-colors">
                      Visit Live Site <ExternalLink className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </a>

                {/* Problem - Solution - Result 3-Column Bento */}
                <div className="grid gap-4 md:grid-cols-3 mb-8">
                  <div className="p-5 rounded-2xl bg-card border border-border">
                    <span className="text-red-400 text-[10px] font-bold uppercase tracking-wider block mb-2">
                      {project.kind === "Concept build" ? "1. The Brief" : "1. The Bottleneck"}
                    </span>
                    <p className="text-muted-foreground text-xs leading-relaxed">
                      {project.problem}
                    </p>
                  </div>

                  <div className="p-5 rounded-2xl bg-card border border-[#D4AF37]/30 bg-[#D4AF37]/[0.02]">
                    <span className="text-[#D4AF37] text-[10px] font-bold uppercase tracking-wider block mb-2">
                      {project.kind === "Concept build" ? "2. The Build" : "2. The Solution"}
                    </span>
                    <p className="text-muted-foreground text-xs leading-relaxed">
                      {project.solution}
                    </p>
                  </div>

                  <div className="p-5 rounded-2xl bg-card border border-emerald-500/30 bg-emerald-500/[0.02]">
                    <span className="text-emerald-400 text-[10px] font-bold uppercase tracking-wider block mb-2">
                      {project.kind === "Concept build" ? "3. What It Shows" : "3. The Result"}
                    </span>
                    <p className="text-muted-foreground text-xs leading-relaxed">
                      {project.result}
                    </p>
                  </div>
                </div>

                {/* Deliverables & Tech Stack */}
                <div className="grid gap-6 md:grid-cols-2 pt-6 border-t border-border">
                  <div>
                    <h3 className="text-foreground font-sans font-bold text-xs uppercase tracking-wider mb-3">
                      Delivered Features:
                    </h3>
                    <ul className="space-y-2.5">
                      {project.elements.map((el, ei) => (
                        <li key={ei} className="flex items-start gap-2.5 text-xs text-muted-foreground">
                          <CheckCircle2 className="h-4 w-4 text-[#D4AF37] flex-shrink-0 mt-0.5" />
                          <span>{el}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-foreground font-sans font-bold text-xs uppercase tracking-wider mb-3">
                      Engineered With:
                    </h3>
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="px-3 py-1 rounded-full bg-card border border-border text-[10px] font-mono font-bold uppercase tracking-wider text-muted-foreground"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-[#D4AF37] text-black hover:bg-white transition-all font-bold text-xs uppercase tracking-wider px-6 py-2.5 shadow-lg shadow-[#D4AF37]/10"
                    >
                      Visit {project.name} <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-background transition-colors duration-300">
        <div className="mx-auto max-w-[980px] px-6 text-center apple-section-spacing">
          <h2
            className="text-foreground font-sans font-bold uppercase tracking-tight"
            style={{ fontSize: "clamp(1.8rem, 4vw, 2.75rem)", lineHeight: "1.1" }}
          >
            Ready to solve your digital bottleneck?
          </h2>
          <p className="mx-auto mt-4 mb-8 max-w-md text-muted-foreground font-sans text-base leading-relaxed">
            Work directly with Pratham Verma. Book a free 15-minute call and get a fixed price for your project.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/#book-discovery"
              className="inline-flex items-center gap-2 rounded-full bg-[#D4AF37] text-black hover:bg-white transition-all font-bold tracking-wider uppercase text-xs px-8 py-3.5 shadow-lg shadow-[#D4AF37]/10"
            >
              Book Discovery Call <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/pricing"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-foreground hover:border-[#D4AF37] transition-all"
            >
              See Pricing
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
