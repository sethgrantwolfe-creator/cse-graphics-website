import Link from "next/link";

type ServicePageLayoutProps = {
  title: string;
  headline: string;
  description: string;
  bullets: string[];
};

export function ServicePageLayout({
  title,
  headline,
  description,
  bullets,
}: ServicePageLayoutProps) {
  return (
    <>
      <section className="border-b border-border bg-navy pt-32 pb-16 text-white lg:pt-40 lg:pb-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <p className="mb-4 text-sm uppercase tracking-[0.3em] text-white/70">
            {title}
          </p>
          <h1 className="max-w-4xl font-[family-name:var(--font-oswald)] text-4xl font-bold uppercase leading-tight tracking-tight lg:text-6xl">
            {headline}
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-white/80">
            {description}
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <h2 className="font-[family-name:var(--font-oswald)] text-3xl font-bold uppercase tracking-tight text-navy">
                What We Deliver
              </h2>
              <ul className="mt-8 space-y-4">
                {bullets.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-muted leading-relaxed"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="border border-border bg-surface p-8 lg:p-10">
              <h2 className="font-[family-name:var(--font-oswald)] text-2xl font-bold uppercase tracking-tight text-navy">
                Request a Quote
              </h2>
              <p className="mt-4 leading-relaxed text-muted">
                Tell us about your event signage needs — from design and
                production to on-site installation under tight deadlines.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/#contact"
                  className="bg-accent px-8 py-4 text-sm font-medium uppercase tracking-widest text-white transition-colors hover:bg-accent-hover"
                >
                  Start a Project
                </Link>
                <Link
                  href="/services"
                  className="border border-border px-8 py-4 text-sm uppercase tracking-widest text-navy transition-colors hover:border-navy"
                >
                  All Services
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
