import type { Metadata } from "next";
import { ServicePageLayout } from "@/components/ServicePageLayout";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Event Signage Company | Custom Event Signs & Graphics",
  description:
    "Hire an experienced event signage company for custom event signs, wayfinding, sponsor graphics, and large-format production for live events nationwide.",
  keywords: [
    "event signage company",
    "custom event signs",
    "event signage",
    "venue signage",
  ],
  alternates: {
    canonical: `${siteConfig.url}/services/event-signage`,
  },
};

export default function EventSignagePage() {
  return (
    <ServicePageLayout
      title="Event Signage"
      headline="Custom Event Signage for Live Events & Venues"
      description="CSE Graphics designs and produces custom event signage for conferences, festivals, corporate events, and venue environments where brand visibility and clarity matter most."
      bullets={[
        "Large-format banners, backdrops, and stage graphics",
        "Wayfinding and directional signage for complex venues",
        "Sponsor activations and branded event environments",
        "Press conference and media backdrop installations",
        "Design, print, and install managed under one team",
      ]}
    />
  );
}
