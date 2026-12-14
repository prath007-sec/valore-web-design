import type { Metadata } from "next";

const title = "Services";
const description =
  "Custom websites, local search setup, online booking and AI chat for local businesses in Springfield, MO. See a before-and-after of a website upgrade.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/services" },
  openGraph: { title, description, url: "/services", siteName: "Valore", locale: "en_US", type: "website", images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Valore Web Design" }] },
  twitter: { card: "summary_large_image", title, description, images: ["/og-image.png"] },
};

import PageHeader from "@/components/PageHeader";
import ServicesSection from "@/components/ServicesSection";
import UpgradeDemo from "@/components/UpgradeDemo";
import DiscoveryScheduler from "@/components/DiscoveryScheduler";

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Services"
        title="What we build"
        intro="A website that looks right, shows up on Google and turns visitors into bookings. Press the button below to watch an upgrade happen."
      />
      <UpgradeDemo className="!pt-12 sm:!pt-16" />
      <ServicesSection />
      <DiscoveryScheduler id="book-discovery" />
    </>
  );
}
