"use client";

// Homepage "Selected Work": a cascading card stack (epic-design, pattern 3).
// Each project card pins near the top; the next one slides over it while the
// buried card scales back and dims. Scrolls vertically, so it never hijacks
// sideways scrolling on phones. Reduced motion: cards stack without animation.

import { useRef, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import MaskedText from "./ui/MaskedText";

type Project = {
  name: string;
  type: string;
  location: string;
  description: string;
  url: string;
  image: string;
  /** Shown as a small label: "Client project" or "Concept build". */
  kind: string;
};

const projects: Project[] = [
  {
    name: "Kick's Chicken",
    type: "Restaurant website",
    location: "Springfield, MO",
    description: "A fast, mobile-first menu site with tap-to-call ordering and local search setup.",
    url: "https://www.kickschicken.com/",
    image: "/work/kicks-chicken.png",
    kind: "Client project",
  },
  {
    name: "aligné studio",
    type: "Studio website",
    location: "Springfield, MO",
    description: "A booking-first site for an on-demand heated Pilates studio: reserve a station, memberships and an online waiver.",
    url: "https://www.alignestudiomo.com/",
    image: "/work/aligne-studio.png",
    kind: "Client project",
  },
  {
    name: "Nawab's Indian Cuisine",
    type: "Restaurant website",
    location: "Osage Beach, MO",
    description: "A menu-first site with online ordering, catering trays, the weekend buffet and real Google reviews.",
    url: "https://nawabsosagebeach.vercel.app/",
    image: "/work/nawabs.png",
    kind: "Client project",
  },
  {
    name: "SONIX Matrix",
    type: "Product showcase",
    location: "Audio hardware",
    description: "A product page concept for a fictional synthesizer, with real-time browser sound and an animated dot-matrix display.",
    url: "https://sonix-matrix-audio.vercel.app/",
    image: "/work/sonix-matrix.png",
    kind: "Concept build",
  },
  {
    name: "LÜM Studio",
    type: "Online store",
    location: "St. Louis, MO",
    description: "A minimal storefront concept for a fictional furniture brand, with quick product pages and a simple Stripe checkout flow.",
    url: "https://lumstudio.netlify.app/",
    image: "/work/lum-studio.png",
    kind: "Concept build",
  },
  {
    name: "Vanguard Architects",
    type: "Portfolio website",
    location: "New York, NY",
    description: "An editorial portfolio concept with bold project grids and filtering, for a fictional architecture practice.",
    url: "https://vangaurdarchitects.netlify.app/",
    image: "/work/vangaurd.png",
    kind: "Concept build",
  },
  {
    name: "Harbor & Hearth",
    type: "Property listings",
    location: "Ann Arbor, MI",
    description: "A rental listings concept with instant filters and an online inquiry form, for a fictional property firm.",
    url: "https://harbor-hearth.vercel.app/",
    image: "/work/harbor-hearth.png",
    kind: "Concept build",
  },
];

const pad = (n: number) => String(n).padStart(2, "0");

// Matches the CSS that turns the stacking on (laptop-size and tall enough).
const STACK_QUERY = "(min-width: 1024px) and (min-height: 700px)";
function useStacked() {
  return useSyncExternalStore(
    (cb) => {
      const mq = window.matchMedia(STACK_QUERY);
      mq.addEventListener("change", cb);
      return () => mq.removeEventListener("change", cb);
    },
    () => window.matchMedia(STACK_QUERY).matches,
    () => false
  );
}

function ProjectCard({
  project,
  index,
  total,
  stackProgress,
}: {
  project: Project;
  index: number;
  total: number;
  stackProgress: MotionValue<number>;
}) {
  const reduce = useReducedMotion();
  const stacked = useStacked();
  const cardRef = useRef<HTMLDivElement>(null);

  // As this card rises into place, its screenshot settles from a slight zoom.
  const { scrollYProgress: enter } = useScroll({ target: cardRef, offset: ["start end", "start start"] });
  const imageScale = useTransform(enter, [0, 1], [1.12, 1]);

  // Once later cards slide over it, it recedes: smaller and darker.
  const start = index / total;
  const targetScale = 1 - (total - 1 - index) * 0.035;
  const scale = useTransform(stackProgress, [start, 1], [1, targetScale]);
  const shade = useTransform(stackProgress, [start, 1], [0, index === total - 1 ? 0 : 0.45]);

  let host = project.url;
  try {
    host = new URL(project.url).host.replace(/^www\./, "");
  } catch {}

  return (
    <div
      ref={cardRef}
      // Cards stack only on laptop-size screens tall enough to show a whole card;
      // on phones, tablets and short windows they are a plain list.
      className={`mb-6 [@media(min-width:1024px)_and_(min-height:700px)]:mb-0 ${index === total - 1 ? "[@media(min-width:1024px)_and_(min-height:700px)]:pb-4" : "[@media(min-width:1024px)_and_(min-height:700px)]:h-[64vh]"} [@media(min-width:1024px)_and_(min-height:700px)]:sticky [@media(min-width:1024px)_and_(min-height:700px)]:top-[var(--stack-top)]`}
      style={{ ["--stack-top" as string]: `calc(88px + ${index * 14}px)` }}
    >
      <motion.article
        style={reduce || !stacked ? undefined : { scale, transformOrigin: "50% 0%" }}
        className="relative overflow-hidden rounded-[28px] border border-border bg-card shadow-2xl"
      >
        <div className="grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          {/* Text */}
          <div className="order-2 lg:order-1 flex flex-col justify-between gap-8 p-6 sm:p-10">
            <div>
              <div className="flex items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                <span>
                  {pad(index + 1)} / {pad(total)}
                </span>
                <span className="rounded-full border border-border px-2.5 py-1 tracking-[0.15em]">{project.kind}</span>
              </div>
              {/* The viewport trigger sits on this unclipped wrapper: a heading clipped to
                  zero width never counts as "in view", so it would never reveal itself. */}
              <motion.div
                className="mt-6"
                initial={reduce ? false : "hidden"}
                whileInView="shown"
                viewport={{ once: true, amount: 0.5 }}
              >
                <motion.h3
                  className="font-sans text-3xl sm:text-4xl font-bold uppercase tracking-tight text-foreground"
                  variants={{
                    hidden: { clipPath: "inset(0% 100% 0% 0%)" },
                    shown: { clipPath: "inset(0% 0% 0% 0%)" },
                  }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                >
                  {project.name}
                </motion.h3>
              </motion.div>
              <p className="mt-2 text-sm text-muted-foreground">
                {project.type} · {project.location}
              </p>
              <p className="mt-5 max-w-md text-base leading-relaxed text-foreground/85">{project.description}</p>
            </div>
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex w-fit items-center gap-2 rounded-full bg-foreground px-5 py-3 font-mono text-[11px] font-bold uppercase tracking-wider text-background transition-opacity hover:opacity-90"
            >
              Visit live site
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              <span className="sr-only">(opens {project.name} in a new tab)</span>
            </a>
          </div>

          {/* Screenshot in a browser frame */}
          <div className="order-1 lg:order-2 p-3 sm:p-4 lg:pl-0">
            <div className="overflow-hidden rounded-2xl border border-border bg-background">
              <div className="flex items-center gap-2 border-b border-border px-4 py-2.5" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-foreground/15" />
                <span className="h-2.5 w-2.5 rounded-full bg-foreground/15" />
                <span className="h-2.5 w-2.5 rounded-full bg-foreground/15" />
                <span className="ml-3 truncate font-mono text-[11px] text-muted-foreground">{host}</span>
              </div>
              <div className="relative aspect-[16/9] overflow-hidden">
                <motion.div className="absolute inset-0" style={reduce ? undefined : { scale: imageScale }}>
                  <Image
                    src={project.image}
                    alt={`${project.name} website homepage`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 640px"
                    className="object-cover object-top"
                  />
                </motion.div>
              </div>
            </div>
          </div>
        </div>

        {/* Dims the card as the next one covers it */}
        {!reduce && stacked && (
          <motion.div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-black" style={{ opacity: shade }} />
        )}
      </motion.article>
    </div>
  );
}

export default function ProjectShowcase() {
  const listRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start start", "end end"] });

  return (
    <section id="work" className="scroll-mt-20 border-b border-border bg-background py-24 sm:py-32 text-foreground">
      <div className="mx-auto max-w-[1140px] px-6">
        <div className="mb-12 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground">Selected Work</span>
            <MaskedText
              as="h2"
              text={["RECENT PROJECTS."]}
              className="mt-3 font-sans font-bold uppercase leading-[1.02] tracking-[-0.03em] text-foreground"
              lineClassName="text-[clamp(2.2rem,5vw,3.75rem)] text-foreground"
              delay={0.1}
            />
          </div>
          <Link
            href="/work"
            className="group inline-flex items-center gap-2 py-2 text-sm font-semibold text-foreground underline-offset-4 hover:underline"
          >
            See all work
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>

        <div ref={listRef} className="relative">
          {projects.map((project, i) => (
            <ProjectCard key={project.name} project={project} index={i} total={projects.length} stackProgress={scrollYProgress} />
          ))}
        </div>
      </div>
    </section>
  );
}
