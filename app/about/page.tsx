import type { Metadata } from "next";

const title = "About";
const description =
  "Valore Web Design is run by Pratham Verma in Springfield, MO. You work directly with the person building your site, and you own everything.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/about" },
  openGraph: { title, description, url: "/about", siteName: "Valore", locale: "en_US", type: "website", images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Valore Web Design" }] },
  twitter: { card: "summary_large_image", title, description, images: ["/og-image.png"] },
};

import PageHeader from "@/components/PageHeader";
import AboutMeSection from "@/components/AboutMeSection";
import Testimonial from "@/components/Testimonial";
import DiscoveryScheduler from "@/components/DiscoveryScheduler";

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About"
        title="About Valore"
        intro="A web design studio in Springfield, Missouri, building sites that bring local businesses more customers."
      />
      <AboutMeSection />
      <Testimonial />
      <DiscoveryScheduler id="book-discovery" />
    </>
  );
}
