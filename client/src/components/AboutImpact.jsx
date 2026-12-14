export default function AboutImpact({ t }) {
  const stats = [
    { value: '14 500+', title: t.stat1Title, desc: t.stat1Desc },
    { value: '48', title: t.stat2Title, desc: t.stat2Desc },
    { value: '2 400+', title: t.stat3Title, desc: t.stat3Desc },
    { value: '12', title: t.stat4Title, desc: t.stat4Desc },
  ]

  return (
    <section id="about" className="bg-transparent py-2xl md:py-section">
      <div
        id="impact"
        className="max-w-7xl mx-auto px-lg md:px-2xl grid grid-cols-1 lg:grid-cols-12 gap-2xl items-center"
      >
        <div className="lg:col-span-5 flex flex-col gap-md">
          <span className="font-label text-label-md text-sos-cyan-text">
            {t.aboutEyebrow}
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-deep-charcoal text-balance">
            {t.aboutTitle}
          </h2>
          <p className="font-body text-body-md text-muted-gray text-pretty">
            {t.aboutP1}
          </p>
          <p className="font-body text-body-md text-muted-gray text-pretty">
            {t.aboutP2}
          </p>
        </div>

        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-lg">
          {stats.map((stat) => (
            <article
              key={stat.title}
              className="bg-warm-alabaster rounded-lg border border-border-subtle p-xl flex flex-col gap-xs"
            >
              <span className="font-headline text-headline-lg text-deep-charcoal tabular-nums">
                {stat.value}
              </span>
              <h3 className="font-headline text-headline-sm text-sos-cyan-text">
                {stat.title}
              </h3>
              <p className="font-body text-body-sm text-muted-gray">{stat.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
