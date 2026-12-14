export default function CtaBanner({ t, onOpenEvent }) {
  return (
    <section className="bg-transparent pb-2xl md:pb-section">
      <div className="max-w-7xl mx-auto px-lg md:px-2xl">
        <div className="bg-warm-alabaster rounded-xl border border-border-subtle p-xl md:p-3xl flex flex-col lg:flex-row items-start lg:items-center justify-between gap-xl">
          <div className="flex flex-col gap-sm max-w-2xl">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-deep-charcoal text-balance">
              {t.ctaTitle}
            </h2>
            <p className="font-body text-body-lg text-muted-gray text-pretty">
              {t.ctaDesc}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-md shrink-0">
            <button
              type="button"
              onClick={() => onOpenEvent('gala-2027')}
              className="btn-shine inline-flex items-center justify-center gap-sm px-xl py-md rounded-full bg-sos-cyan hover:bg-sos-cyan-hover text-deep-charcoal font-label text-label-lg transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sos-cyan"
            >
              <span className="font-label text-label-lg">{t.ctaPrimaryBtn}</span>
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                volunteer_activism
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
