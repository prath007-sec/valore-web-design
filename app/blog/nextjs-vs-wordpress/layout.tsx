import type { Metadata } from "next";

const title = "Next.js vs. WordPress Comparison";
const description =
  "Compare Next.js and WordPress for modern website development. Performance, SEO, security, and cost — find out which platform is right for your business.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/blog/nextjs-vs-wordpress" },
  openGraph: {
    title,
    description,
    url: "/blog/nextjs-vs-wordpress",
    siteName: "Valore",
    locale: "en_US",
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Valore — Custom Web Architecture by Pratham Verma" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/og-image.png"] },
};

export default function ComparisonPostLayout({ children }: { children: React.ReactNode }) {
  return children;
}
