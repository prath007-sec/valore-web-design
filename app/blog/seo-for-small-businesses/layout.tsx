import type { Metadata } from "next";

const title = "SEO for Small Businesses: Architecture Guide";
const description =
  "Learn the fundamentals of SEO for small businesses. Keyword research, on-page optimization, local SEO, and practical tips to rank higher without hiring an agency.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/blog/seo-for-small-businesses" },
  openGraph: {
    title,
    description,
    url: "/blog/seo-for-small-businesses",
    siteName: "Valore",
    locale: "en_US",
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Valore — Custom Web Architecture by Pratham Verma" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/og-image.png"] },
};

export default function SeoPostLayout({ children }: { children: React.ReactNode }) {
  return children;
}
