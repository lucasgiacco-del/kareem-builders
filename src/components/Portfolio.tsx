"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const projects = [
  {
    src: "/images/house-front.png",
    alt: "Custom home front elevation",
    label: "Custom Build",
  },
  {
    src: "/images/house-sunset.png",
    alt: "Custom home at dusk",
    label: "Custom Build",
  },
  {
    src: "/images/house-back.png",
    alt: "Custom home rear elevation",
    label: "Custom Build",
  },
  {
    src: "/images/house-construction.png",
    alt: "Framing in progress",
    label: "Framing In Progress",
  },
];

export default function Portfolio() {
  return (
    <section id="work" className="py-24 bg-obsidian">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 gap-8">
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

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/5">
          {/* Large feature image */}
          <div className="lg:col-span-2 group relative aspect-[4/3] overflow-hidden bg-dark-gray">
            <Image
              src={projects[0].src}
              alt={projects[0].alt}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-obsidian/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="absolute bottom-0 left-0 p-6 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
              <p className="font-display text-xl text-white">{projects[0].label}</p>
            </div>
          </div>

          {/* Right column — stacked */}
          <div className="flex flex-col gap-px">
            {[projects[1], projects[2]].map((p) => (
              <div key={p.src} className="group relative aspect-square overflow-hidden bg-dark-gray">
                <Image
                  src={p.src}
                  alt={p.alt}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute bottom-0 left-0 p-5 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                  <p className="font-display text-lg text-white">{p.label}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom full-width */}
          <div className="lg:col-span-3 group relative h-80 overflow-hidden bg-dark-gray">
            <Image
              src={projects[3].src}
              alt={projects[3].alt}
              fill
              className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-obsidian/70 via-obsidian/20 to-transparent" />
            <div className="absolute inset-0 flex items-center px-10">
              <p className="font-display text-3xl text-white">{projects[3].label}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
