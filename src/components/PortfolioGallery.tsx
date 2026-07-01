import Image from "next/image";
import { galleryImages } from "@/lib/portfolio";

export function PortfolioGallery() {
  return (
    <section className="border-t border-border bg-surface py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mb-12">
          <p className="mb-3 text-sm uppercase tracking-[0.3em] text-accent">
            Project Gallery
          </p>
          <h2 className="font-[family-name:var(--font-oswald)] text-4xl font-bold uppercase tracking-tight text-navy lg:text-5xl">
            Event Signage in Action
          </h2>
        </div>

        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4 lg:gap-4">
          {galleryImages.map((photo) => (
            <div
              key={photo.src}
              className="relative aspect-square overflow-hidden bg-navy"
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                className="object-cover transition-transform duration-500 hover:scale-105"
                sizes="(max-width: 768px) 50vw, 25vw"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
