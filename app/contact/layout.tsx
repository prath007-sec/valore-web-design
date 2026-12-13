import type { Metadata } from "next";

const title = "Direct Consultation";
const description =
  "Book a 15-minute discovery call with Pratham Verma or send your project requirements to get a tailored website and AI automation proposal from Valore.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/contact" },
  openGraph: {
    title,
    description,
    url: "/contact",
    siteName: "Valore",
    locale: "en_US",
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Valore — Custom Web Architecture by Pratham Verma" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/og-image.png"] },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
