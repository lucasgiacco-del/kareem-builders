const steps = [
  {
    num: "01",
    title: "Consultation",
    desc: "We go over your goals, site, timeline, and budget.",
  },
  {
    num: "02",
    title: "Design & Permits",
    desc: "Plans drawn, materials selected, permits secured.",
  },
  {
    num: "03",
    title: "Build",
    desc: "We break ground and keep you updated throughout.",
  },
  {
    num: "04",
    title: "Walkthrough & Handoff",
    desc: "We inspect every detail together before you take the keys.",
  },
];

export default function Process() {
  return (
    <section id="process" className="py-24 bg-obsidian relative overflow-hidden">
      {/* Background texture */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `repeating-linear-gradient(
            0deg,
            transparent,
            transparent 40px,
            rgba(201,168,76,0.5) 40px,
            rgba(201,168,76,0.5) 41px
          ), repeating-linear-gradient(
            90deg,
            transparent,
            transparent 40px,
            rgba(201,168,76,0.5) 40px,
            rgba(201,168,76,0.5) 41px
          )`,
        }}
      />

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="mb-20">
          <p className="section-label mb-4">How It Works</p>
          <h2 className="font-display text-[clamp(2.5rem,5vw,4.5rem)] font-light text-white leading-tight">
            Our
            <br />
            <span className="text-gold-gradient font-semibold italic">Process</span>
          </h2>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Vertical line */}
          <div className="hidden lg:block absolute left-[3.5rem] top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-gold/30 to-transparent" />

          <div className="flex flex-col gap-0">
            {steps.map((step, i) => (
              <div
                key={step.num}
                className="group flex items-start gap-8 lg:gap-16 py-10 border-b border-white/5 last:border-0 hover:bg-white/2 transition-colors duration-300 relative"
              >
                {/* Number badge */}
                <div className="flex-shrink-0 w-14 h-14 rounded-full border border-gold/20 group-hover:border-gold/60 flex items-center justify-center bg-charcoal group-hover:bg-dark-gray transition-all duration-300 relative z-10">
                  <span className="font-mono text-gold/60 group-hover:text-gold text-sm transition-colors duration-300">
                    {step.num}
                  </span>
                </div>

                {/* Content */}
                <div className="pt-3">
                  <h3 className="font-display text-2xl text-white/80 group-hover:text-white transition-colors duration-300 mb-2">
                    {step.title}
                  </h3>
                  <p className="font-body font-light text-white/40 text-sm leading-relaxed max-w-xl">
                    {step.desc}
                  </p>
                </div>

                {/* Step indicator line on hover */}
                <div className="hidden lg:block absolute left-0 top-0 bottom-0 w-0 bg-gold/5 group-hover:w-full transition-all duration-500 -z-0" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
