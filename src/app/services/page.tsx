import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig, servicePages } from "@/lib/site";

export const metadata: Metadata = {
  title: "Event Signage Services",
  description:
    "Explore CSE Graphics event signage services — custom event signs, sports event signage, stadium graphics, and nationwide sign installation.",
  alternates: {
    canonical: `${siteConfig.url}/services`,
  },
};

export default function ServicesIndexPage() {
  return (
    <>
      <section className="border-b border-border bg-navy pt-32 pb-16 text-white lg:pt-40 lg:pb-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <p className="mb-4 text-sm uppercase tracking-[0.3em] text-white/70">
            Services
          </p>
          <h1 className="max-w-4xl font-[family-name:var(--font-oswald)] text-4xl font-bold uppercase leading-tight tracking-tight lg:text-6xl">
            Event Signage Services for Live &amp; Sports Events
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-white/80">
            CSE Graphics is a full-service event sign company providing design,
            production, and installation for high-visibility sporting events,
            corporate activations, and venue environments nationwide.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid gap-6 md:grid-cols-3">
            {servicePages.map((service) => (
              <article
                key={service.slug}
                className="border border-border bg-white p-8 transition-colors hover:border-accent/40"
              >
                <h2 className="font-[family-name:var(--font-oswald)] text-2xl font-bold uppercase tracking-tight text-navy">
                  {service.title}
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-muted">
                  {service.description}
                </p>
                <Link
                  href={`/services/${service.slug}`}
                  className="mt-6 inline-block text-xs uppercase tracking-widest text-accent"
                >
                  Learn More →
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
