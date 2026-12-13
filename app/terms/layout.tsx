import type { Metadata } from "next";

const title = "Terms of Engagement";
const description =
  "The terms behind every Valore project: scope of work, full intellectual property transfer, milestone payments via Stripe, and third-party infrastructure.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/terms" },
  openGraph: {
    title,
    description,
    url: "/terms",
    siteName: "Valore",
    locale: "en_US",
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Valore — Custom Web Architecture by Pratham Verma" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/og-image.png"] },
};

export default function TermsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
