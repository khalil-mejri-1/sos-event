import { useEffect, useRef, useState } from 'react'

export default function EventModal({ event, lang, t, onClose }) {
  const dialogRef = useRef(null)
  const [activeImage, setActiveImage] = useState(event?.image || '')
  const [submitted, setSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    guests: '1',
    volunteer: false,
  })

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (event) {
      const prevBodyOverflow = document.body.style.overflow
      const prevHtmlOverflow = document.documentElement.style.overflow
      document.body.style.overflow = 'hidden'
      document.documentElement.style.overflow = 'hidden'

      if (typeof dialog.showModal === 'function') {
        if (!dialog.open) dialog.showModal()
      } else {
        dialog.setAttribute('open', '')
      }

      return () => {
        document.body.style.overflow = prevBodyOverflow
        document.documentElement.style.overflow = prevHtmlOverflow
      }
    } else {
      if (typeof dialog.close === 'function') {
        if (dialog.open) dialog.close()
      } else {
        dialog.removeAttribute('open')
      }
    }
  }, [event])

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  const copy = event ? event[lang] : null

  return (
    <dialog
      ref={dialogRef}
      onCancel={(e) => {
        e.preventDefault()
        onClose()
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) {
          onClose()
        }
      }}
      aria-labelledby="modal-event-title"
      className="bg-pure-white text-deep-charcoal rounded-lg border border-border-subtle shadow-[0_24px_60px_rgba(35,35,35,0.2)] w-[94vw] max-w-3xl p-0 overflow-hidden m-auto"
    >
      {event && copy && (
        <div className="max-h-[90vh] overflow-y-auto flex flex-col">
          {/* Modal Cover Image */}
          <div className="relative aspect-[16/9] bg-warm-alabaster shrink-0">
            <img
              src={activeImage || event.image}
              alt={copy.title}
              className="w-full h-full object-cover"
            />
            <button
              type="button"
              onClick={onClose}
              aria-label="Fermer la fenêtre"
              className="absolute top-md right-md inline-flex items-center justify-center w-10 h-10 rounded-full bg-pure-white/95 hover:bg-pure-white text-deep-charcoal shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sos-cyan"
            >
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                close
              </span>
            </button>
            <span className="absolute bottom-md left-md inline-flex items-center px-md py-xs rounded-full bg-sos-cyan text-deep-charcoal font-label text-label-sm">
              {copy.badge}
            </span>
          </div>

          {/* Modal Content */}
          <div className="p-lg md:p-xl flex flex-col gap-lg">
            <div className="flex flex-col gap-xs">
              <h2 id="modal-event-title" className="font-headline text-headline-md text-deep-charcoal">
                {copy.title}
              </h2>
              <div className="flex flex-wrap items-center gap-md text-muted-gray font-body text-body-sm">
                <span className="inline-flex items-center gap-xs">
                  <span
                    className="material-symbols-outlined text-[16px] text-sos-cyan-text"
                    aria-hidden="true"
                  >
                    calendar_today
                  </span>
                  <span>{copy.badge.split('•')[0].trim()}</span>
                </span>
                <span className="inline-flex items-center gap-xs">
                  <span
                    className="material-symbols-outlined text-[16px] text-sos-cyan-text"
                    aria-hidden="true"
                  >
                    schedule
                  </span>
                  <span className="tabular-nums">{event.time}</span>
                </span>
                <span className="inline-flex items-center gap-xs">
                  <span
                    className="material-symbols-outlined text-[16px] text-sos-cyan-text"
                    aria-hidden="true"
                  >
                    location_on
                  </span>
                  <span>{copy.location}</span>
                </span>
              </div>
            </div>

            <p className="font-body text-body-md text-muted-gray text-pretty">
              {copy.fullDesc}
            </p>

            {/* Photo Gallery Strip */}
            <div className="flex flex-col gap-sm">
              <h3 className="font-headline text-label-lg text-deep-charcoal">
                {t.modalGalleryTitle}
              </h3>
              <div className="grid grid-cols-3 gap-sm">
                {event.gallery.map((src, idx) => (
                  <button
                    key={src + idx}
                    type="button"
                    onClick={() => setActiveImage(src)}
                    className="rounded-md overflow-hidden border border-border-subtle aspect-[4/3] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sos-cyan"
                  >
                    <img
                      src={src}
                      alt={`${copy.title} ${idx + 1}`}
                      className="w-full h-full object-cover hover:opacity-90 transition-opacity"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Event Schedule */}
            <div className="flex flex-col gap-sm">
              <h3 className="font-headline text-label-lg text-deep-charcoal">
                {t.modalScheduleTitle}
              </h3>
              <ul className="flex flex-col gap-xs bg-warm-alabaster rounded-md p-md border border-border-subtle">
                {copy.schedule.map((line) => (
                  <li
                    key={line}
                    className="font-body text-body-sm text-deep-charcoal flex items-center gap-sm"
                  >
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-sos-cyan shrink-0"
                      aria-hidden="true"
                    />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Registration Form or Confirmation */}
            {!submitted ? (
              <form
                onSubmit={handleSubmit}
                className="flex flex-col gap-md pt-md border-t border-border-subtle"
              >
                <h3 className="font-headline text-headline-sm text-deep-charcoal">
                  {t.modalRegTitle}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-md">
                  <div className="flex flex-col gap-xs">
                    <label
                      htmlFor="reg-name"
                      className="font-label text-label-sm text-deep-charcoal"
                    >
                      {t.regNameLabel}
                    </label>
                    <input
                      id="reg-name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Salma Benali"
                      className="px-md py-sm rounded-md bg-warm-alabaster border border-border-subtle text-body-md text-deep-charcoal focus:outline-none focus:border-sos-cyan focus:ring-1 focus:ring-sos-cyan"
                    />
                  </div>
                  <div className="flex flex-col gap-xs">
                    <label
                      htmlFor="reg-email"
                      className="font-label text-label-sm text-deep-charcoal"
                    >
                      {t.regEmailLabel}
                    </label>
                    <input
                      id="reg-email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="salma@exemple.org"
                      className="px-md py-sm rounded-md bg-warm-alabaster border border-border-subtle text-body-md text-deep-charcoal focus:outline-none focus:border-sos-cyan focus:ring-1 focus:ring-sos-cyan"
                    />
                  </div>
                  <div className="flex flex-col gap-xs">
                    <label
                      htmlFor="reg-phone"
                      className="font-label text-label-sm text-deep-charcoal"
                    >
                      {t.regPhoneLabel}
                    </label>
                    <input
                      id="reg-phone"
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+212 6 00 00 00 00"
                      className="px-md py-sm rounded-md bg-warm-alabaster border border-border-subtle text-body-md text-deep-charcoal focus:outline-none focus:border-sos-cyan focus:ring-1 focus:ring-sos-cyan"
                    />
                  </div>
                  <div className="flex flex-col gap-xs">
                    <label
                      htmlFor="reg-guests"
                      className="font-label text-label-sm text-deep-charcoal"
                    >
                      {t.regGuestsLabel}
                    </label>
                    <select
                      id="reg-guests"
                      value={formData.guests}
                      onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
                      className="px-md py-sm rounded-md bg-warm-alabaster border border-border-subtle text-body-md text-deep-charcoal focus:outline-none focus:border-sos-cyan focus:ring-1 focus:ring-sos-cyan"
                    >
                      <option value="1">1</option>
                      <option value="2">2</option>
                      <option value="3">3</option>
                      <option value="4">4</option>
                    </select>
                  </div>
                </div>
                <label className="inline-flex items-center gap-sm cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.volunteer}
                    onChange={(e) =>
                      setFormData({ ...formData, volunteer: e.target.checked })
                    }
                    className="rounded border-border-subtle text-sos-cyan focus:ring-sos-cyan"
                  />
                  <span className="font-body text-body-sm text-muted-gray">
                    {t.regVolunteerLabel}
                  </span>
                </label>
                <div className="flex flex-wrap items-center justify-end gap-sm pt-xs">
                  <button
                    type="button"
                    onClick={onClose}
                    className="btn-shine-dark px-lg py-sm rounded-full bg-pure-white border border-border-subtle text-deep-charcoal font-label text-label-md hover:border-deep-charcoal transition-colors"
                  >
                    <span>{t.modalCloseBtn}</span>
                  </button>
                  <button
                    type="submit"
                    className="btn-shine px-xl py-sm rounded-full bg-gradient-to-r from-[#FF6B4A] to-[#FF8652] hover:from-[#E85738] hover:to-[#F0713E] text-pure-white shadow-[0_8px_20px_rgba(255,107,74,0.3)] font-label text-label-md transition-all"
                  >
                    <span>{t.modalSubmitBtn}</span>
                  </button>
                </div>
              </form>
            ) : (
              <div className="bg-sos-cyan-tint rounded-md p-lg border border-sos-cyan flex items-center gap-md">
                <span
                  className="material-symbols-outlined text-[28px] text-sos-cyan-text"
                  aria-hidden="true"
                >
                  check_circle
                </span>
                <div className="flex flex-col gap-xs">
                  <h4 className="font-headline text-headline-sm text-deep-charcoal">
                    {t.regSuccessTitle}
                  </h4>
                  <p className="font-body text-body-sm text-deep-charcoal">
                    {t.regSuccessDesc}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </dialog>
  )
}
