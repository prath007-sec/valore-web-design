"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import RollingText from "./ui/RollingText";

// Footer "E": option A's big call to action over option D's oversized wordmark
// (design canvas: Valore footer options).
const navItems = [
  { label: "Work", href: "/work" },
  { label: "Services", href: "/#services" },
  { label: "Pricing", href: "/pricing" },
  { label: "Process", href: "/process" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="overflow-hidden border-t border-border bg-background text-foreground transition-colors duration-300">
      <div className="mx-auto max-w-[1140px] px-6 pt-20 sm:pt-24">
        {/* Call to action */}
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex flex-col gap-5">
            <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
              Have a project in mind?
            </span>
            <p className="font-sans text-[clamp(2.75rem,7vw,5.25rem)] font-extrabold uppercase leading-[0.95] tracking-[-0.04em]">
              Let&apos;s build
              <br />
              what&apos;s next.
            </p>
            <a
              href="mailto:contact@valorewebdesign.com"
              className="w-fit border-b border-[#D4AF37] pb-1 text-lg font-medium text-foreground transition-opacity hover:opacity-80 sm:text-[22px]"
            >
              contact@valorewebdesign.com
            </a>
          </div>
          <Link
            href="/#book-discovery"
            className="group inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-foreground px-7 py-4 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-background transition-opacity hover:opacity-90 sm:w-fit"
          >
            <RollingText duplicateClassName="text-background">Book a Free Call</RollingText>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </div>

        {/* Links */}
        <div className="mt-16 border-t border-border pt-6 sm:mt-20">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <p className="text-sm text-muted-foreground">Web design &amp; AI for local businesses · Springfield, MO</p>
            <nav aria-label="Footer">
              <ul className="grid grid-cols-2 gap-x-6 sm:flex sm:flex-wrap sm:gap-x-8">
                {navItems.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="flex min-h-11 items-center text-[15px] text-muted-foreground transition-colors hover:text-foreground sm:min-h-0 sm:py-1 sm:text-sm"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div className="mt-6 flex items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.08em] text-muted-foreground">
            <span>
              &copy; {year} Studio Valore<span className="hidden sm:inline"> · Built by Pratham Verma</span>
            </span>
            <div className="flex gap-5 sm:gap-6">
              <Link href="/privacy" className="inline-flex min-h-8 items-center hover:text-foreground">
                Privacy
              </Link>
              <Link href="/terms" className="inline-flex min-h-8 items-center hover:text-foreground">
                Terms
              </Link>
            </div>
          </div>
        </div>

        {/* Oversized wordmark, cropped by the page bottom */}
        <div
          aria-hidden="true"
          className="-mb-[0.07em] mt-6 select-none whitespace-nowrap font-sans text-[clamp(4rem,20vw,18.5rem)] font-black leading-[0.78] tracking-[-0.06em] text-foreground/[0.07] sm:-ml-[0.04em]"
        >
          VALORE<span className="text-[#D4AF37]">.</span>
        </div>
      </div>
    </footer>
  );
}
