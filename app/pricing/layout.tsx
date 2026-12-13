import type { Metadata } from "next";

const title = "Investment & Scopes";
const description =
  "Tailored engagement models with no locked surprises. Compare web launch, AI chatbot and retainer options, then book a 15-minute call for a custom scope.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/pricing" },
  openGraph: {
    title,
    description,
    url: "/pricing",
    siteName: "Valore",
    locale: "en_US",
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Valore — Custom Web Architecture by Pratham Verma" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/og-image.png"] },
};

export default function PricingLayout({ children }: { children: React.ReactNode }) {
  return children;
}
