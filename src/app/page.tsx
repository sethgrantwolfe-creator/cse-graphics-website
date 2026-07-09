import type { Metadata } from "next";
import { Hero } from "@/components/Hero";
import { FeaturedWork } from "@/components/FeaturedWork";
import { PortfolioGallery } from "@/components/PortfolioGallery";
import { Services } from "@/components/Services";
import { Experience } from "@/components/Experience";
import { QuoteCalculator } from "@/components/QuoteCalculator";
import { ContactCTA } from "@/components/ContactCTA";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Event Signage Company for Sports & Live Events",
  description: siteConfig.description,
  alternates: {
    canonical: siteConfig.url,
  },
};

export default function Home() {
  return (
    <>
      <Hero />
      <FeaturedWork />
      <PortfolioGallery />
      <Services />
      <Experience />
      <QuoteCalculator />
      <ContactCTA />
    </>
  );
}
