interface PageBannerProps {
  kicker: string;
  title: string;
  subtitle: string;
}

export function PageBanner({ kicker, title, subtitle }: PageBannerProps) {
  return (
    <section className="bg-navy text-white hero-grid-pattern border-b border-white/10">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10 py-16 lg:py-22">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-light">
          {kicker}
        </p>
        <h1 className="mt-4 font-display text-4xl sm:text-5xl font-medium tracking-tight leading-[1.08] max-w-3xl headline-balance animate-rise">
          {title}
        </h1>
        <p className="mt-5 text-base sm:text-lg leading-relaxed text-slate-300 max-w-2xl animate-rise-delay">
          {subtitle}
        </p>
      </div>
    </section>
  );
}
