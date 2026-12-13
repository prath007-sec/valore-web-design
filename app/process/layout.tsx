import type { Metadata } from "next";

const title = "Engineering Process";
const description =
  "See how Valore delivers in five stages: a live mockup call, Stripe payment, signed agreement, an initial build of up to one week, then staging and launch.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/process" },
  openGraph: {
    title,
    description,
    url: "/process",
    siteName: "Valore",
    locale: "en_US",
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Valore — Custom Web Architecture by Pratham Verma" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/og-image.png"] },
};

export default function ProcessLayout({ children }: { children: React.ReactNode }) {
  return children;
}
