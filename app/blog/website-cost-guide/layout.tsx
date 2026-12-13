import type { Metadata } from "next";

const title = "How Much Does a Custom Website Cost?";
const description =
  "A transparent breakdown of custom website pricing. Learn what goes into the cost, what to expect, and how to budget for your project.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/blog/website-cost-guide" },
  openGraph: {
    title,
    description,
    url: "/blog/website-cost-guide",
    siteName: "Valore",
    locale: "en_US",
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Valore — Custom Web Architecture by Pratham Verma" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/og-image.png"] },
};

export default function CostPostLayout({ children }: { children: React.ReactNode }) {
  return children;
}
