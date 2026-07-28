"use client";

import { useState } from "react";
import Image from "next/image";
import { Phone, Mail, MapPin } from "lucide-react";

const PHONE_DISPLAY = "(516) 800-1390";
const PHONE_HREF = "tel:+15168001390";
const EMAIL = "kareembuilderscorp@gmail.com";

// Free key from https://web3forms.com — submissions email straight to EMAIL above.
const WEB3FORMS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

type Status = "idle" | "sending" | "sent" | "error";

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    // No key configured yet — fall back to opening the visitor's mail client.
    if (!WEB3FORMS_KEY) {
      const body = [
        `Name: ${data.get("first_name")} ${data.get("last_name")}`,
        `Email: ${data.get("email")}`,
        `Phone: ${data.get("phone")}`,
        "",
        `${data.get("message")}`,
      ].join("\n");
      window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(
        "Quote request from website"
      )}&body=${encodeURIComponent(body)}`;
      return;
    }

    setStatus("sending");
    data.append("access_key", WEB3FORMS_KEY);
    data.append("subject", "New quote request — kareembuilders.com");

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: data,
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  const inputClass =
    "w-full bg-mid-gray border border-white/10 focus:border-gold/40 text-white/80 font-body font-light text-sm px-4 py-3 outline-none transition-colors duration-300 placeholder:text-white/20";
  const labelClass =
    "font-body font-light text-white/30 text-[10px] tracking-[0.2em] uppercase block mb-2";

  return (
    <section id="contact" className="relative bg-obsidian py-24 overflow-hidden">
      {/* Background image with strong overlay */}
      <div className="absolute inset-0">
        <Image
          src="/images/project-sunset-sheathing.jpg"
          alt=""
          fill
          className="object-cover opacity-10"
        />
        <div className="absolute inset-0 bg-obsidian/80" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
          {/* Left — Info */}
          <div>
            <p className="section-label mb-4">Get in Touch</p>
            <h2 className="font-display text-[clamp(2.5rem,5vw,4rem)] font-light text-white leading-tight mb-8">
              Let&apos;s Build
              <br />
              <span className="text-gold-gradient font-semibold italic">
                Your Dream Home
              </span>
            </h2>
            <p className="font-body font-light text-white/50 leading-relaxed mb-10 max-w-md">
              Whether you have detailed plans or just an idea, give us a call or send
              over the details.
            </p>

            {/* Primary CTAs — work with zero setup */}
            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <a
                href={PHONE_HREF}
                className="inline-flex items-center justify-center gap-3 bg-gold hover:bg-gold-light text-obsidian font-body font-medium text-[11px] tracking-[0.2em] uppercase px-8 py-4 transition-colors duration-300"
              >
                <Phone size={14} />
                Call {PHONE_DISPLAY}
              </a>
              <a
                href={`mailto:${EMAIL}`}
                className="inline-flex items-center justify-center gap-3 border border-white/30 hover:border-gold/60 text-white/80 hover:text-gold font-body font-light text-[11px] tracking-[0.2em] uppercase px-8 py-4 transition-all duration-300"
              >
                <Mail size={14} />
                Email Us
              </a>
            </div>

            <div className="flex flex-col gap-6">
              <div className="flex items-center gap-4 group">
                <div className="w-10 h-10 shrink-0 border border-gold/20 flex items-center justify-center group-hover:border-gold/50 transition-colors">
                  <Phone size={15} className="text-gold/50" />
                </div>
                <div>
                  <p className={labelClass + " mb-1"}>Phone</p>
                  <a
                    href={PHONE_HREF}
                    className="font-body text-white/70 hover:text-gold transition-colors text-sm"
                  >
                    {PHONE_DISPLAY}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4 group">
                <div className="w-10 h-10 shrink-0 border border-gold/20 flex items-center justify-center group-hover:border-gold/50 transition-colors">
                  <Mail size={15} className="text-gold/50" />
                </div>
                <div>
                  <p className={labelClass + " mb-1"}>Email</p>
                  <a
                    href={`mailto:${EMAIL}`}
                    className="font-body text-white/70 hover:text-gold transition-colors text-sm break-all"
                  >
                    {EMAIL}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4 group">
                <div className="w-10 h-10 shrink-0 border border-gold/20 flex items-center justify-center group-hover:border-gold/50 transition-colors">
                  <MapPin size={15} className="text-gold/50" />
                </div>
                <div>
                  <p className={labelClass + " mb-1"}>Service Areas</p>
                  <p className="font-body text-white/70 text-sm leading-relaxed">
                    New York · New Jersey · Connecticut
                    <br />
                    Pennsylvania · Nebraska · Kansas · Colorado
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right — Form */}
          <div className="bg-dark-gray/80 backdrop-blur-sm border border-white/5 p-10">
            <h3 className="font-display text-2xl text-white mb-8 font-light">
              Request a Free Quote
            </h3>

            {status === "sent" ? (
              <div className="py-12 text-center">
                <p className="font-display text-2xl text-gold mb-3">Thank you.</p>
                <p className="font-body font-light text-white/50 text-sm">
                  We received your request and will be in touch shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="first_name" className={labelClass}>
                      First Name
                    </label>
                    <input
                      id="first_name"
                      name="first_name"
                      type="text"
                      required
                      placeholder="John"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="last_name" className={labelClass}>
                      Last Name
                    </label>
                    <input
                      id="last_name"
                      name="last_name"
                      type="text"
                      placeholder="Smith"
                      className={inputClass}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className={labelClass}>
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="john@email.com"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="phone" className={labelClass}>
                    Phone
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    placeholder="(000) 000-0000"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="message" className={labelClass}>
                    Tell Us About Your Project
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    required
                    placeholder="I'm looking to build a custom home on..."
                    className={inputClass + " resize-none"}
                  />
                </div>

                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="w-full bg-gold hover:bg-gold-light disabled:opacity-50 text-obsidian font-body font-medium text-[11px] tracking-[0.2em] uppercase py-4 transition-colors duration-300 mt-2"
                >
                  {status === "sending" ? "Sending…" : "Send Message"}
                </button>

                {status === "error" && (
                  <p className="font-body font-light text-red-400/80 text-xs text-center">
                    Something went wrong. Please call {PHONE_DISPLAY} or email us
                    directly.
                  </p>
                )}
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
