const BRANDS = ['Stylo', 'TechVibe', 'HomeNest', 'GlowUp', 'FitLife', 'KidzJoy', 'CraftRoot', 'EcoWare'];

export default function BrandMarquee() {
  return (
    <section
      className="w-full overflow-hidden flex items-center"
      style={{ height: 120, backgroundColor: 'var(--surface)' }}
    >
      <div className="animate-marquee flex items-center whitespace-nowrap">
        {[...BRANDS, ...BRANDS].map((name, i) => (
          <div
            key={i}
            className="flex-shrink-0 px-12 md:px-16 transition-opacity duration-300 hover:opacity-100"
            style={{ opacity: 0.5 }}
          >
            <span
              className="font-display text-2xl md:text-3xl tracking-tight"
              style={{ color: 'var(--text-primary)' }}
            >
              {name}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
