import { useEffect, useState } from 'react'
import { eventsData } from '../data/events'

function getTimeRemaining(targetTimestamp) {
  const diff = Math.max(0, targetTimestamp - Date.now())
  return {
    days: String(Math.floor(diff / (1000 * 60 * 60 * 24))).padStart(2, '0'),
    hours: String(Math.floor((diff / (1000 * 60 * 60)) % 24)).padStart(2, '0'),
    mins: String(Math.floor((diff / (1000 * 60)) % 60)).padStart(2, '0'),
    secs: String(Math.floor((diff / 1000) % 60)).padStart(2, '0'),
  }
}

const TARGET_DATE = new Date('2027-01-24T19:30:00Z').getTime()

export default function EventsSection({ t, lang, onOpenEvent }) {
  const [currentFilter, setCurrentFilter] = useState('all')
  const [countdown, setCountdown] = useState(() => getTimeRemaining(TARGET_DATE))

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown(getTimeRemaining(TARGET_DATE))
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  const filters = [
    { key: 'all', label: t.filterAll },
    { key: 'upcoming', label: t.filterUpcoming },
    { key: 'gala', label: t.filterGala },
    { key: 'workshop', label: t.filterWorkshop },
    { key: 'past', label: t.filterPast },
  ]

  const filteredEvents = eventsData.filter((ev) => {
    if (currentFilter === 'all') return true
    if (currentFilter === 'upcoming') return ev.status === 'upcoming'
    if (currentFilter === 'past') return ev.status === 'past'
    return ev.category === currentFilter
  })

  const arrowIcon = lang === 'ar' ? 'arrow_back' : 'arrow_forward'

  return (
    <section id="events" className="px-sm sm:px-lg md:px-2xl">
      <div className="relative overflow-hidden rounded-[32px] bg-gradient-to-br from-[#0077A8] via-[#009BD6] to-[#29BDF2] py-2xl md:py-section shadow-[0_24px_60px_rgba(0,119,168,0.18)]">
        {/* Decorative ambient glows for depth */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 -right-32 w-96 h-96 rounded-full bg-[#8AE3FF]/35 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-32 -left-32 w-[28rem] h-[28rem] rounded-full bg-[#005B82]/30 blur-3xl"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-lg md:px-2xl flex flex-col gap-2xl">
        {/* Section Header + Filter Pills */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-lg">
          <div className="flex flex-col gap-sm max-w-2xl">
            <span className="inline-flex items-center self-start px-md py-xs rounded-full bg-white/15 border border-white/25 backdrop-blur-sm font-label text-label-sm text-pure-white">
              {t.eventsEyebrow}
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-pure-white text-balance">
              {t.eventsHeading}
            </h2>
            <p className="font-body text-body-md text-white/90 text-pretty">
              {t.eventsSubheading}
            </p>
          </div>

          <div className="max-w-full overflow-x-auto shrink-0">
            <div
              role="tablist"
              aria-label="Filtrer les événements"
              className="inline-flex items-center flex-nowrap gap-1 p-1.5 rounded-full bg-[#00577A]/35 backdrop-blur-xl border border-white/25"
            >
              {filters.map((filter) => {
                const active = currentFilter === filter.key
                return (
                  <button
                    key={filter.key}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setCurrentFilter(filter.key)}
                    className={`inline-flex items-center gap-xs whitespace-nowrap px-lg py-2.5 rounded-full font-label text-label-md tracking-[0.01em] transition-all duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 ${
                      active
                        ? 'btn-shine-dark bg-pure-white text-[#005B82]'
                        : 'btn-shine text-white/85 hover:text-pure-white hover:bg-white/15'
                    }`}
                  >
                    {active && (
                      <span
                        className="w-1.5 h-1.5 rounded-full bg-[#FF6B4A] shrink-0"
                        aria-hidden="true"
                      />
                    )}
                    <span>{filter.label}</span>
                  </button>
                )
              })}
            </div>
          </div>
        </div>

        {/* Featured Upcoming Event Banner */}
        <article className="bg-pure-white rounded-xl border border-white/20 shadow-[0_24px_60px_rgba(0,25,45,0.28)] overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-6 relative min-h-[280px] bg-[#E4F3FF]">
            <img
              src="https://lh3.googleusercontent.com/aida/ALJJyrD9cHv9g5bXbJmCyVQne2t36jqfwBQSerU2W2RruXHb9nRpu3Ai4xzkiPMW-sznDzgKyvMAk1pfaDPw9L17Rcqc0VpomZOorCAzdwasEePDOCTxwNj-3jENgeiO3I1eGW5YQFHGCz0zZWHHyJ6jX5sis4iz0dpIuKmfBkqtFKXHW-E2rKzme4w4-c9h6JzKRQFA2c-IdiGtpOShv0hpbyx_KyMCH9CkjmEgsIpvZi1VwTc2eQKPeYjRqZyDBKA"
              alt="Gala Annuel de l'Espoir & Solidarité SOS"
              className="w-full h-full object-cover"
            />
            <span className="absolute top-lg left-lg inline-flex items-center gap-xs px-md py-xs rounded-full bg-[#FF6B4A] text-pure-white shadow-md font-label text-label-sm">
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                star
              </span>
              <span>{t.featuredBadge}</span>
            </span>
          </div>

          <div className="lg:col-span-6 p-xl md:p-2xl flex flex-col justify-between gap-lg">
            <div className="flex flex-col gap-md">
              <div className="flex flex-wrap items-center gap-sm text-[#004A6E] font-label text-label-sm">
                <span className="inline-flex items-center gap-xs px-md py-1.5 rounded-full bg-[#F2F8FC] border border-[#DCEBF4]">
                  <span
                    className="material-symbols-outlined text-[16px] text-[#FF6B4A]"
                    aria-hidden="true"
                  >
                    location_on
                  </span>
                  <span>{t.featuredLocation}</span>
                </span>
                <span className="inline-flex items-center gap-xs px-md py-1.5 rounded-full bg-[#F2F8FC] border border-[#DCEBF4] tabular-nums">
                  <span
                    className="material-symbols-outlined text-[16px] text-[#00658D]"
                    aria-hidden="true"
                  >
                    schedule
                  </span>
                  <span>19:30 – 23:00</span>
                </span>
              </div>

              <h3 className="font-headline text-headline-md md:text-[28px] md:leading-[36px] text-[#004A6E] text-balance">
                {t.featuredTitle}
              </h3>

              <p className="font-body text-body-md text-muted-gray text-pretty leading-relaxed">
                {t.featuredDesc}
              </p>

              {/* Luxury Countdown Timer */}
              <div className="grid grid-cols-4 gap-sm pt-xs">
                {[
                  { value: countdown.days, label: t.cdDays },
                  { value: countdown.hours, label: t.cdHours },
                  { value: countdown.mins, label: t.cdMins },
                  { value: countdown.secs, label: t.cdSecs },
                ].map((unit, idx) => (
                  <div
                    key={unit.label}
                    className="relative overflow-hidden rounded-lg bg-gradient-to-b from-[#0077A8] to-[#005B82] p-md text-center border border-[#009BD6]/50"
                  >
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/35 to-transparent"
                    />
                    <span
                      className={`block font-headline text-[24px] sm:text-[28px] leading-tight font-bold tabular-nums ${
                        idx === 3 ? 'text-[#FFB5A3]' : 'text-pure-white'
                      }`}
                    >
                      {unit.value}
                    </span>
                    <span className="mt-1 block font-label text-[11px] uppercase tracking-[0.1em] text-[#BAE8FF]">
                      {unit.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-md pt-sm">
              <button
                type="button"
                onClick={() => onOpenEvent('gala-2027')}
                className="btn-shine group/cta inline-flex items-center gap-md pl-2 pr-lg py-2 rounded-full bg-gradient-to-r from-[#E85335] to-[#FF6B4A] hover:from-[#D64427] hover:to-[#F05A3A] text-pure-white transition-all duration-state-change hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B4A]"
              >
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/20">
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    event_available
                  </span>
                </span>
                <span className="font-label text-label-lg tracking-[0.01em]">
                  {t.featuredCta}
                </span>
                <span
                  className="material-symbols-outlined text-[18px] transition-transform duration-state-change group-hover/cta:translate-x-0.5"
                  aria-hidden="true"
                >
                  {arrowIcon}
                </span>
              </button>
            </div>
          </div>
        </article>

        {/* 3-Column Responsive Events Grid */}
        {filteredEvents.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-lg items-stretch">
            {filteredEvents.map((ev) => {
              const copy = ev[lang]
              return (
                <article
                  key={ev.id}
                  className="group bg-pure-white rounded-xl border border-white/20 overflow-hidden shadow-[0_16px_40px_rgba(0,25,45,0.20)] hover:shadow-[0_24px_50px_rgba(0,25,45,0.32)] hover:-translate-y-1.5 transition-all duration-card-lift ease-card-lift flex flex-col justify-between h-full"
                >
                  <div className="relative aspect-[4/3] bg-[#E4F3FF] overflow-hidden">
                    <img
                      src={ev.image}
                      alt={copy.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-card-lift ease-card-lift"
                    />
                    <span className="absolute top-md left-md inline-flex items-center px-md py-xs rounded-full bg-[#006B96]/85 backdrop-blur-md text-pure-white border border-white/20 font-label text-label-sm">
                      {copy.badge}
                    </span>
                  </div>
                  <div className="p-lg flex flex-col gap-sm flex-1">
                    <header className="flex flex-col gap-xs">
                      <h3 className="font-headline text-headline-sm text-deep-charcoal text-balance">
                        {copy.title}
                      </h3>
                      <p className="font-body text-body-sm text-muted-gray flex items-center gap-xs tabular-nums">
                        <span
                          className="material-symbols-outlined text-[16px] text-[#00658D]"
                          aria-hidden="true"
                        >
                          location_on
                        </span>
                        <span>
                          {copy.location} • {ev.time}
                        </span>
                      </p>
                    </header>
                    <p className="font-body text-body-md text-muted-gray line-clamp-2">
                      {copy.summary}
                    </p>
                  </div>
                  <footer className="px-lg pb-lg pt-xs">
                    <button
                      type="button"
                      onClick={() => onOpenEvent(ev.id)}
                      className="btn-shine inline-flex items-center justify-between w-full px-lg py-sm rounded-full bg-[#FFF2EE] hover:bg-[#FF6B4A] text-[#C83E21] hover:text-pure-white font-label text-label-md transition-all duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B4A]"
                    >
                      <span>{t.cardAction}</span>
                      <span
                        className="material-symbols-outlined text-[18px]"
                        aria-hidden="true"
                      >
                        {arrowIcon}
                      </span>
                    </button>
                  </footer>
                </article>
              )
            })}
          </div>
        ) : (
          <div className="bg-white/10 backdrop-blur-sm rounded-xl border border-white/20 p-2xl text-center">
            <p className="font-body text-body-md text-pure-white">{t.eventsEmpty}</p>
          </div>
        )}
        </div>
      </div>
    </section>
  )
}
