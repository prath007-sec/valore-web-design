"use client";

// Before / after demo. Two versions of a made-up dentist's homepage sit on top
// of each other in a browser frame. Pressing "Upgrade with Valore" sends a cloud
// of gold ASCII characters across the frame that dissolves the old site into the
// new one. There is no draggable slider.

import { useEffect, useRef, useState } from "react";
import { CalendarCheck, MapPin, Phone, RotateCcw, Sparkles, Star } from "lucide-react";
import MaskedText from "./ui/MaskedText";

const W = 1000; // design size of both mock sites; scaled to fit the frame
const H = 600;
const GLYPHS = "VALORE01+/#<>*=";

function OldSite() {
  return (
    <div style={{ width: W, height: H, fontFamily: '"Times New Roman", Times, serif' }} className="bg-[#f3f0e6] text-black">
      <div className="bg-[#1d3f8a] px-6 py-4 text-center text-white">
        <p className="text-[30px] font-bold">Brightside Family Dental</p>
        <p className="text-[14px] italic">Serving our community since 1998</p>
      </div>
      <div className="bg-[#c9d4ee] px-6 py-1.5 text-center text-[15px] text-[#0000cc]">
        <u>Home</u> | <u>About Us</u> | <u>Services</u> | <u>Patient Forms (PDF)</u> | <u>Directions</u> | <u>Contact</u>
      </div>
      <p className="bg-[#fff3a6] py-1 text-center text-[15px] font-bold text-[#cc0000]">*** NOW ACCEPTING NEW PATIENTS!!! CALL TODAY!!! ***</p>
      <div className="flex gap-5 px-8 py-5">
        <div className="w-[230px] shrink-0">
          <div className="flex h-[150px] items-center justify-center border-2 border-[#888] bg-[#d9d9d9] text-[13px] text-[#555]">photo_final2.jpg</div>
          <p className="mt-3 text-[14px] leading-snug">
            <b>Office Hours:</b>
            <br />Mon - Thu: 8 to 5
            <br />Fri: 8 to 12
            <br />Sat/Sun: CLOSED
          </p>
          <p className="mt-3 text-[13px]">You are visitor number <span className="bg-black px-1 font-mono text-[#00ff00]">004182</span></p>
        </div>
        <div className="text-[15px] leading-[1.45]">
          <p className="text-[24px] font-bold text-[#1d3f8a]">Welcome to Our Website!</p>
          <p className="mt-2">
            Thank you for visiting the website of Brightside Family Dental. We are a full service dental practice offering a wide
            range of dental services for the whole family including cleanings, fillings, crowns, bridges, whitening, extractions and
            much much more. Our friendly staff is dedicated to providing you with the best care in a comfortable environment.
          </p>
          <p className="mt-2">
            To make an appointment please call our office during business hours. If we do not answer please leave a message and
            someone will return your call as soon as possible. New patients please print and fill out the forms on the Patient Forms
            page and bring them with you to your first visit.
          </p>
          <p className="mt-3 text-[17px] font-bold">Phone: 555-0100 &nbsp;&nbsp; Fax: 555-0101</p>
          <p className="mt-2 text-[#0000cc]"><u>Click here for directions</u> &nbsp; <u>Click here to email us</u></p>
          <p className="mt-4 text-[12px] text-[#555]">Best viewed in Internet Explorer at 1024x768. Copyright 2011.</p>
        </div>
      </div>
    </div>
  );
}

// A simple tooth mark for the demo practice's logo and tiles.
function Tooth({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M7.2 2.5c-2.6 0-4.4 2-4.4 4.7 0 2 .8 3.400 1.300 5.300.5 2 .6 4.500 1.200 6.700.3 1.200.900 2.300 1.900 2.300 1.300 0 1.500-1.600 1.800-3.200.3-1.700.800-3.300 3-3.300s2.700 1.600 3 3.300c.3 1.600.5 3.200 1.800 3.200 1 0 1.600-1.100 1.900-2.300.6-2.200.7-4.700 1.200-6.700.5-1.900 1.300-3.300 1.300-5.300 0-2.700-1.800-4.700-4.400-4.700-1.900 0-3.100 1-4.800 1s-2.900-1-4.800-1z" />
    </svg>
  );
}

