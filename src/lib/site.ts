export const siteConfig = {
  name: "CSE Graphics",
  tagline: "Sign & Branding Specialist",
  description:
    "CSE Graphics is an event signage company specializing in sports event signs, large-format installations, and on-site production for ESPN bowl games, SEC championships, and high-visibility live events nationwide.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.csegraphics.com",
  email: "info@csegraphics.com",
  phone: "+1-555-123-4567",
  phoneDisplay: "(555) 123-4567",
  serviceArea: "United States",
  keywords: [
    "event signage company",
    "event sign company",
    "sports event signage",
    "event sign installation",
    "stadium signage",
    "bowl game signage",
    "SEC championship signage",
    "large format event signs",
    "trade show signage",
    "on-site sign installation",
  ],
} as const;

export const servicePages = [
  {
    slug: "event-signage",
    title: "Event Signage",
    headline: "Custom Event Signage for Live Events & Venues",
    description:
      "Professional event signage design, production, and installation for conferences, sporting events, sponsor activations, and high-traffic venues.",
    keywords: [
      "event signage",
      "custom event signs",
      "event signage company",
      "venue signage",
    ],
  },
  {
    slug: "sports-event-signage",
    title: "Sports Event Signage",
    headline: "Sports Event Signs for Bowl Games & Championships",
    description:
      "Championship-level sports event signage for ESPN bowl games, SEC championships, stadium environments, and nationally televised sporting events.",
    keywords: [
      "sports event signage",
      "stadium signage",
      "bowl game signage",
      "SEC championship signage",
    ],
  },
  {
    slug: "sign-installation",
    title: "Sign Installation",
    headline: "On-Site Event Sign Installation Teams",
    description:
      "Experienced installation crews for large-format graphics, wayfinding, media backdrops, and deadline-driven event sign installs nationwide.",
    keywords: [
      "event sign installation",
      "sign installation company",
      "on-site signage installation",
    ],
  },
] as const;
