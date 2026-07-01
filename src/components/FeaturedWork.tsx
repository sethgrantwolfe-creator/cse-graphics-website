import Image from "next/image";
import Link from "next/link";
import { featuredProjects } from "@/lib/portfolio";

export function FeaturedWork() {
  return (
    <section id="work" className="border-t border-border py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mb-16 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="mb-3 text-sm uppercase tracking-[0.3em] text-accent">
              Featured Work
            </p>
            <h2 className="font-[family-name:var(--font-oswald)] text-4xl font-bold uppercase tracking-tight text-navy lg:text-5xl">
              Built for the
              <br />
              Biggest Stages
            </h2>
          </div>
          <p className="max-w-md leading-relaxed text-muted">
            Complete signage event management from install to strike — we handle
            everything for your event.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredProjects.map((project) => (
            <article
              key={project.title}
              className="group relative overflow-hidden border border-border bg-white transition-colors hover:border-accent/40 hover:shadow-lg"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-navy">
                <Image
                  src={project.image}
                  alt={project.alt}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <p className="mb-2 text-xs uppercase tracking-widest text-accent">
                    {project.category}
                  </p>
                  <h3 className="font-[family-name:var(--font-oswald)] text-xl font-semibold uppercase tracking-wide lg:text-2xl">
                    {project.title}
                  </h3>
                </div>
              </div>
              <div className="p-6">
                <p className="text-sm leading-relaxed text-muted">
                  {project.description}
                </p>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-10 text-center text-sm text-muted">
          Need event signage for your next sports event?{" "}
          <Link
            href="/services/sports-event-signage"
            className="text-accent underline-offset-4 hover:underline"
          >
            Explore our sports event signage services
          </Link>
          .
        </p>
      </div>
    </section>
  );
}
