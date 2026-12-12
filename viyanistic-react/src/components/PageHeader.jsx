export default function PageHeader({ eyebrow, title, accent, subtitle }) {
  return (
    <section className="relative bg-[#080d14] py-16 sm:py-20 px-6 overflow-hidden border-b border-white/10">
      <img
        src="/images/hero-set.jpg"
        alt=""
        className="absolute inset-0 w-full h-full object-cover opacity-25"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#070b11] via-[#0b111a]/90 to-[#080d14]/80" />
      <div className="relative z-10 max-w-6xl mx-auto">
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#f2b71d]">
          {eyebrow}
        </p>
        <h1 className="mt-3 text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
          {title} {accent && <span className="text-[#f2b71d]">{accent}</span>}
        </h1>
        {subtitle && (
          <p className="mt-4 text-slate-300 text-base sm:text-lg max-w-2xl leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
