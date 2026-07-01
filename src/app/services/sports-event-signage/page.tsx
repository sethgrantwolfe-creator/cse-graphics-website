import type { Metadata } from "next";
import { ServicePageLayout } from "@/components/ServicePageLayout";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Sports Event Signage | Bowl Games & SEC Championships",
  description:
    "Sports event signage for ESPN bowl games, SEC championships, stadium environments, and nationally televised live sporting events.",
  keywords: [
    "sports event signage",
    "stadium signage",
    "bowl game signage",
    "SEC championship signage",
  ],
  alternates: {
    canonical: `${siteConfig.url}/services/sports-event-signage`,
  },
};

export default function SportsEventSignagePage() {
  return (
    <ServicePageLayout
      title="Sports Event Signage"
      headline="Sports Event Signs for Bowl Games & Championships"
      description="When the cameras are on and the crowd is watching, your signage has to perform. CSE Graphics delivers sports event signs and environmental graphics for the biggest stages in college athletics."
      bullets={[
        "ESPN bowl game signage and sponsor environments",
        "SEC championship event graphics and installations",
        "Stadium, concourse, and in-venue fan experience signage",
        "Broadcast-ready backdrops and media areas",
        "Experienced crews accustomed to high-pressure event timelines",
      ]}
    />
  );
}
