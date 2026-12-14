import { useState } from 'react'

export default function Footer({ t }) {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleNewsletterSubmit = (e) => {
    e.preventDefault()
    setSubscribed(true)
    setEmail('')
  }

  return (
    <footer id="contact" className="bg-pure-white border-t border-border-subtle py-2xl">
      <div className="max-w-7xl mx-auto px-lg md:px-2xl grid grid-cols-1 md:grid-cols-12 gap-xl">
        <div className="md:col-span-4 flex flex-col gap-md">
          <div className="flex items-center gap-sm">
            <span
              className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-sos-cyan-tint text-sos-cyan-text"
              aria-hidden="true"
            >
              <span
                className="material-symbols-outlined text-[20px]"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                diversity_3
              </span>
            </span>
            <span className="font-headline text-headline-sm text-deep-charcoal">
              {t.brandName}
            </span>
          </div>
          <p className="font-body text-body-sm text-muted-gray max-w-xs">
            {t.footerDesc}
          </p>
          <div className="flex items-center gap-sm pt-xs">
            <a
              href="#contact"
              aria-label="Instagram"
              className="w-9 h-9 rounded-full bg-warm-alabaster hover:bg-border-subtle inline-flex items-center justify-center text-deep-charcoal transition-colors"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3Z" />
              </svg>
            </a>
            <a
              href="#contact"
              aria-label="LinkedIn"
              className="w-9 h-9 rounded-full bg-warm-alabaster hover:bg-border-subtle inline-flex items-center justify-center text-deep-charcoal transition-colors"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
              </svg>
            </a>
          </div>
        </div>

        <div className="md:col-span-2 flex flex-col gap-sm">
          <h3 className="font-headline text-label-lg text-deep-charcoal">
            {t.footerLinksTitle}
          </h3>
          <a href="#home" className="font-body text-body-sm text-muted-gray hover:text-deep-charcoal">
            {t.navHome}
          </a>
          <a href="#events" className="font-body text-body-sm text-muted-gray hover:text-deep-charcoal">
            {t.navEvents}
          </a>
          <a href="#about" className="font-body text-body-sm text-muted-gray hover:text-deep-charcoal">
            {t.navAbout}
          </a>
          <a href="#impact" className="font-body text-body-sm text-muted-gray hover:text-deep-charcoal">
            {t.navImpact}
          </a>
        </div>

        <div className="md:col-span-3 flex flex-col gap-sm">
          <h3 className="font-headline text-label-lg text-deep-charcoal">
            {t.footerContactTitle}
          </h3>
          <p className="font-body text-body-sm text-muted-gray">events@sos-villages.org</p>
          <p className="font-body text-body-sm text-muted-gray tabular-nums">+212 5 22 48 19 00</p>
          <p className="font-body text-body-sm text-muted-gray">{t.footerAddress}</p>
        </div>

        <div className="md:col-span-3 flex flex-col gap-sm">
          <h3 className="font-headline text-label-lg text-deep-charcoal">
            {t.newsletterTitle}
          </h3>
          <p className="font-body text-body-sm text-muted-gray">{t.newsletterDesc}</p>
          <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-xs pt-xs">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="votre@email.com"
              aria-label="Adresse e-mail pour les alertes"
              className="flex-1 px-md py-sm rounded-full bg-warm-alabaster border border-border-subtle text-body-sm text-deep-charcoal focus:outline-none focus:border-sos-cyan focus:ring-1 focus:ring-sos-cyan"
            />
            <button
              type="submit"
              className="btn-shine px-lg py-sm rounded-full bg-sos-cyan hover:bg-sos-cyan-hover text-deep-charcoal font-label text-label-sm transition-colors duration-state-change shrink-0"
            >
              <span>{t.newsletterBtn}</span>
            </button>
          </form>
          {subscribed && (
            <p className="font-body text-body-sm text-sos-cyan-text">
              {t.newsletterSuccess}
            </p>
          )}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-lg md:px-2xl mt-xl pt-lg border-t border-border-subtle flex flex-col sm:flex-row items-center justify-between gap-sm text-muted-gray font-body text-body-sm">
        <span>{t.footerCopy}</span>
        <span>{t.footerTag}</span>
      </div>
    </footer>
  )
}
