import type { Metadata } from "next";

const title = "Selected Works";
const description =
  "Work from Valore: the Kick's Chicken website, the aligné studio booking site and Nawab's Indian Cuisine, plus concept builds like the SONIX Matrix synthesizer page and the LÜM Studio storefront.";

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
