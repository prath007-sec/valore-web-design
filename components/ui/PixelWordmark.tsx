"use client";

// "VALORE" as a field of small glowing gold pixels on a full-width canvas.
// V, A, L and O are solid. R floats tilted above the baseline. E floats higher
// and is only half built: its missing pixels hang frozen in the air to the
// right, as if caught on their way in. Every pixel shimmers on its own and a
// band of light sweeps across. Animates only on screen; reduced motion gets a
// still frame.

import { useEffect, useRef } from "react";

export type WordmarkVariant = "dots" | "ascii" | "mix" | "cubes";

type Dot = {
  x: number; y: number; letter: number;
  ox: number; oy: number; // frozen offset (0 for built pixels)
  phase: number; speed: number; ch: number;
};

const WORD = "VALORE";
const LEVELS = 10;
const LIFT = [0, 0, 0, 0, 0.07, 0.2]; // fraction of font size
const TILT = [0, 0, 0, 0, -0.06, 0.08]; // radians
const BOB = [0, 0, 0, 0, 0.012, 0.02];
const GAP = [0, 0, 0, 0, 0.05, 0.07]; // extra space before the letter
const SPACING = -0.04;
const GLYPHS = "VALORE01+/#<>*=";
const CONTENT_MAX = 1140;
const GUTTER = 24;

const PALETTE = {
  dark: ["#6e5310", "#D4AF37", "#FFF6D0"],
  // On a light page the scale runs the other way: resting characters are a soft
  // gold and "lit" ones turn dark, like ink, so the word stays readable.
  light: ["#c2a04a", "#8A6A12", "#1f1703"],
} as const;

