import type { Metadata } from "next";

const title = "Selected Works";
const description =
  "Case studies from Valore: the SONIX Matrix synthesizer site, the Kick's Chicken digital menu, the LÜM Studio storefront and more custom builds.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/work" },
  openGraph: {
    title,
    description,
    url: "/work",
    siteName: "Valore",
    locale: "en_US",
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Valore — Custom Web Architecture by Pratham Verma" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/og-image.png"] },
};

export default function WorkLayout({ children }: { children: React.ReactNode }) {
  return children;
}
