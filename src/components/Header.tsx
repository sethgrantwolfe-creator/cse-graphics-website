"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const navLinks = [
  { label: "Work", href: "/#work" },
  { label: "Services", href: "/services" },
  { label: "Contact", href: "/#contact" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const homeHref = pathname === "/" ? "/" : "/";

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white shadow-sm shadow-navy/5">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-6 py-4 lg:px-10">
        <Link
          href={homeHref}
          className="shrink-0 rounded-md bg-white px-2 py-1 transition-opacity hover:opacity-90"
          aria-label="CSE Graphics home"
        >
          <Image
            src="/images/cse-graphics-logo.png"
            alt="CSE Graphics — Sign & Branding Specialist"
            width={168}
            height={56}
            className="h-11 w-auto sm:h-12"
            priority
          />
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Main">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-[13px] font-medium uppercase tracking-[0.2em] text-navy/70 transition-colors hover:text-navy"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/#contact"
            className="bg-accent px-5 py-2.5 text-[13px] font-medium uppercase tracking-[0.15em] text-white transition-colors hover:bg-accent-hover"
          >
            Start a Project
          </Link>
        </nav>

        <button
          type="button"
          className="flex flex-col gap-1.5 md:hidden"
          aria-label="Toggle menu"
          onClick={() => setOpen(!open)}
        >
          <span
            className={`block h-0.5 w-6 bg-navy transition-transform ${open ? "translate-y-2 rotate-45" : ""}`}
          />
          <span
            className={`block h-0.5 w-6 bg-navy transition-opacity ${open ? "opacity-0" : ""}`}
          />
          <span
            className={`block h-0.5 w-6 bg-navy transition-transform ${open ? "-translate-y-2 -rotate-45" : ""}`}
          />
        </button>
      </div>

      {open && (
        <nav
          className="border-t border-border bg-white px-6 py-5 md:hidden"
          aria-label="Mobile"
        >
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium uppercase tracking-[0.2em] text-navy/70"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/#contact"
              className="mt-1 bg-accent px-5 py-3 text-center text-sm font-medium uppercase tracking-[0.15em] text-white"
              onClick={() => setOpen(false)}
            >
              Start a Project
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
