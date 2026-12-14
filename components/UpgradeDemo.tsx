"use client";

// Before / after demo. Two versions of a made-up dentist's homepage sit on top
// of each other in a browser frame; a band of gold ASCII characters marks the
// split. Drag it, use the arrow keys, or press "Upgrade with Valore" to sweep
// the band across and turn the old site into the new one.

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, CalendarCheck, MapPin, Phone, RotateCcw, Sparkles, Star } from "lucide-react";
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

function NewSite() {
  return (
    <div style={{ width: W, height: H, fontFamily: "Inter, system-ui, sans-serif" }} className="relative overflow-hidden bg-[#f7f5f0] text-[#14130f]">
      <div className="absolute -right-24 -top-24 h-[420px] w-[420px] rounded-full bg-[#d4af37]/25 blur-3xl" />
      <div className="relative flex items-center justify-between px-10 py-6">
        <p className="text-[19px] font-extrabold tracking-tight">brightside<span className="text-[#b8901f]">.</span></p>
        <div className="flex items-center gap-7 text-[13px] font-medium text-[#55524a]">
          <span>Services</span><span>Our dentists</span><span>New patients</span>
          <span className="flex items-center gap-1.5 text-[#14130f]"><Phone className="h-3.5 w-3.5" /> 555-0100</span>
          <span className="rounded-full bg-[#14130f] px-4 py-2 text-white">Book online</span>
        </div>
      </div>
      <div className="relative grid grid-cols-[1.15fr_1fr] gap-8 px-10 pt-6">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-white px-3 py-1 text-[12px] font-medium">
            <Star className="h-3.5 w-3.5 fill-[#d4af37] text-[#d4af37]" /> Rated 4.9 by local families
          </span>
          <p className="mt-5 text-[56px] font-extrabold leading-[0.98] tracking-[-0.04em]">A brighter smile, booked in a minute.</p>
          <p className="mt-4 max-w-[420px] text-[16px] leading-relaxed text-[#55524a]">
            Gentle family dentistry with same-week appointments. Pick a time online, no phone call needed.
          </p>
          <div className="mt-6 flex items-center gap-3">
            <span className="flex items-center gap-2 rounded-full bg-[#14130f] px-6 py-3.5 text-[14px] font-semibold text-white">
              Book an appointment <ArrowUpRight className="h-4 w-4" />
            </span>
            <span className="flex items-center gap-2 rounded-full border border-black/15 bg-white px-5 py-3.5 text-[14px] font-semibold">
              <MapPin className="h-4 w-4" /> Directions
            </span>
          </div>
        </div>
        <div className="space-y-3">
          <div className="rounded-3xl border border-black/10 bg-white p-5 shadow-xl shadow-black/5">
            <p className="flex items-center gap-2 text-[13px] font-semibold"><CalendarCheck className="h-4 w-4 text-[#b8901f]" /> Next openings</p>
            <div className="mt-3 grid grid-cols-3 gap-2 text-center text-[13px] font-medium">
              <span className="rounded-xl bg-[#14130f] py-2.5 text-white">Today 3:30</span>
              <span className="rounded-xl border border-black/10 py-2.5">Tue 9:00</span>
              <span className="rounded-xl border border-black/10 py-2.5">Tue 1:15</span>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3 text-[13px]">
            {["Cleanings & checkups", "Whitening", "Kids' dentistry", "Emergency visits"].map((s) => (
              <div key={s} className="rounded-2xl border border-black/10 bg-white/70 px-4 py-3.5 font-medium">{s}</div>
            ))}
          </div>
          <div className="rounded-2xl border border-black/10 bg-white/70 px-4 py-3.5 text-[13px] text-[#55524a]">
            &ldquo;Booked on my phone in the car park. In and out in 40 minutes.&rdquo;
          </div>
        </div>
      </div>
    </div>
  );
}

