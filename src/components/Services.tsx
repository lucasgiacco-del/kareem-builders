const categories = [
  "New Construction & Renovation",
  "Commercial & Residential",
];

const specialties = [
  "New Construction",
  "Renovation",
  "Extensions",
  "Additions",
  "Bathrooms",
  "Kitchens",
  "Framing",
  "Roofing",
  "Siding",
  "Windows",
  "Doors",
  "Flooring",
  "High-End Trim Carpentry",
  "Decks",
  "Patios",
  "Foundation",
  "Masonry",
  "Landscaping & Pavers",
  "Driveways",
  "Pergolas",
  "Painting",
  "House Lighting",
  "Excavation & Demolition",
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-dark-gray">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="section-label mb-4">What We Do</p>
          <h2 className="font-display text-[clamp(2.5rem,5vw,4.5rem)] font-light text-white leading-tight">
            What We
            <br />
            <span className="text-gold-gradient font-semibold italic">Specialize In</span>
          </h2>
          <div className="gold-divider w-24 mx-auto mt-8" />
        </div>

        {/* Headline categories */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-14">
          {categories.map((cat) => (
            <span
              key={cat}
              className="inline-flex items-center justify-center border border-gold px-6 py-3 font-body font-medium text-gold text-[11px] tracking-[0.2em] uppercase text-center"
            >
              {cat}
            </span>
          ))}
        </div>

        {/* Specialty tags */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {specialties.map((item) => (
            <div
              key={item}
              className="border border-gold/20 px-4 py-3 text-center font-body font-medium text-white/90 tracking-wider uppercase text-[11px] transition-colors duration-300 hover:border-gold/50 hover:text-gold hover:bg-mid-gray"
            >
              {item}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
