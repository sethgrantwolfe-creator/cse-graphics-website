import { HeroSlideshow } from "@/components/HeroSlideshow";

export function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-navy pt-24 text-white">
      <HeroSlideshow />

      <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent via-35% to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-navy from-25% via-navy/85 via-55% to-transparent" />

      <div className="relative z-10 flex min-h-[calc(100vh-6rem)] flex-col justify-end">
        <div className="mx-auto w-full max-w-7xl px-6 pb-16 pt-10 lg:px-10 lg:pb-24">
          <div className="max-w-2xl">
            <p className="mb-4 text-sm uppercase tracking-[0.3em] text-white/90 drop-shadow-md">
              Event Signage &amp; Sign Company
            </p>

            <h1 className="font-[family-name:var(--font-oswald)] text-[clamp(2rem,5.5vw,4.25rem)] font-bold uppercase leading-[0.95] tracking-tight drop-shadow-lg">
              Championship Event Signs for Sports &amp; Live Events
            </h1>

            <p className="mt-5 font-[family-name:var(--font-oswald)] text-[clamp(1.5rem,4vw,3rem)] font-bold uppercase leading-[0.95] tracking-tight drop-shadow-lg">
              We Deliver <span className="text-accent">Visible</span> Impact
            </p>

            <p className="mt-6 max-w-lg text-base leading-relaxed text-white/95 drop-shadow-md lg:text-lg">
              CSE Graphics is an event signage company trusted on the biggest
              stages in sports — ESPN bowl games, SEC championships, and
              high-visibility live events where every sign is seen by millions.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#work"
                className="bg-accent px-8 py-4 text-sm font-medium uppercase tracking-widest text-white transition-colors hover:bg-accent-hover"
              >
                View Our Work
              </a>
              <a
                href="#contact"
                className="border border-white/50 bg-navy/40 px-8 py-4 text-sm uppercase tracking-widest text-white backdrop-blur-sm transition-colors hover:border-white hover:bg-navy/60"
              >
                Get a Quote
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