export default function UpgradeDemo() {
  const frameRef = useRef<HTMLDivElement>(null);
  const bandRef = useRef<HTMLCanvasElement>(null);
  const posRef = useRef(12);
  const [pos, setPosState] = useState(12); // percent of the frame showing the new site
  const [scale, setScale] = useState(1);
  const [sweeping, setSweeping] = useState(false);
  const animRef = useRef(0);

  const setPos = (v: number) => {
    posRef.current = Math.min(100, Math.max(0, v));
    setPosState(posRef.current);
  };

  // Fit the 1000x600 mock sites to the frame width.
  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;
    const ro = new ResizeObserver(() => setScale(frame.clientWidth / W));
    ro.observe(frame);
    return () => ro.disconnect();
  }, []);

  // The ASCII band: a few columns of flickering gold characters at the split.
  useEffect(() => {
    const canvas = bandRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0, visible = false, last = 0;
    const draw = (now: number) => {
      const w = canvas.clientWidth, h = canvas.clientHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      if (canvas.width !== Math.round(w * dpr)) {
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      ctx.font = "700 12px ui-monospace, SFMono-Regular, Menlo, monospace";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      const cell = 13, cols = Math.floor(w / cell);
      for (let c = 0; c < cols; c++) {
        const edge = 1 - Math.abs((c + 0.5) / cols - 0.5) * 2; // brightest in the middle
        for (let y = cell / 2; y < h; y += cell) {
          const flicker = 0.35 + 0.65 * Math.abs(Math.sin(now / 300 + y * 0.07 + c * 1.7));
          ctx.fillStyle = `rgba(212,175,55,${(edge * flicker).toFixed(2)})`;
          const g = Math.floor((Math.sin(y * 12.9898 + c * 78.233 + Math.floor(now / 140)) * 43758.5453) % 1 * GLYPHS.length);
          ctx.fillText(GLYPHS[Math.abs(g) % GLYPHS.length], c * cell + cell / 2, y);
        }
      }
    };
    const loop = (now: number) => {
      if (now - last > 60) { draw(now); last = now; }
      if (visible && !reduce) raf = requestAnimationFrame(loop);
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (!visible) return;
      if (reduce) draw(0);
      else raf = requestAnimationFrame(loop);
    });
    io.observe(canvas);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, []);

  useEffect(() => () => cancelAnimationFrame(animRef.current), []);

  const sweepTo = (target: number) => {
    cancelAnimationFrame(animRef.current);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return setPos(target);
    const from = posRef.current, start = performance.now(), dur = 1900;
    setSweeping(true);
    const tick = (now: number) => {
      const k = Math.min(1, (now - start) / dur);
      const eased = k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
      setPos(from + (target - from) * eased);
      if (k < 1) animRef.current = requestAnimationFrame(tick);
      else setSweeping(false);
    };
    animRef.current = requestAnimationFrame(tick);
  };

  const drag = (e: React.PointerEvent) => {
    if (e.buttons !== 1 && e.type !== "pointerdown") return;
    const box = frameRef.current?.getBoundingClientRect();
    if (!box) return;
    cancelAnimationFrame(animRef.current);
    setSweeping(false);
    setPos(((e.clientX - box.left) / box.width) * 100);
  };

  const upgraded = pos > 50;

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
              Drag the gold line, or press the button, to see what an upgrade does for a local business.
            </p>
          </div>
          <button
            type="button"
            onClick={() => sweepTo(upgraded ? 4 : 96)}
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
          <div
            ref={frameRef}
            onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); drag(e); }}
            onPointerMove={drag}
            className="relative cursor-ew-resize touch-pan-y select-none overflow-hidden"
            style={{ height: H * scale }}
          >
            <div aria-hidden="true" className="absolute left-0 top-0 origin-top-left" style={{ transform: `scale(${scale})` }}>
              <OldSite />
            </div>
            <div
              aria-hidden="true"
              className="absolute left-0 top-0 origin-top-left"
              style={{ transform: `scale(${scale})`, clipPath: `inset(0 ${100 - pos}% 0 0)` }}
            >
              <NewSite />
            </div>
            {/* ASCII band at the split */}
            <canvas
              ref={bandRef}
              aria-hidden="true"
              className="pointer-events-none absolute top-0 h-full w-[28px] sm:w-[52px] -translate-x-1/2 [filter:drop-shadow(0_0_10px_rgba(212,175,55,0.6))]"
              style={{ left: `${pos}%`, background: "linear-gradient(90deg, transparent, rgba(0,0,0,0.78) 30%, rgba(0,0,0,0.78) 70%, transparent)" }}
            />
            <input
              type="range"
              min={0}
              max={100}
              value={Math.round(pos)}
              onChange={(e) => setPos(Number(e.target.value))}
              aria-label="Show more of the upgraded website"
              className="absolute inset-x-0 bottom-0 h-6 w-full cursor-ew-resize opacity-0 focus-visible:opacity-100"
            />
          </div>
        </div>
        <p className="mt-4 text-center text-xs text-muted-foreground">Example only. Brightside Family Dental is a made-up business.</p>
      </div>
    </section>
  );
}
