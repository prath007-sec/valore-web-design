import type { Metadata } from "next";

const title = "Privacy Policy";
const description =
  "How Valore handles your data: what we collect from inquiries and payments, your GDPR and CCPA rights, cookie use, retention, and how to request deletion.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/privacy" },
  openGraph: {
    title,
    description,
    url: "/privacy",
    siteName: "Valore",
    locale: "en_US",
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Valore — Custom Web Architecture by Pratham Verma" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/og-image.png"] },
};

export default function PrivacyLayout({ children }: { children: React.ReactNode }) {
  return children;
}
