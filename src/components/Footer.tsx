import Image from "next/image";

export function Footer() {
  return (
    <footer className="bg-navy text-white">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 py-10 sm:flex-row lg:px-10">
        <div className="relative h-16 w-40 rounded bg-white px-3 py-2">
          <Image
            src="/images/cse-graphics-logo.png"
            alt="CSE Graphics"
            fill
            className="object-contain object-left"
          />
        </div>
        <p className="text-center text-xs uppercase tracking-[0.25em] text-white/80 sm:text-right">
          Sign &amp; Branding Specialist
        </p>
      </div>
      <div className="border-t border-white/10 py-4">
        <p className="text-center text-sm text-white/60">
          &copy; {new Date().getFullYear()} CSE Graphics. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
