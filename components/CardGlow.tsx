"use client";

// Tracks the cursor and tells the card under it where the pointer is, so the
// CSS in globals.css can paint a soft gold light there. One listener for the
// whole site; does nothing on touch screens.

import { useEffect } from "react";

const CARDS = ".bg-card.rounded-3xl, .bg-card.rounded-\\[28px\\], .bg-card.rounded-2xl";

export default function CardGlow() {
  useEffect(() => {
    if (!window.matchMedia("(hover: hover)").matches) return;
    let current: HTMLElement | null = null;
    const clear = () => {
      current?.style.removeProperty("--mx");
      current?.style.removeProperty("--my");
      current = null;
    };
    const onMove = (e: PointerEvent) => {
      const card = (e.target as Element | null)?.closest?.<HTMLElement>(CARDS) ?? null;
      if (card !== current) clear();
      if (!card) return;
      current = card;
      const box = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - box.left}px`);
      card.style.setProperty("--my", `${e.clientY - box.top}px`);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", clear);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", clear);
      clear();
    };
  }, []);
  return null;
}
