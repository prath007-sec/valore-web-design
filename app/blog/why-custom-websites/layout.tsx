import type { Metadata } from "next";

const title = "Why Custom Websites Beat Templates";
const description =
  "Discover why custom-built websites outperform templates in branding, performance, SEO, and long-term value for your business.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/blog/why-custom-websites" },
  openGraph: {
    title,
    description,
    url: "/blog/why-custom-websites",
    siteName: "Valore",
    locale: "en_US",
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Valore — Custom Web Architecture by Pratham Verma" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/og-image.png"] },
};

export default function CustomSitesPostLayout({ children }: { children: React.ReactNode }) {
  return children;
}