function hex(c: string) {
  return [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
}
function ramp(stops: readonly string[]) {
  const [a, b, c] = stops.map(hex);
  return Array.from({ length: LEVELS }, (_, i) => {
    const t = i / (LEVELS - 1);
    const [from, to, k] = t < 0.55 ? [a, b, t / 0.55] : [b, c, (t - 0.55) / 0.45];
    return `rgb(${from.map((v, j) => Math.round(v + (to[j] - v) * k)).join(",")})`;
  });
}

export default function PixelWordmark({
  className = "",
  variant = "ascii",
}: {
  className?: string;
  variant?: WordmarkVariant;
}) {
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
    let colors = ramp(PALETTE.dark);
    let lightTheme = false;
    let step = 6;
    let fontSize = 100;
    let width = 0;
    let height = 0;
    let wordLeft = 0;
    let wordWidth = 0;
    let raf = 0;
    let visible = false;
    let ready = false;
    let last = 0;
    // pointer position in canvas coordinates; far away when the cursor is elsewhere
    const pointer = { x: -9999, y: -9999 };

    const isAscii = (letter: number) => variant === "ascii" || (variant === "mix" && letter >= 4);

    const readTheme = () => {
      lightTheme = document.documentElement.getAttribute("data-theme") === "light";
      colors = ramp(lightTheme ? PALETTE.light : PALETTE.dark);
    };

    const layout = () => {
      width = wrap.clientWidth;
      const family = getComputedStyle(document.body).fontFamily || "sans-serif";
      const probe = document.createElement("canvas").getContext("2d");
      let em = 4;
      if (probe) {
        probe.font = `900 100px ${family}`;
        em = [...WORD].reduce((sum, ch, i) => sum + probe.measureText(ch).width / 100 + GAP[i], 0) + SPACING * (WORD.length - 1);
      }
      // Line the word up with the page content; leave room on the right for the frozen pixels.
      wordWidth = Math.min(width * 0.84, 1500);
      wordLeft = Math.max(16, (width - wordWidth) * 0.35);
      fontSize = wordWidth / em;
      const head = fontSize * 0.4; // headroom for the floating letters
      const pad = Math.ceil(fontSize * 0.06);
      height = Math.ceil(head + fontSize * 0.74 + pad);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      step = Math.max(3, Math.round(fontSize / (variant === "dots" ? 46 : variant === "cubes" ? 34 : 30)));
      const off = document.createElement("canvas");
      off.width = Math.ceil(width);
      off.height = height;
      const o = off.getContext("2d", { willReadFrequently: true });
      if (!o) return;
      o.font = `900 ${fontSize}px ${family}`;
      o.textBaseline = "alphabetic";
      const baseline = head + fontSize * 0.73;
      const room = Math.max(40, width - (wordLeft + wordWidth) - 8);

      dots = [];
      centers = [];
      let x = wordLeft;
      [...WORD].forEach((ch, i) => {
        x += GAP[i] * fontSize;
        const w = o.measureText(ch).width;
        o.clearRect(0, 0, off.width, off.height);
        o.fillText(ch, x, baseline);
        const data = o.getImageData(0, 0, off.width, off.height).data;
        let sx = 0, sy = 0, n = 0;
        for (let y = Math.floor(step / 2); y < height; y += step) {
          for (let px = Math.floor(x); px < Math.min(off.width, x + w + step); px += step) {
            if (data[(y * off.width + px) * 4 + 3] <= 128) continue;
            let ox = 0, oy = 0;
            if (i === 5) {
              // E: the left part is built; the rest hangs in the air to the right.
              const frac = (px - x) / w;
              // The top of the E is mostly built and it thins out toward the bottom arm,
              // so it still reads as an E while looking unfinished.
              const down = Math.min(1, Math.max(0, (y - (baseline - fontSize * 0.73)) / (fontSize * 0.73)));
              if (frac > 0.8 - down * 0.32 + Math.random() * 0.16) {
                const far = Math.pow(Math.random(), 1.6);
                ox = fontSize * 0.05 + far * room * 0.9;
                oy = (Math.random() - 0.5) * fontSize * (0.15 + far * 0.9);
              }
            }
            dots.push({
              x: px, y, letter: i, ox, oy,
              phase: Math.random() * Math.PI * 2,
              speed: 0.6 + Math.random() * 1.2,
              ch: Math.floor(Math.random() * GLYPHS.length),
            });
            sx += px; sy += y; n++;
          }
        }
        centers.push(n ? { x: sx / n, y: sy / n } : { x: x + w / 2, y: baseline - fontSize / 3 });
        x += w + SPACING * fontSize;
      });
    };

    const draw = (now: number) => {
      ctx.clearRect(0, 0, width, height);
      const t = reduce ? 0 : now;
      const dt = Math.min(0.1, Math.max(0, (now - last) / 1000));
      last = now;
      const swap = dt * 0.35; // each built character changes about every 3 seconds
      const reach = fontSize * 0.42; // radius of the cursor's light
      const r = step * (variant === "dots" ? 0.36 : 0.3);
      const span = wordWidth + fontSize * 2;
      const sweepX = reduce ? -9999 : wordLeft - fontSize + ((t / 6000) % 1) * span;
      const band = fontSize * 0.3;
      const offs = LIFT.map((lift, i) => ({
        dy: -lift * fontSize + Math.sin(t / 1400 + i * 1.3) * BOB[i] * fontSize,
        cos: Math.cos(TILT[i] + Math.sin(t / 1900 + i) * TILT[i] * 0.15),
        sin: Math.sin(TILT[i] + Math.sin(t / 1900 + i) * TILT[i] * 0.15),
      }));

      const circles = Array.from({ length: LEVELS }, () => new Path2D());
      const tops = Array.from({ length: LEVELS }, () => new Path2D());
      const sides = Array.from({ length: LEVELS }, () => new Path2D());
      const glyphs: number[][] = Array.from({ length: LEVELS }, () => []);

      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];
        const o = offs[d.letter];
        let x = d.x, y = d.y;
        if (d.letter >= 4) {
          const c = centers[d.letter];
          const rx = d.x - c.x, ry = d.y - c.y;
          x = c.x + rx * o.cos - ry * o.sin;
          y = c.y + rx * o.sin + ry * o.cos + o.dy;
        }
        const frozen = d.ox !== 0;
        if (frozen) {
          // held in place: only the faintest hover
          x += d.ox + Math.sin(t / 2600 + d.phase) * 1.2;
          y += d.oy + Math.cos(t / 3100 + d.phase) * 1.2;
        }
        // lighting: top of the letter, the sweep band, and each pixel's own shimmer
        const twinkle = Math.sin((t / 700) * d.speed + d.phase);
        const sparkle = twinkle > 0.97 ? 0.5 : 0;
        const dist = (x - sweepX + (y - height / 2) * 0.5) / band;
        const px = (x - pointer.x) / reach, py = (y - pointer.y) / reach;
        let light = (lightTheme ? 0.62 : 0.5) - (y / height) * 0.28 + twinkle * 0.13 + sparkle + Math.exp(-dist * dist) * 0.55 + Math.exp(-(px * px + py * py)) * 0.7;
        if (frozen) light = light * 0.8 + 0.12;
        const level = Math.min(LEVELS - 1, Math.max(0, Math.floor(light * LEVELS)));

        if (isAscii(d.letter)) {
          if (!reduce && !frozen && Math.random() < swap) d.ch = Math.floor(Math.random() * GLYPHS.length);
          glyphs[level].push(x, y, d.ch);
        } else if (variant === "cubes") {
          // small cube: front face, lighter top, darker right side
          const sz = step * 0.56, dp = step * 0.26;
          const x0 = x - sz / 2 - dp / 2, y0 = y - sz / 2 + dp / 2;
          circles[level].rect(x0, y0, sz, sz);
          const top = tops[level];
          top.moveTo(x0, y0); top.lineTo(x0 + dp, y0 - dp); top.lineTo(x0 + sz + dp, y0 - dp); top.lineTo(x0 + sz, y0); top.closePath();
          const side = sides[level];
          side.moveTo(x0 + sz, y0); side.lineTo(x0 + sz + dp, y0 - dp); side.lineTo(x0 + sz + dp, y0 + sz - dp); side.lineTo(x0 + sz, y0 + sz); side.closePath();
        } else {
          const rr = r * (0.82 + (level / LEVELS) * 0.4);
          circles[level].moveTo(x + rr, y);
          circles[level].arc(x, y, rr, 0, Math.PI * 2);
        }
      }

      ctx.font = `${lightTheme ? 800 : 700} ${Math.round(step * 1.15)}px ui-monospace, SFMono-Regular, Menlo, monospace`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      for (let l = 0; l < LEVELS; l++) {
        ctx.fillStyle = colors[l];
        ctx.fill(circles[l]);
        if (variant === "cubes") {
          ctx.fillStyle = colors[Math.min(LEVELS - 1, l + 3)];
          ctx.fill(tops[l]);
          ctx.fillStyle = colors[Math.max(0, l - 3)];
          ctx.fill(sides[l]);
          ctx.fillStyle = colors[l];
        }
        const g = glyphs[l];
        for (let k = 0; k < g.length; k += 3) ctx.fillText(GLYPHS[g[k + 2]], g[k], g[k + 1]);
      }
    };

    const loop = (now: number) => {
      draw(now);
      if (visible && !reduce) raf = requestAnimationFrame(loop);
    };
    const start = () => {
      cancelAnimationFrame(raf);
      if (!ready) return;
      if (reduce || !visible) draw(0);
      else raf = requestAnimationFrame(loop);
    };

    readTheme();
    let cancelled = false;
    (document.fonts?.ready ?? Promise.resolve()).then(() => {
      if (cancelled) return;
      ready = true;
      layout();
      start();
    });

    const onMove = (e: PointerEvent) => {
      const box = canvas.getBoundingClientRect();
      pointer.x = e.clientX - box.left;
      pointer.y = e.clientY - box.top;
    };
    const onLeave = () => {
      pointer.x = pointer.y = -9999;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      start();
    });
    io.observe(wrap);

    let resizeTimer = 0;
    let lastWidth = wrap.clientWidth;
    const ro = new ResizeObserver(() => {
      if (wrap.clientWidth === lastWidth) return;
      lastWidth = wrap.clientWidth;
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        layout();
        start();
      }, 120);
    });
    ro.observe(wrap);

    const mo = new MutationObserver(() => {
      readTheme();
      if (reduce || !visible) draw(0);
    });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

    return () => {
      cancelled = true;
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      mo.disconnect();
      window.clearTimeout(resizeTimer);
    };
  }, [variant]);

  return (
    <div ref={wrapRef} className={`relative ${className}`}>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="block w-full dark:[filter:drop-shadow(0_0_14px_rgba(212,175,55,0.35))]"
      />
    </div>
  );
}
