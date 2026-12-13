import type { Metadata } from "next";

const title = "How Long to Build a Custom Website?";
const description =
  "A realistic timeline for custom website development. How long each phase takes, what affects delivery speed, and how to get your site launched faster.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/blog/how-long-to-build-website" },
  openGraph: {
    title,
    description,
    url: "/blog/how-long-to-build-website",
    siteName: "Valore",
    locale: "en_US",
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Valore — Custom Web Architecture by Pratham Verma" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/og-image.png"] },
};

export default function TimelinePostLayout({ children }: { children: React.ReactNode }) {
  return children;
}
