import { siteConfig } from "@/lib/site";

export function ContactCTA() {
  return (
    <section id="contact" className="border-t border-border bg-surface py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid gap-16 lg:grid-cols-2">
          <div>
            <h2 className="font-[family-name:var(--font-oswald)] text-5xl font-bold uppercase tracking-tight text-navy lg:text-6xl">
              Start a
              <br />
              <span className="text-accent">Project</span>
            </h2>
            <p className="mt-6 max-w-md leading-relaxed text-muted">
              Ready to hire an event signage company for your next sports event,
              bowl game, or live activation? Tell us about your project and
              we&apos;ll get back to you with a quote.
            </p>
          </div>

          <form className="flex flex-col gap-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="flex flex-col gap-2">
                <span className="text-xs uppercase tracking-widest text-muted">
                  Name
                </span>
                <input
                  type="text"
                  name="name"
                  autoComplete="name"
                  className="border border-border bg-white px-4 py-3 text-sm text-navy outline-none transition-colors focus:border-navy"
                  placeholder="Your name"
                />
              </label>
              <label className="flex flex-col gap-2">
                <span className="text-xs uppercase tracking-widest text-muted">
                  Email
                </span>
                <input
                  type="email"
                  name="email"
                  autoComplete="email"
                  className="border border-border bg-white px-4 py-3 text-sm text-navy outline-none transition-colors focus:border-navy"
                  placeholder="you@company.com"
                />
              </label>
            </div>
            <label className="flex flex-col gap-2">
              <span className="text-xs uppercase tracking-widest text-muted">
                Event / Project Details
              </span>
              <textarea
                name="message"
                rows={5}
                className="resize-none border border-border bg-white px-4 py-3 text-sm text-navy outline-none transition-colors focus:border-navy"
                placeholder="Tell us about your event, timeline, and signage needs..."
              />
            </label>
            <button
              type="submit"
              className="self-start bg-accent px-10 py-4 text-sm font-medium uppercase tracking-widest text-white transition-colors hover:bg-accent-hover"
            >
              Send Inquiry
            </button>
          </form>
        </div>

        <div className="mt-20 grid gap-8 border-t border-border pt-12 sm:grid-cols-3">
          <div>
            <p className="text-xs uppercase tracking-widest text-muted">
              Contact
            </p>
            <a
              href={`mailto:${siteConfig.email}`}
              className="mt-2 block text-lg text-navy transition-colors hover:text-accent"
            >
              {siteConfig.email}
            </a>
          </div>
          <div>
            <p className="text-xs uppercase tracking-widest text-muted">
              Phone
            </p>
            <a
              href={`tel:${siteConfig.phone}`}
              className="mt-2 block text-lg text-navy transition-colors hover:text-accent"
            >
              {siteConfig.phoneDisplay}
            </a>
          </div>
          <div>
            <p className="text-xs uppercase tracking-widest text-muted">
              Service Area
            </p>
            <p className="mt-2 text-lg text-navy">{siteConfig.serviceArea}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
