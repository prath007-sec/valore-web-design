"use client";

// Hero background: a slow, swirling mesh gradient with the brand gold in it.
// Dark mode is black with gold clouds; light mode is a true white page with a
// soft gold glow and one pale grey shadow drifting through. It fades out at the
// bottom so the hero has no hard edge.

import dynamic from "next/dynamic";
import { useTheme } from "./ThemeContext";

const MeshGradient = dynamic(
  () => import("@paper-design/shaders-react").then((mod) => mod.MeshGradient),
  { ssr: false }
);

const COLORS = {
  light: ["#ffffff", "#ffffff", "#f1e3b4", "#d9d9de", "#ffffff"],
  dark: ["#000000", "#0b0b0b", "#6f5a17", "#1c1c1c", "#D4AF37"],
};

export default function HeroBackground() {
  const { theme } = useTheme();

  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 pointer-events-none overflow-hidden opacity-100 dark:opacity-70 [mask-image:linear-gradient(to_bottom,black_65%,transparent)]"
    >
      <MeshGradient
        key={theme}
        className="w-full h-full"
        colors={COLORS[theme === "light" ? "light" : "dark"]}
        speed={0.85}
        distortion={0.4}
        swirl={0.2}
      />
    </div>
  );
}
