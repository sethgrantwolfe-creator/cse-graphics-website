const stats = [
  { value: "ESPN", label: "Bowl Game Experience", color: "text-navy" },
  { value: "SEC", label: "Championship Events", color: "text-accent" },
  { value: "100%", label: "On-Site Execution", color: "text-navy" },
  { value: "24/7", label: "Event-Ready Support", color: "text-accent" },
];

const offerings = [
  "Event Signage Design",
  "Large-Format Printing",
  "On-Site Installation",
  "Stadium Graphics",
  "Sponsor Activations",
  "Wayfinding Systems",
  "Media Backdrops",
  "Rush Production",
];

export function Experience() {
  return (
    <section className="border-t border-border py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid gap-16 lg:grid-cols-2">
          <div>
            <p className="mb-3 text-sm uppercase tracking-[0.3em] text-accent">
              Why CSE Graphics
            </p>
            <h2 className="font-[family-name:var(--font-oswald)] text-4xl font-bold uppercase tracking-tight text-navy lg:text-5xl">
              Trusted on
              <br />
              National Stages
            </h2>
            <p className="mt-6 leading-relaxed text-muted">
              When millions are watching, there is no room for error. CSE
              Graphics has delivered signage and installations for some of the
              most high-profile sporting events in the country — bringing
              proven experience, reliable crews, and championship-quality
              results every time.
            </p>

            <div className="mt-12 grid grid-cols-2 gap-8">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <p
                    className={`font-[family-name:var(--font-oswald)] text-4xl font-bold ${stat.color}`}
                  >
                    {stat.value}
                  </p>
                  <p className="mt-1 text-sm uppercase tracking-widest text-muted">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="border border-border bg-navy p-8 text-white lg:p-10">
            <p className="mb-6 text-sm uppercase tracking-[0.3em] text-accent">
              Core Offerings
            </p>
            <h3 className="font-[family-name:var(--font-oswald)] text-2xl font-bold uppercase tracking-tight">
              Find Your Solution
            </h3>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {offerings.map((item) => (
                <li
                  key={item}
                  className="border-b border-white/20 pb-3 text-sm text-white/90"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
