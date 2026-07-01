export type PortfolioProject = {
  title: string;
  category: string;
  description: string;
  image: string;
  alt: string;
};

export const featuredProjects: PortfolioProject[] = [
  {
    title: "SEC Football Championship",
    category: "Championship Installations",
    description:
      "We produce every sign for this event — stadium graphics, wayfinding, sponsor boards, and on-field branding from install to strike.",
    image: "/images/portfolio/sec-football-championship-stadium.jpg",
    alt: "SEC Football Championship stadium signage and on-field branding by CSE Graphics",
  },
  {
    title: "SEC Women's Basketball Tournament",
    category: "Event Signage",
    description:
      "Complete event signage package — tunnel graphics, arena wayfinding, courtside branding, and every sign throughout the venue, not just select pieces.",
    image: "/images/portfolio/img_0712.jpg",
    alt: "SEC Women's Basketball Tournament event signage installation in arena tunnel",
  },
  {
    title: "SEC Gymnastics Championship",
    category: "Sports Event Signage",
    description:
      "Full-event signage production for the SEC Gymnastics Championship — we design, print, install, and strike every graphic on site.",
    image: "/images/portfolio/sec-gymnastics-championship.webp",
    alt: "SEC Gymnastics Championship event signage with It Just Means More branding",
  },
  {
    title: "USFL Building Wrap",
    category: "Large-Format Graphics",
    description:
      "End-to-end signage for the USFL campaign — building wraps, outdoor graphics, and all supporting event signs produced and managed by our team.",
    image: "/images/portfolio/usfl-building-wrap.jpeg",
    alt: "USFL building wrap large-format event signage on downtown high-rise",
  },
  {
    title: "MLV Championship",
    category: "Stage & Event Graphics",
    description:
      "We handle all signage for this championship — stage backdrops, branded platforms, arena graphics, and every sign from load-in through strike.",
    image: "/images/portfolio/img_1350.jpg",
    alt: "MLV Championship stage backdrop and event signage by CSE Graphics",
  },
  {
    title: "SWAC Baseball Tournament",
    category: "On-Site Production",
    description:
      "Every sign for the SWAC Baseball Tournament — floor graphics, dugout branding, outfield signage, and full venue package, all produced in-house.",
    image: "/images/portfolio/img_9492.jpg",
    alt: "SWAC baseball tournament custom floor graphics and stadium signage",
  },
];

export const galleryImages = [
  {
    src: "/images/portfolio/peach-bowl-stadium-signage.jpg",
    alt: "Chick-fil-A Peach Bowl stadium event signage and branding",
  },
  {
    src: "/images/portfolio/img_0713.jpg",
    alt: "SEC event signage installation on-site at championship venue",
  },
  {
    src: "/images/portfolio/img_0714.jpg",
    alt: "Large-format sports event graphics and venue signage",
  },
  {
    src: "/images/portfolio/img_0769.jpg",
    alt: "Custom event sign production for live sporting event",
  },
  {
    src: "/images/portfolio/img_0866.jpg",
    alt: "Sports event signage and branded environment graphics",
  },
  {
    src: "/images/portfolio/img_0875.jpg",
    alt: "On-site event sign installation at championship venue",
  },
  {
    src: "/images/portfolio/img_0956.jpg",
    alt: "Event signage and sponsor graphics for live sports event",
  },
  {
    src: "/images/portfolio/img_1281.jpg",
    alt: "Stadium event signage and wayfinding graphics",
  },
  {
    src: "/images/portfolio/img_1285.jpg",
    alt: "High-visibility event signs for sports championship",
  },
  {
    src: "/images/portfolio/img_1353.jpg",
    alt: "Championship event stage graphics and branded signage",
  },
  {
    src: "/images/portfolio/img_2202.jpg",
    alt: "Custom event signage production for sports venue",
  },
  {
    src: "/images/portfolio/event-signage-screenshot.png",
    alt: "Kentucky Wildcats volleyball event signage and perimeter branding",
  },
] as const;
