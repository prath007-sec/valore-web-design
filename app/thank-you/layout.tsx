import type { Metadata } from "next";

const title = "Specification Received";
const description =
  "Your request has reached Valore. Check your inbox for confirmation, then expect a pre-call review and a tailored scope with clear milestones and timeline.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/thank-you" },
  robots: { index: false, follow: false },
  openGraph: {
    title,
    description,
    url: "/thank-you",
    siteName: "Valore",
    locale: "en_US",
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Valore — Custom Web Architecture by Pratham Verma" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/og-image.png"] },
};

export default function ThankYouLayout({ children }: { children: React.ReactNode }) {
  return children;
}
