import { useEffect, useState } from 'react'
import AboutImpact from './components/AboutImpact'
import CtaBanner from './components/CtaBanner'
import EventModal from './components/EventModal'
import EventsSection from './components/EventsSection'
import Footer from './components/Footer'
import Hero from './components/Hero'
import Navbar from './components/Navbar'
import { eventsData } from './data/events'
import { i18n } from './data/i18n'

export function App() {
  const [lang, setLang] = useState('fr')
  const [selectedEventId, setSelectedEventId] = useState(null)

  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'
  }, [lang])

  const t = i18n[lang]
  const selectedEvent = selectedEventId
    ? eventsData.find((ev) => ev.id === selectedEventId) || eventsData[0]
    : null

  const handleToggleLang = () => {
    setLang((prev) => (prev === 'fr' ? 'ar' : 'fr'))
  }

  return (
    <div
      className={`relative min-h-screen bg-pure-white bg-dot-pattern text-deep-charcoal antialiased selection:bg-sos-cyan-tint selection:text-deep-charcoal ${
        lang === 'ar' ? 'font-arabic' : 'font-body'
      }`}
    >
      {/* Shared top ambient glow behind Navbar and Hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 right-0 w-[34rem] h-[34rem] rounded-full bg-[#E4F3FF]/65 blur-3xl -z-0"
      />
      <Navbar t={t} lang={lang} onToggleLang={handleToggleLang} />

      <main>
        <Hero t={t} />
        <EventsSection t={t} lang={lang} onOpenEvent={setSelectedEventId} />
        <AboutImpact t={t} />
        <CtaBanner t={t} onOpenEvent={setSelectedEventId} />
      </main>

      <Footer t={t} />

      <EventModal
        key={selectedEvent?.id ?? 'closed'}
        event={selectedEvent}
        lang={lang}
        t={t}
        onClose={() => setSelectedEventId(null)}
      />
    </div>
  )
}

export default App
