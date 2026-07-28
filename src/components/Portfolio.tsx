"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

/** Feature shot — wide landscape, anchors the grid. Only this one carries a label. */
const feature = {
  src: "/images/project-sunset-sheathing.jpg",
  alt: "Custom home exterior sheathed and roofed at sunset",
  label: "Custom Build — Dried In",
};

/** Two tall shots stacked beside the feature. */
const featureSide = [
  {
    src: "/images/project-frame-dusk.jpg",
    alt: "Full frame construction with roof trusses set at dusk",
  },
  {
    src: "/images/project-jobsite.jpg",
    alt: "Kareem Builders truck and crew on an active job site",
  },
];

/** Bottom row — four portrait project shots. */
const gallery = [
  {
    src: "/images/project-zip-exterior.jpg",
    alt: "Home fully wrapped in weatherproof sheathing",
  },
  {
    src: "/images/project-covered-porch.jpg",
    alt: "Covered porch framing with exposed timber posts",
  },
  {
    src: "/images/project-foundation.jpg",
    alt: "Poured foundation forms on a new construction site",
  },
  {
    src: "/images/project-wall-framing.jpg",
    alt: "Exterior wall framing on a new custom home",
  },
];

/** Image tile. Label is optional — most tiles let the photo speak for itself. */
function Tile({
  src,
  alt,
  label,
  priority = false,
}: {
  src: string;
  alt: string;
  label?: string;
  priority?: boolean;
}) {
  return (
    <>
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        className="object-cover transition-transform duration-700 group-hover:scale-105"
      />
      {label ? (
        <>
          <div className="absolute inset-0 bg-gradient-to-t from-obsidian/85 via-obsidian/10 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6">
            <p className="font-display text-xl sm:text-2xl text-white leading-tight transition-transform duration-500 group-hover:-translate-y-1">
              {label}
            </p>
          </div>
        </>
      ) : (
        <div className="absolute inset-0 bg-obsidian/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      )}
    </>
  );
}

export default function Portfolio() {
  return (
    <section id="work" className="py-20 sm:py-24 bg-obsidian">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12 sm:mb-16 gap-8">
          <div>
            <p className="section-label mb-4">Our Work</p>
            <h2 className="font-display text-[clamp(2.5rem,5vw,4.5rem)] font-light leading-none text-white">
              Recent
              <br />
              <span className="text-gold-gradient font-semibold italic">Projects</span>
            </h2>
          </div>
          <Link
            href="#contact"
            className="group inline-flex items-center gap-2 font-body font-light text-[11px] tracking-[0.2em] uppercase text-gold/70 hover:text-gold transition-colors duration-300 self-start lg:self-auto"
          >
            Start Your Project
            <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Top block — feature + two stacked */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-px bg-white/5 mb-px">
          <div className="lg:col-span-2 group relative aspect-[4/3] overflow-hidden bg-dark-gray">
            <Tile {...feature} priority />
          </div>

          <div className="flex flex-col gap-px">
            {featureSide.map((p) => (
              <div
                key={p.src}
                className="group relative aspect-[4/3] lg:aspect-auto lg:flex-1 overflow-hidden bg-dark-gray"
              >
                <Tile {...p} />
              </div>
            ))}
          </div>
        </div>

        {/* Bottom block — four portrait tiles */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-white/5">
          {gallery.map((p) => (
            <div
              key={p.src}
              className="group relative aspect-[4/3] sm:aspect-[3/4] overflow-hidden bg-dark-gray"
            >
              <Tile {...p} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
