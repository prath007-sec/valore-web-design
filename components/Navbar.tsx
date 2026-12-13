"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Sun, Moon } from "lucide-react";
import { useTheme } from "@/components/ThemeContext";
import ValoreLogo from "@/components/ui/ValoreLogo";
import RollingText from "@/components/ui/RollingText";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { label: "Selected Work", href: "/work" },
  { label: "Capabilities", href: "/#services" },
  { label: "Studio", href: "/#about-me" },
  { label: "Process", href: "/process" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change (including browser back/forward)
  const [menuPathname, setMenuPathname] = useState(pathname);
  if (menuPathname !== pathname) {
    setMenuPathname(pathname);
    setIsMobileMenuOpen(false);
  }

  // Prevent background scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [isMobileMenuOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "backdrop-blur-2xl bg-background/85 border-b border-border shadow-sm py-3"
            : "backdrop-blur-xl bg-background/60 border-b border-border/40 py-4"
        }`}
      >
        <nav className="mx-auto flex max-w-[1200px] items-center justify-between px-6">
          {/* Brand Logo */}
          <Link
            href="/"
            className="group flex items-center transition-opacity duration-300 hover:opacity-80"
          >
            <ValoreLogo size="sm" taglineClassName="hidden md:block lg:hidden xl:block" />
          </Link>

          {/* Desktop Navigation Links with Kinetic Rolling Hover */}
          <div className="flex items-center gap-3 sm:gap-8">
            <ul className="hidden lg:flex items-center gap-7">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className={`group relative block py-1 font-mono text-[11px] tracking-[0.2em] uppercase transition-colors duration-300 ${
                        isActive
                          ? "text-foreground font-semibold"
                          : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      <RollingText duplicateClassName="text-foreground">
                        {link.label}
                      </RollingText>
                    </Link>
                  </li>
                );
              })}
            </ul>

            {/* Theme Toggle Button */}
            <button
              onClick={toggleTheme}
              className="flex items-center justify-center min-h-11 min-w-11 lg:min-h-0 lg:min-w-0 p-2 rounded-full transition-colors text-muted-foreground hover:text-foreground hover:bg-muted"
              aria-label="Toggle theme"
            >
              {theme === "dark" ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </button>

            {/* Apple-style Initiate Project CTA */}
            <Link
              href="/#book-discovery"
              className="group hidden sm:inline-flex items-center rounded-full bg-foreground text-background px-5 py-2 text-[11px] font-mono tracking-[0.18em] uppercase transition-all duration-300 hover:opacity-90 shadow-md active:scale-[0.96]"
            >
              <RollingText duplicateClassName="text-background">
                Initiate Project
              </RollingText>
            </Link>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="flex lg:hidden items-center justify-center min-h-11 min-w-11 p-2 text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Toggle menu"
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-menu"
            >
              {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-40 bg-background/95 backdrop-blur-3xl pt-28 px-8 pb-10 overflow-y-auto lg:hidden flex flex-col justify-between"
          >
            <div className="flex flex-col gap-6 max-w-md mx-auto w-full">
              <span className="font-mono text-[10px] tracking-[0.25em] text-muted-foreground uppercase">
                Navigation Index
              </span>
              <ul className="flex flex-col gap-5 border-b border-border pb-8">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="block text-2xl font-bold tracking-tight uppercase text-foreground hover:opacity-75 transition-opacity"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>

              <div className="space-y-3 pt-2">
                <Link
                  href="/#book-discovery"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="w-full inline-flex items-center justify-center rounded-full bg-foreground text-background font-mono text-xs tracking-wider uppercase py-4 px-6 active:scale-[0.96] shadow-xl"
                >
                  Initiate Project Spec
                </Link>

                <Link
                  href="/contact"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="w-full inline-flex items-center justify-center rounded-full border border-border bg-card text-foreground font-mono text-xs tracking-wider uppercase py-3.5 px-6"
                >
                  Direct Inquiry
                </Link>
              </div>
            </div>

            <div className="max-w-md mx-auto w-full pt-8 border-t border-border flex items-center justify-between text-muted-foreground font-mono text-[10px] uppercase tracking-widest">
              <span>Studio Valore &bull; Est. 2025</span>
              <span>Custom Architecture</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
