import { useEffect, useState } from 'react'

const SECTION_IDS = ['home', 'events', 'about', 'impact', 'contact']

export default function Navbar({ t, lang, onToggleLang }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [activeHref, setActiveHref] = useState(() => {
    const hash = window.location.hash
    return SECTION_IDS.some((id) => `#${id}` === hash) ? hash : '#home'
  })

  useEffect(() => {
    const updateActiveOnScroll = () => {
      if (window.scrollY < 80) {
        setActiveHref('#home')
        return
      }

      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40
      ) {
        setActiveHref('#contact')
        return
      }

      const scrollSpyIds = ['home', 'events', 'about', 'contact']
      let current = '#home'
      for (const id of scrollSpyIds) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= 140) {
          current = `#${id}`
        }
      }
      setActiveHref(current)
    }

    const handleHashChange = () => {
      const hash = window.location.hash
      if (SECTION_IDS.some((id) => `#${id}` === hash)) {
        setActiveHref(hash)
      }
    }

    if (!window.location.hash) {
      updateActiveOnScroll()
    }

    window.addEventListener('scroll', updateActiveOnScroll, { passive: true })
    window.addEventListener('hashchange', handleHashChange)
    return () => {
      window.removeEventListener('scroll', updateActiveOnScroll)
      window.removeEventListener('hashchange', handleHashChange)
    }
  }, [])

  const navItems = [
    { href: '#home', label: t.navHome },
    { href: '#events', label: t.navEvents },
    { href: '#about', label: t.navAbout },
    { href: '#impact', label: t.navImpact },
    { href: '#contact', label: t.navContact },
  ]

  const handleLinkClick = (href) => {
    setActiveHref(href)
    setMobileMenuOpen(false)
  }

  return (
    <header className="sticky top-0 z-40 bg-pure-white/95 backdrop-blur-md border-b border-x border-[#E2EEF5] rounded-b-[28px] shadow-[0_10px_30px_rgba(0,45,70,0.06)] overflow-hidden">
      <div className="max-w-7xl mx-auto px-lg md:px-2xl h-20 flex items-center justify-between gap-md">
        <a
          href="#home"
          onClick={() => setActiveHref('#home')}
          className="flex items-center gap-sm shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00658D] rounded-md p-xs"
        >
          <span
            className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#F2F8FC] border border-[#DCEBF4] text-[#004A6E]"
            aria-hidden="true"
          >
            <span
              className="material-symbols-outlined text-[22px]"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              diversity_3
            </span>
          </span>
          <div className="flex flex-col">
            <span className="font-headline text-label-lg text-[#00283D] leading-tight">
              {t.brandName}
            </span>
            <span className="font-label text-label-sm text-muted-gray leading-tight">
              {t.brandSub}
            </span>
          </div>
        </a>

        {/* Luxury Pill Navigation Dock (Desktop) */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-1 p-1 rounded-full bg-[#F2F7FA] border border-[#E1ECF2]"
        >
          {navItems.map((item) => {
            const isActive = activeHref === item.href
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setActiveHref(item.href)}
                className={`inline-flex items-center gap-xs px-md py-2 rounded-full font-label text-label-md transition-all duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00658D] ${
                  isActive
                    ? 'bg-pure-white text-[#00283D] shadow-[0_2px_8px_rgba(0,45,70,0.08)]'
                    : 'text-[#526573] hover:text-[#00283D] hover:bg-white/60'
                }`}
              >
                {isActive && (
                  <span
                    className="w-1.5 h-1.5 rounded-full bg-[#FF6B4A] shrink-0"
                    aria-hidden="true"
                  />
                )}
                <span>{item.label}</span>
              </a>
            )
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-sm">
          <button
            type="button"
            onClick={onToggleLang}
            className="btn-shine-dark inline-flex items-center gap-xs px-md py-2 rounded-full bg-[#F2F7FA] hover:bg-[#E4EFF6] border border-[#E1ECF2] text-[#00283D] font-label text-label-sm transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00658D]"
            aria-label="Switch language between French and Arabic"
          >
            <span
              className="material-symbols-outlined text-[16px] text-[#00658D]"
              aria-hidden="true"
            >
              translate
            </span>
            <span>{lang === 'ar' ? 'Français' : 'العربية'}</span>
          </button>

          <a
            href="#events"
            onClick={() => setActiveHref('#events')}
            className="btn-shine hidden sm:inline-flex items-center justify-center gap-xs px-lg py-2 rounded-full bg-gradient-to-r from-[#E85335] to-[#FF6B4A] hover:from-[#D64427] hover:to-[#F05A3A] text-pure-white transition-all duration-state-change hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B4A]"
          >
            <span className="font-label text-label-md">{t.navCta}</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#F2F7FA] hover:bg-[#E4EFF6] border border-[#E1ECF2] text-[#00283D] transition-colors"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="lg:hidden bg-pure-white border-t border-[#E8F0F5] px-lg py-md">
          <nav className="flex flex-col gap-xs">
            {navItems.map((item) => {
              const isActive = activeHref === item.href
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => handleLinkClick(item.href)}
                  className={`flex items-center gap-sm px-md py-sm rounded-xl font-label text-label-lg transition-colors ${
                    isActive
                      ? 'bg-[#F2F8FC] text-[#00283D]'
                      : 'text-[#526573] hover:bg-[#F8FAFC] hover:text-[#00283D]'
                  }`}
                >
                  {isActive && (
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-[#FF6B4A] shrink-0"
                      aria-hidden="true"
                    />
                  )}
                  <span>{item.label}</span>
                </a>
              )
            })}
          </nav>
        </div>
      )}
    </header>
  )
}
