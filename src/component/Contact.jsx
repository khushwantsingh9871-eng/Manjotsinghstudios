import { useContext, useEffect } from 'react'
import UserContext from '../context/userContext.jsx'

function Contact() {
  const { openContact, setOpenContact } = useContext(UserContext)

  const methods = [
    {
      type: 'Whatsapp',
      logo: (
        <i
          className="fa-brands fa-whatsapp text-2xl text-green-500 group-hover:scale-110 transition-transform duration-200"
          aria-hidden="true"
        />
      ),
    },
    {
      type: 'Instagram',
      logo: (
        <i
          className="fa-brands fa-instagram text-2xl instagram-gradient group-hover:scale-110 transition-transform duration-200"
          aria-hidden="true"
        />
      ),
    },
  ]

  useEffect(() => {
    if (!openContact) return

    const scrollY = window.scrollY
    document.body.style.position = 'fixed'
    document.body.style.top = `-${scrollY}px`
    document.body.style.width = '100%'

    const onKeyDown = (e) => {
      if (e.key === 'Escape') setOpenContact(false)
    }
    window.addEventListener('keydown', onKeyDown)

    return () => {
      window.removeEventListener('keydown', onKeyDown)
      document.body.style.position = ''
      document.body.style.top = ''
      document.body.style.width = ''
      window.scrollTo(0, scrollY)
    }
  }, [openContact, setOpenContact])

  const handleMethodClick = (type) => {
    if (type === 'Instagram') {
      window.open(
        'https://ig.me/m/manjotsinghstudios',
        '_blank',
        'noopener,noreferrer'
      )
    } else if (type === 'Whatsapp') {
      const message = 'Hi, I visited your website and want to know more.'
      window.open(
        `https://wa.me/+918556041153?text=${encodeURIComponent(message)}`,
        '_blank',
        'noopener,noreferrer'
      )
    }
  }

  return (
    <div className="text-white">
      {openContact && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="contact-popup-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-md p-4"
          onClick={() => setOpenContact(false)}
        >
          <div
            className="popup-scrollbar relative w-full max-w-md sm:max-w-lg max-h-[85vh] overflow-y-auto rounded-3xl bg-zinc-950/90 backdrop-blur-2xl border border-white/15 p-6 sm:p-7 text-white shadow-[0_24px_60px_rgba(0,0,0,0.85)]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Subtle ambient highlight */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-3xl bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.08)_0%,transparent_65%)]"
            />

            {/* Header */}
            <div className="relative flex items-center justify-between pb-4 border-b border-white/10">
              <h2
                id="contact-popup-title"
                className="text-xl sm:text-2xl font-bold tracking-tight text-white"
              >
                Contact Now
              </h2>
              <button
                type="button"
                aria-label="Close contact popup"
                onClick={() => setOpenContact(false)}
                className="w-9 h-9 rounded-full border border-white/20 bg-white/[0.04] text-white/80 hover:bg-white hover:text-black hover:border-white flex items-center justify-center transition-all duration-200 active:scale-95"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2.2}
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Contact Options */}
            <div className="relative mt-5 space-y-3">
              {methods.map(({ type, logo }) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => handleMethodClick(type)}
                  className="group w-full flex items-center justify-between px-4 py-3.5 sm:py-4 rounded-2xl border border-white/10 bg-white/[0.03] hover:bg-white/[0.09] hover:border-white/30 transition-all duration-200 active:scale-[0.98] text-left"
                >
                  <div className="flex items-center gap-3.5">
                    <span className="w-11 h-11 rounded-full border border-white/15 bg-black/50 group-hover:border-white/30 flex items-center justify-center shrink-0 transition-colors">
                      {logo}
                    </span>
                    <span className="text-base sm:text-lg font-medium tracking-wide text-white">
                      {type}
                    </span>
                  </div>

                  <svg
                    className="w-4 h-4 text-white/35 group-hover:text-white group-hover:translate-x-1 transition-all duration-200 shrink-0"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                    aria-hidden="true"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Contact
