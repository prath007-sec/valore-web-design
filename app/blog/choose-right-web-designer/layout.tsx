import type { Metadata } from "next";

const title = "Choosing a Web Designer Guide";
const description =
  "A practical guide to hiring a web designer. Learn what to look for, questions to ask, red flags to avoid, and how to find the right fit for your business.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/blog/choose-right-web-designer" },
  openGraph: {
    title,
    description,
    url: "/blog/choose-right-web-designer",
    siteName: "Valore",
    locale: "en_US",
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Valore — Custom Web Architecture by Pratham Verma" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/og-image.png"] },
};

export default function DesignerPostLayout({ children }: { children: React.ReactNode }) {
  return children;
}
