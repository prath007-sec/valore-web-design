"use client";

// "VALORE." drawn as a grid of gold pixels on a canvas. V, A, L and O sit on the
// baseline; R tilts up, E lifts higher and the dot floats, and a few pixels drift
// away from them like they're losing gravity. Animates only while on screen;
// with reduced motion it draws one still frame.

import { useEffect, useRef } from "react";

type Dot = { x: number; y: number; letter: number };
type Loose = { letter: number; x: number; y: number; vy: number; vx: number; life: number; max: number };

const WORD = ["V", "A", "L", "O", "R", "E", "."];
// Per-letter lift (fraction of font size), tilt (radians) and float amplitude.
const LIFT = [0, 0, 0, 0, 0.06, 0.16, 0.3];
const TILT = [0, 0, 0, 0, -0.07, 0.09, 0];
const FLOAT = [0, 0, 0, 0, 0.012, 0.02, 0.03];
const FLOATS = new Set([4, 5, 6]);
// Extra gap before each letter (fraction of font size) so tilted letters don't collide.
const GAP = [0, 0, 0, 0, 0.05, 0.08, 0.05];

export default function PixelWordmark({ className = "" }: { className?: string }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let dots: Dot[] = [];
    let centers: { x: number; y: number }[] = [];
    let loose: Loose[] = [];
    let step = 6;
    let fontSize = 100;
    let width = 0;
    let height = 0;
    let raf = 0;
    let visible = false;
    let color = "#D4AF37";

    const readColor = () => {
      color = document.documentElement.getAttribute("data-theme") === "light" ? "#B8901F" : "#D4AF37";
    };

    // Rasterise each letter offscreen and keep the grid points that land on ink.
    const layout = () => {
      width = wrap.clientWidth;
      const family = getComputedStyle(document.body).fontFamily || "sans-serif";
      // Size the word to fill ~94% of the box (measured at 100px, scaled up).
      const probe = document.createElement("canvas").getContext("2d");
      let em = 4;
      if (probe) {
        probe.font = `900 100px ${family}`;
        em = WORD.reduce((sum, ch, i) => sum + probe.measureText(ch).width / 100 + GAP[i], 0) - 0.05 * (WORD.length - 1);
      }
      fontSize = Math.min((width * 0.94) / em, 300);
      const top = fontSize * 0.42; // headroom for the lifted letters
      height = Math.ceil(top + fontSize * 0.78);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      step = Math.max(3, Math.round(fontSize / 34));
      const off = document.createElement("canvas");
      off.width = Math.ceil(width);
      off.height = height;
      const o = off.getContext("2d", { willReadFrequently: true });
      if (!o) return;
      o.font = `900 ${fontSize}px ${family}`;
      o.textBaseline = "alphabetic";
      const baseline = top + fontSize * 0.74;
      const spacing = -0.05 * fontSize;

      dots = [];
      centers = [];
      let x = 0;
      WORD.forEach((ch, i) => {
        x += GAP[i] * fontSize;
        const w = o.measureText(ch).width;
        o.clearRect(0, 0, off.width, off.height);
        o.fillStyle = "#000";
        o.fillText(ch, x, baseline);
        const data = o.getImageData(0, 0, off.width, off.height).data;
        let sx = 0, sy = 0, n = 0;
        for (let y = 0; y < height; y += step) {
          for (let px = Math.floor(x); px < Math.min(off.width, x + w + step); px += step) {
            if (data[(y * off.width + px) * 4 + 3] > 128) {
              dots.push({ x: px, y, letter: i });
              sx += px; sy += y; n++;
            }
          }
        }
        centers.push(n ? { x: sx / n, y: sy / n } : { x: x + w / 2, y: baseline - fontSize / 3 });
        x += w + spacing;
      });
      // Centre the word if the font comes out narrower than the box.
      const shift = Math.max(0, (width - (x - spacing)) / 2);
      if (shift) {
        dots.forEach((d) => (d.x += shift));
        centers.forEach((c) => (c.x += shift));
      }
      loose = [];
    };

    const spawn = (): Loose | null => {
      const pool = dots.filter((d) => FLOATS.has(d.letter));
      if (!pool.length) return null;
      const d = pool[Math.floor(Math.random() * pool.length)];
      return {
        letter: d.letter, x: d.x, y: d.y,
        vx: (Math.random() - 0.5) * 0.15, vy: -(0.15 + Math.random() * 0.35),
        life: 0, max: 140 + Math.random() * 160,
      };
    };

    const draw = (t: number) => {
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = color;
      const size = step * 0.72;
      const offsets = WORD.map((_, i) => {
        const bob = reduce ? 0 : Math.sin(t / 1400 + i * 1.3) * FLOAT[i] * fontSize;
        return { dy: -LIFT[i] * fontSize + bob, rot: TILT[i] + (reduce ? 0 : Math.sin(t / 1800 + i) * TILT[i] * 0.15) };
      });

      ctx.globalAlpha = 1;
      for (const d of dots) {
        const off = offsets[d.letter];
        if (!off.rot && !off.dy) {
          ctx.fillRect(d.x, d.y, size, size);
          continue;
        }
        const c = centers[d.letter];
        const cos = Math.cos(off.rot), sin = Math.sin(off.rot);
        const rx = d.x - c.x, ry = d.y - c.y;
        ctx.fillRect(c.x + rx * cos - ry * sin, c.y + rx * sin + ry * cos + off.dy, size, size);
      }

      // Loose pixels drifting up and away from R, E and the dot
      if (!reduce) {
        while (loose.length < 26) {
          const s = spawn();
          if (!s) break;
          loose.push(s);
        }
        for (const p of loose) {
          p.life++;
          p.x += p.vx;
          p.y += p.vy;
          const k = p.life / p.max;
          ctx.globalAlpha = Math.max(0, k < 0.15 ? k / 0.15 : 1 - k) * 0.9;
          const off = offsets[p.letter];
          ctx.fillRect(p.x, p.y + off.dy, size * 0.8, size * 0.8);
        }
        loose = loose.filter((p) => p.life < p.max);
        ctx.globalAlpha = 1;
      }
    };

    const loop = (t: number) => {
      draw(t);
      if (visible && !reduce) raf = requestAnimationFrame(loop);
    };
    const start = () => {
      cancelAnimationFrame(raf);
      if (reduce) draw(0);
      else raf = requestAnimationFrame(loop);
    };

    readColor();
    let cancelled = false;
    (document.fonts?.ready ?? Promise.resolve()).then(() => {
      if (cancelled) return;
      layout();
      draw(0);
    });

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
      else cancelAnimationFrame(raf);
    });
    io.observe(wrap);

    let resizeTimer = 0;
    const ro = new ResizeObserver(() => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        layout();
        draw(performance.now());
      }, 100);
    });
    ro.observe(wrap);

    const mo = new MutationObserver(() => {
      readColor();
      if (reduce || !visible) draw(0);
    });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      mo.disconnect();
      window.clearTimeout(resizeTimer);
    };
  }, []);

  return (
    <div ref={wrapRef} className={className} aria-hidden="true">
      <canvas ref={canvasRef} className="block w-full" />
    </div>
  );
}
