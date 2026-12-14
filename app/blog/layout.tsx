import type { Metadata } from "next";

const title = "Blog";
const description =
  "Expert articles on custom digital systems, performance architecture and business conversion strategies, from SEO basics to website costs and timelines.";

export const metadata: Metadata = {
  title: { default: "Blog", template: "%s | Valore Web Design" },
  description,
  alternates: { canonical: "/blog" },
  openGraph: {
    title,
    description,
    url: "/blog",
    siteName: "Valore",
    locale: "en_US",
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Valore — Custom Web Architecture by Pratham Verma" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/og-image.png"] },
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return children;
}
