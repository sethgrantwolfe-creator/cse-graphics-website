import type { Metadata } from "next";
import { ServicePageLayout } from "@/components/ServicePageLayout";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Event Sign Installation | On-Site Sign Install Teams",
  description:
    "Nationwide event sign installation for large-format graphics, stadium signage, and deadline-driven live event environments.",
  keywords: [
    "event sign installation",
    "sign installation company",
    "on-site signage installation",
  ],
  alternates: {
    canonical: `${siteConfig.url}/services/sign-installation`,
  },
};

export default function SignInstallationPage() {
  return (
    <ServicePageLayout
      title="Sign Installation"
      headline="On-Site Event Sign Installation Teams"
      description="Production is only half the job. CSE Graphics provides reliable on-site installation teams that deliver precise, durable sign installs for events with zero room for error."
      bullets={[
        "On-site crews for stadiums, arenas, and outdoor venues",
        "Large-format graphic and banner installation",
        "Wayfinding and directional sign placement",
        "Rapid turnaround for load-in and event-day changes",
        "Nationwide coverage for touring and multi-site events",
      ]}
    />
  );
}
