import type { Metadata } from "next";

const title = "Investment & Scopes";
const description =
  "Fixed, published prices: custom websites from $1,497, a $1,997 Switch & Own move, and care plans from $99/month. No contracts, and you own your site.";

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
