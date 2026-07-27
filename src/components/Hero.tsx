"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const el = headingRef.current;
    if (!el) return;
    el.style.opacity = "0";
    el.style.transform = "translateY(40px)";
    setTimeout(() => {
      el.style.transition = "opacity 1s ease, transform 1s ease";
      el.style.opacity = "1";
      el.style.transform = "translateY(0)";
    }, 200);
  }, []);

  return (
    <section id="home" className="relative w-full h-screen min-h-[700px] flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/images/house-sunset.png"
          alt="Kareem Builders luxury home at sunset"
          fill
          priority
          className="object-cover object-center"
          quality={95}
        />
        {/* Dark overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-r from-obsidian/90 via-obsidian/60 to-obsidian/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian/70 via-transparent to-obsidian/30" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full pt-20">
        <div className="max-w-2xl">
          {/* Eyebrow */}
          <p
            className="section-label mb-6 opacity-0"
            style={{ animation: "fadeUp 0.8s ease 0.3s forwards" }}
          >
            New Construction &amp; Renovation · Commercial &amp; Residential
          </p>

          {/* Heading */}
          <h1
            ref={headingRef}
            className="font-display leading-none mb-6"
          >
            <span className="block text-[clamp(3.5rem,8vw,7rem)] font-light text-white tracking-tight">
              Custom
            </span>
            <span className="block text-[clamp(3.5rem,8vw,7rem)] font-light text-white tracking-tight">
              Designer
            </span>
            <span className="block text-[clamp(3.5rem,8vw,7rem)] font-semibold text-gold-gradient tracking-tight italic">
              Homes
            </span>
          </h1>

          {/* Description */}
          <p
            className="font-body font-light text-white/60 text-base leading-relaxed max-w-md mb-10 opacity-0"
            style={{ animation: "fadeUp 0.8s ease 0.7s forwards" }}
          >
            We specialize in custom designer homes — handling everything from foundation
            and framing to high-end trim carpentry and finishes.
          </p>

          {/* CTAs */}
          <div
            className="flex items-center gap-5 opacity-0"
            style={{ animation: "fadeUp 0.8s ease 0.9s forwards" }}
          >
            <Link
              href="#work"
              className="group inline-flex items-center gap-3 bg-gold hover:bg-gold-light text-obsidian font-body font-medium text-[11px] tracking-[0.2em] uppercase px-8 py-4 transition-all duration-300"
            >
              View Our Work
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="#contact"
              className="inline-flex items-center gap-3 border border-white/30 hover:border-gold/60 text-white/80 hover:text-gold font-body font-light text-[11px] tracking-[0.2em] uppercase px-8 py-4 transition-all duration-300"
            >
              Get a Quote
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom fade to dark */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-obsidian to-transparent" />

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
        <div className="w-px h-12 bg-gradient-to-b from-transparent to-gold/60 animate-pulse" />
      </div>
    </section>
  );
}
