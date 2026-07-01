import Link from "next/link";

const services = [
  {
    number: "01",
    title: "Event Signage",
    tagline: "From concept to install, on deadline.",
    items: [
      "Large-format graphics & banners",
      "Wayfinding & directional signage",
      "Sponsor and brand activations",
      "Press conference & media backdrops",
    ],
  },
  {
    number: "02",
    title: "Production & Install",
    tagline: "Championship-level execution on-site.",
    items: [
      "On-site installation teams",
      "Stadium & venue graphics",
      "Broadcast-ready environments",
      "Rapid turnaround under pressure",
    ],
  },
  {
    number: "03",
    title: "Design & Strategy",
    tagline: "Visual systems built for visibility.",
    items: [
      "Environmental graphic design",
      "Brand-consistent event packages",
      "Print & digital asset production",
      "Pre-event planning & site surveys",
    ],
  },
];

export function Services() {
  return (
    <section id="services" className="border-t border-border bg-surface py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mb-16">
          <p className="mb-3 text-sm uppercase tracking-[0.3em] text-accent">
            Our Services
          </p>
          <h2 className="font-[family-name:var(--font-oswald)] text-4xl font-bold uppercase tracking-tight text-navy lg:text-5xl">
            Expertise That Shows
          </h2>
          <p className="mt-4 max-w-2xl leading-relaxed text-muted">
            Our experience is the difference when your event is on national
            television and every graphic has to be perfect.
          </p>
        </div>

        <div className="divide-y divide-border">
          {services.map((service) => (
            <div
              key={service.number}
              className="grid gap-8 py-12 lg:grid-cols-12 lg:gap-12"
            >
              <div className="lg:col-span-3">
                <p className="font-[family-name:var(--font-oswald)] text-sm uppercase tracking-widest text-muted">
                  S {service.number}
                </p>
                <h3 className="mt-2 font-[family-name:var(--font-oswald)] text-3xl font-bold uppercase tracking-tight text-navy">
                  <Link href={`/services/${service.number === "01" ? "event-signage" : service.number === "02" ? "sign-installation" : "sports-event-signage"}`} className="hover:text-accent">
                    {service.title}
                  </Link>
                </h3>
                <p className="mt-3 text-sm font-medium text-accent">{service.tagline}</p>
              </div>
              <div className="lg:col-span-9">
                <p className="mb-6 text-xs uppercase tracking-widest text-muted">
                  What we do
                </p>
                <ul className="grid gap-3 sm:grid-cols-2">
                  {service.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm leading-relaxed text-foreground/90"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-12 text-center">
          <Link
            href="/services"
            className="text-sm uppercase tracking-widest text-accent underline-offset-4 hover:underline"
          >
            View all event signage services →
          </Link>
        </p>
      </div>
    </section>
  );
}
