"use client";

import Hero from "@/components/Hero";
import ServicesSection from "@/components/ServicesSection";
import DiscoveryScheduler from "@/components/DiscoveryScheduler";
import ProjectShowcase from "@/components/ProjectShowcase";

// The homepage keeps only the essentials. Everything else has its own page:
// /services (with the before/after demo), /pricing, /about, /work, /process.
export default function Home() {
  return (
    <>
      <Hero />
      <ProjectShowcase />
      <ServicesSection moreHref="/services" />
      <DiscoveryScheduler id="book-discovery" />
    </>
  );
}
