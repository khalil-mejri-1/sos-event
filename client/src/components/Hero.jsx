import { useState } from 'react'
import heroImage from '../assets/hero-solidarity.jpg'

export default function Hero({ t }) {
  const [imgError, setImgError] = useState(false)

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-transparent py-2xl md:py-section"
    >
      {/* Subtle ambient background accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 w-[34rem] h-[34rem] rounded-full bg-[#E4F3FF]/65 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 w-[26rem] h-[26rem] rounded-full bg-[#FFF2EE]/80 blur-3xl"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-lg md:px-2xl grid grid-cols-1 lg:grid-cols-12 gap-xl lg:gap-2xl items-center">
        {/* Left Editorial Column */}
        <div className="lg:col-span-6 flex flex-col gap-lg">
          <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-[#004C99] text-balance">
            {t.heroTitle}
          </h1>

          <p className="font-body text-body-lg text-muted-gray text-pretty max-w-prose leading-relaxed">
            {t.heroSubtitle}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-md pt-xs max-w-xl">
            <a
              href="#events"
              className="group relative overflow-hidden inline-flex items-center justify-center gap-sm w-full h-[54px] px-lg rounded-full bg-gradient-to-r from-[#0077D6] to-[#0099FF] hover:from-[#0062B3] hover:to-[#0084E0] text-pure-white whitespace-nowrap transition-all duration-state-change hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0099FF]"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 bg-gradient-to-r from-transparent via-white/35 to-transparent -skew-x-12 -translate-x-full group-hover:translate-x-[380%] transition-transform duration-700 ease-out"
              />
              <span className="relative z-10 font-label text-label-lg">{t.heroPrimaryBtn}</span>
              <span className="relative z-10 inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#FF6B4A] text-pure-white shrink-0 transition-transform duration-state-change group-hover:translate-y-0.5">
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  arrow_downward
                </span>
              </span>
            </a>

            <a
              href="#about"
              className="group relative overflow-hidden inline-flex items-center justify-center gap-sm w-full h-[54px] px-lg rounded-full bg-pure-white border border-[#D5E4ED] hover:border-[#0099FF] hover:bg-[#F0F8FF] text-[#0066CC] whitespace-nowrap transition-all duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0099FF]"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 bg-gradient-to-r from-transparent via-[#00aeef]/25 to-transparent -skew-x-12 -translate-x-full group-hover:translate-x-[380%] transition-transform duration-700 ease-out"
              />
              <span className="relative z-10 font-label text-label-lg">{t.heroSecondaryBtn}</span>
            </a>
          </div>

          {/* Minimalist SOS Events Trust Strip */}
          <div className="grid grid-cols-3 gap-md pt-md mt-xs border-t border-[#E8F0F5] max-w-lg">
            <div className="flex flex-col">
              <span className="font-headline text-headline-sm text-[#0077D6] tabular-nums">
                48
              </span>
              <span className="font-body text-body-sm text-muted-gray line-clamp-1">
                {t.stat2Title}
              </span>
            </div>
            <div className="flex flex-col border-s border-[#E8F0F5] ps-md">
              <span className="font-headline text-headline-sm text-[#0077D6] tabular-nums">
                2 400+
              </span>
              <span className="font-body text-body-sm text-muted-gray line-clamp-1">
                {t.stat3Title}
              </span>
            </div>
            <div className="flex flex-col border-s border-[#E8F0F5] ps-md">
              <span className="font-headline text-headline-sm text-[#FF6B4A] tabular-nums">
                12
              </span>
              <span className="font-body text-body-sm text-muted-gray line-clamp-1">
                {t.stat4Title}
              </span>
            </div>
          </div>
        </div>

        {/* Right Creative Layered Visual */}
        <div className="lg:col-span-6 relative">
          {/* Offset decorative backdrop */}
          <div
            aria-hidden="true"
            className="hidden sm:block absolute -bottom-4 -right-4 w-full h-full rounded-[28px] bg-gradient-to-br from-[#0077D6] via-[#0099FF] to-[#33B5FF] opacity-20"
          />

          <div className="relative rounded-[24px] overflow-hidden border border-[#DCEBF4] shadow-[0_24px_60px_rgba(0,119,214,0.14)] bg-gradient-to-br from-[#0077D6] via-[#0099FF] to-[#33B5FF]">
            {!imgError ? (
              <img
                src={heroImage}
                alt="Enfants, familles et bénévoles souriants dans un village SOS"
                onError={() => setImgError(true)}
                className="w-full aspect-[16/10] object-cover"
              />
            ) : (
              <div className="relative w-full aspect-[16/10] flex flex-col items-center justify-center p-xl text-center overflow-hidden">
                <div
                  aria-hidden="true"
                  className="absolute -top-16 -right-16 w-64 h-64 rounded-full bg-[#00aeef]/25 blur-2xl"
                />
                <div
                  aria-hidden="true"
                  className="absolute -bottom-16 -left-16 w-64 h-64 rounded-full bg-[#FF6B4A]/20 blur-2xl"
                />
                <span className="relative inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-white/15 backdrop-blur-md border border-white/25 text-pure-white mb-md">
                  <span
                    className="material-symbols-outlined text-[34px]"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                    aria-hidden="true"
                  >
                    diversity_3
                  </span>
                </span>
                <p className="relative font-headline text-headline-md text-pure-white">
                  {t.brandName}
                </p>
                <p className="relative font-body text-body-sm text-[#BAE8FF] mt-1">
                  {t.brandSub}
                </p>
              </div>
            )}
          </div>

          {/* Floating Glassmorphic Highlight Card */}
          <div className="hidden sm:flex items-center gap-md absolute -bottom-5 left-6 bg-pure-white/95 backdrop-blur-md rounded-2xl px-lg py-md border border-[#DCEBF4] shadow-[0_16px_40px_rgba(0,35,55,0.14)]">
            <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#FFF2EE] text-[#FF6B4A] shrink-0">
              <span
                className="material-symbols-outlined text-[20px]"
                style={{ fontVariationSettings: "'FILL' 1" }}
                aria-hidden="true"
              >
                volunteer_activism
              </span>
            </span>
            <div className="flex flex-col">
              <span className="font-headline text-label-md text-[#00283D]">
                {t.featuredBadge}
              </span>
              <span className="font-body text-body-sm text-muted-gray">
                {t.featuredLocation}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
