export type HeroSlide = {
  src: string;
  position: string;
  scale?: string;
  label: string;
};

export const heroSlides: HeroSlide[] = [
  {
    src: "/images/hero-sec-basketball.png",
    position: "object-[50%_40%] sm:object-center",
    label: "SEC Women's Basketball Tournament",
  },
  {
    src: "/images/portfolio/usfl-building-wrap.jpeg",
    position: "object-[50%_40%]",
    label: "USFL Building Wrap",
  },
  {
    src: "/images/portfolio/sec-football-championship-stadium.jpg",
    position: "object-center",
    label: "SEC Football Championship",
  },
  {
    src: "/images/portfolio/sec-gymnastics-championship.webp",
    position: "object-[50%_35%]",
    label: "SEC Gymnastics Championship",
  },
];

export const SLIDE_INTERVAL_MS = 6000;
export const SLIDE_FADE_MS = 1800;
