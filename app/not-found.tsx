import type { Metadata } from "next";
import NotFoundContent from "@/components/NotFoundContent";

// No canonical: the root layout's "./" would otherwise point at /_not-found.
export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: false },
  alternates: { canonical: null },
};

export default function NotFound() {
  return <NotFoundContent />;
}
