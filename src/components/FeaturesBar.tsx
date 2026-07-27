import { Home, Hammer, Building2, MapPin } from "lucide-react";

const features = [
  {
    icon: Home,
    title: "Custom Designer Homes",
    desc: "Our specialty.",
  },
  {
    icon: Hammer,
    title: "New Construction & Renovation",
    desc: "Ground-up or full remodel.",
  },
  {
    icon: Building2,
    title: "Commercial & Residential",
    desc: "Both, start to finish.",
  },
  {
    icon: MapPin,
    title: "NY · NJ · CT · PA · NE · KS",
    desc: "Six states served.",
  },
];

export default function FeaturesBar() {
  return (
    <section className="bg-dark-gray border-t border-b border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 lg:grid-cols-4">
          {features.map((f, i) => (
            <div
              key={f.title}
              className={`group flex items-center gap-5 px-8 py-8 hover:bg-mid-gray transition-colors duration-300 ${
                i < features.length - 1 ? "border-r border-white/5" : ""
              }`}
            >
              <div className="flex-shrink-0 w-10 h-10 border border-gold/30 group-hover:border-gold/60 flex items-center justify-center transition-colors duration-300">
                <f.icon size={18} className="text-gold/60 group-hover:text-gold transition-colors duration-300" />
              </div>
              <div>
                <div className="font-body font-medium text-white/90 text-sm tracking-wider uppercase text-[11px] mb-1">
                  {f.title}
                </div>
                <div className="font-body font-light text-white/40 text-sm">
                  {f.desc}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