// The upgraded site has its own dental look (teal and mint, friendly and
// rounded), deliberately not Valore's black and gold.
function NewSite() {
  const teal = "#0f766e";
  return (
    <div style={{ width: W, height: H, fontFamily: "Inter, system-ui, sans-serif" }} className="relative overflow-hidden bg-[#f3fbf9] text-[#0b2b2a]">
      <div className="absolute -right-32 -top-40 h-[520px] w-[520px] rounded-full bg-[#99f6e4]/50 blur-3xl" />
      <div className="absolute -bottom-40 left-40 h-[380px] w-[380px] rounded-full bg-[#bae6fd]/50 blur-3xl" />

      {/* Top bar */}
      <div className="relative flex items-center justify-between px-10 py-5">
        <p className="flex items-center gap-2 text-[19px] font-extrabold tracking-tight">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl text-white" style={{ background: teal }}>
            <Tooth className="h-[18px] w-[18px]" />
          </span>
          Brightside <span className="font-medium text-[#3f6b68]">Family Dental</span>
        </p>
        <div className="flex items-center gap-6 text-[13px] font-medium text-[#3f6b68]">
          <span>Services</span><span>Meet the dentists</span><span>Insurance</span>
          <span className="flex items-center gap-1.5 text-[#0b2b2a]"><Phone className="h-3.5 w-3.5" /> 555-0100</span>
          <span className="rounded-full px-4 py-2 font-semibold text-white" style={{ background: teal }}>Book a visit</span>
        </div>
      </div>

      <div className="relative grid grid-cols-[1.1fr_1fr] gap-8 px-10 pt-4">
        {/* Left: headline */}
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-[12px] font-semibold shadow-sm" style={{ color: teal }}>
            <span className="h-2 w-2 rounded-full bg-[#10b981]" /> Open today until 5:00 · New patients welcome
          </span>
          <p className="mt-4 text-[48px] font-extrabold leading-[1] tracking-[-0.035em]">
            Gentle dentistry for the <span style={{ color: teal }}>whole family.</span>
          </p>
          <p className="mt-4 max-w-[430px] text-[15.5px] leading-relaxed text-[#3f6b68]">
            Dr. Maya and Dr. Sam have looked after local smiles since 1998. Book a cleaning, a checkup or a same-day emergency
            visit online in under a minute.
          </p>
          <div className="mt-5 flex items-center gap-3">
            <span className="flex items-center gap-2 rounded-full px-6 py-3.5 text-[14px] font-semibold text-white shadow-lg shadow-teal-900/20" style={{ background: teal }}>
              <CalendarCheck className="h-4 w-4" /> Book an appointment
            </span>
            <span className="flex items-center gap-2 rounded-full border border-[#0f766e]/20 bg-white px-5 py-3.5 text-[14px] font-semibold">
              <MapPin className="h-4 w-4" style={{ color: teal }} /> Get directions
            </span>
          </div>
          <div className="mt-5 flex items-center gap-4 whitespace-nowrap text-[12px] font-medium text-[#3f6b68]">
            <span className="flex shrink-0 items-center gap-1">
              {[0, 1, 2, 3, 4].map((i) => <Star key={i} className="h-3.5 w-3.5" style={{ color: teal, fill: teal }} />)}
              <span className="ml-1 text-[#0b2b2a]">4.9 rating</span>
            </span>
            <span>Most insurance accepted</span>
            <span>Kids love us</span>
          </div>
        </div>

        {/* Right: booking and services */}
        <div className="space-y-3">
          <div className="rounded-[26px] bg-white p-5 shadow-xl shadow-teal-900/10">
            <div className="flex items-center justify-between">
              <p className="text-[14px] font-bold">Next openings</p>
              <div className="flex -space-x-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-[#ccfbf1] text-[11px] font-bold" style={{ color: teal }}>DM</span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-[#e0f2fe] text-[11px] font-bold text-[#0369a1]">DS</span>
              </div>
            </div>
            <div className="mt-3 grid grid-cols-3 gap-2 text-center text-[13px] font-semibold">
              <span className="rounded-2xl py-2.5 text-white" style={{ background: teal }}>Today 3:30</span>
              <span className="rounded-2xl bg-[#f0fdfa] py-2.5">Tue 9:00</span>
              <span className="rounded-2xl bg-[#f0fdfa] py-2.5">Tue 1:15</span>
            </div>
            <p className="mt-3 text-[12px] text-[#3f6b68]">Pick a time and we&apos;ll text you a reminder. No phone call needed.</p>
          </div>
          <div className="grid grid-cols-2 gap-3 text-[13px] font-semibold">
            {[
              ["Cleanings & checkups", "#ccfbf1"],
              ["Teeth whitening", "#e0f2fe"],
              ["Kids' dentistry", "#fef3c7"],
              ["Same-day emergencies", "#ffe4e6"],
            ].map(([label, tint]) => (
              <div key={label} className="flex items-center gap-2.5 rounded-2xl bg-white px-3.5 py-3 shadow-sm">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl" style={{ background: tint, color: teal }}>
                  <Tooth className="h-4 w-4" />
                </span>
                {label}
              </div>
            ))}
          </div>
          <div className="rounded-2xl bg-[#0b2b2a] px-4 py-3.5 text-[13px] leading-snug text-[#ccfbf1]">
            &ldquo;My six-year-old asked when we can go back. Booked the whole family from my phone.&rdquo;
          </div>
        </div>
      </div>
    </div>
  );
}

export default function UpgradeDemo() {
  const frameRef = useRef<HTMLDivElement>(null);
  const fxRef = useRef<HTMLCanvasElement>(null);
  const newRef = useRef<HTMLDivElement>(null);
  const animRef = useRef(0);
  const [scale, setScale] = useState(1);
  const [upgraded, setUpgraded] = useState(false);
  const [sweeping, setSweeping] = useState(false);

  // Fit the 1000x600 mock sites to the frame width.
  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;
    const ro = new ResizeObserver(() => setScale(frame.clientWidth / W));
    ro.observe(frame);
    return () => ro.disconnect();
  }, []);

  useEffect(() => () => cancelAnimationFrame(animRef.current), []);

  // Show `shown` (0..1) of the new site from the left.
  const reveal = (shown: number) => {
    if (newRef.current) newRef.current.style.clipPath = `inset(0 ${(100 - shown * 100).toFixed(2)}% 0 0)`;
  };

  // The morph: a wide, ragged cloud of gold characters sweeps across the frame.
  // Behind it the other site is already in place, so the page seems to dissolve
  // into characters and re-form.
  const morph = (toNew: boolean) => {
    const canvas = fxRef.current;
    const frame = frameRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !frame || !ctx) return;
    cancelAnimationFrame(animRef.current);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      reveal(toNew ? 1 : 0);
      return setUpgraded(toNew);
    }
    const w = frame.clientWidth, h = frame.clientHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const cell = w < 500 ? 11 : 16;
    const half = w * 0.2; // half-width of the cloud
    const cols = Math.ceil(w / cell), rows = Math.ceil(h / cell);
    const hash = (a: number, b: number, c: number) => {
      const v = Math.sin(a * 12.9898 + b * 78.233 + c * 37.719) * 43758.5453;
      return v - Math.floor(v);
    };
    const start = performance.now(), dur = 2400;
    setSweeping(true);

    const tick = (now: number) => {
      const k = Math.min(1, (now - start) / dur);
      const eased = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
      const travel = toNew ? eased : 1 - eased;
      const front = -half + travel * (w + half * 2); // centre of the cloud
      reveal(Math.min(1, Math.max(0, front / w)));

      ctx.clearRect(0, 0, w, h);
      ctx.font = `700 ${cell - 3}px ui-monospace, SFMono-Regular, Menlo, monospace`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      const step = Math.floor(now / 90);
      for (let r = 0; r < rows; r++) {
        // each row's edge wobbles, so the cloud has no straight side
        const wobble = Math.sin(r * 0.45 + now / 260) * half * 0.22 + (hash(r, 7, 1) - 0.5) * half * 0.3;
        for (let c = 0; c < cols; c++) {
          const x = c * cell + cell / 2;
          const d = Math.abs(x - front - wobble) / half;
          if (d >= 1) continue;
          const density = Math.pow(1 - d, 0.8);
          if (hash(c, r, step) > density * 1.15) continue;
          ctx.fillStyle = "#0a0a0a";
          ctx.fillRect(c * cell, r * cell, cell, cell);
          ctx.fillStyle = hash(c, r, step + 9) > 0.86 ? "#FFF3C4" : `rgba(212,175,55,${(0.55 + density * 0.45).toFixed(2)})`;
          ctx.fillText(GLYPHS[Math.floor(hash(r, c, step + 3) * GLYPHS.length)], x, r * cell + cell / 2);
        }
      }

      if (k < 1) animRef.current = requestAnimationFrame(tick);
      else {
        ctx.clearRect(0, 0, w, h);
        reveal(toNew ? 1 : 0);
        setUpgraded(toNew);
        setSweeping(false);
      }
    };
    animRef.current = requestAnimationFrame(tick);
  };

  return (
    <section id="upgrade" className="scroll-mt-20 border-b border-border bg-background py-24 sm:py-32 text-foreground">
      <div className="mx-auto max-w-[1140px] px-6">
        <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground">Before &amp; after</span>
            <MaskedText
              as="h2"
              text={["SAME BUSINESS.", "BETTER WEBSITE."]}
              className="mt-3 font-sans font-bold uppercase leading-[1.02] tracking-[-0.03em] text-foreground"
              lineClassName="text-[clamp(2.2rem,5vw,3.75rem)] text-foreground"
              delay={0.1}
              stagger={0.1}
            />
            <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">
              Press the button to see what an upgrade does for a local business.
            </p>
          </div>
          <button
            type="button"
            onClick={() => morph(!upgraded)}
            disabled={sweeping}
            className="group inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#D4AF37] px-7 py-4 font-mono text-xs font-bold uppercase tracking-[0.12em] text-black transition-opacity hover:opacity-90 disabled:opacity-70 sm:w-fit"
          >
            {upgraded ? <RotateCcw className="h-4 w-4" /> : <Sparkles className="h-4 w-4" />}
            {upgraded ? "Show the old site" : "Upgrade with Valore"}
          </button>
        </div>

        {/* Browser frame */}
        <div className="overflow-hidden rounded-[28px] border border-border bg-card shadow-2xl">
          <div className="flex items-center gap-2 border-b border-border px-5 py-3" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-foreground/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-foreground/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-foreground/15" />
            <span className="ml-3 truncate font-mono text-[11px] text-muted-foreground">brightsidefamilydental.example</span>
            <span className="ml-auto font-mono text-[10px] uppercase tracking-wider text-muted-foreground">{upgraded ? "After" : "Before"}</span>
          </div>
          <div ref={frameRef} className="relative select-none overflow-hidden" style={{ height: H * scale }}>
            <div aria-hidden={upgraded} className="absolute left-0 top-0 origin-top-left" style={{ transform: `scale(${scale})` }}>
              <OldSite />
            </div>
            <div
              ref={newRef}
              aria-hidden={!upgraded}
              className="absolute left-0 top-0 origin-top-left"
              style={{ transform: `scale(${scale})`, clipPath: "inset(0 100% 0 0)" }}
            >
              <NewSite />
            </div>
            <canvas ref={fxRef} aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full" />
          </div>
        </div>
        <p className="mt-4 text-center text-xs text-muted-foreground">Example only. Brightside Family Dental is a made-up business.</p>
      </div>
    </section>
  );
}
