import React, { useContext } from 'react'
import anmol from '../avif/Intero/anmol.avif'
import overlay from '../avif/Parts/overlay.avif'
import insta from '../avif/Last/instagram.avif'
import UserContext from '../context/userContext'

const SPOTIFY_URL =
  'https://open.spotify.com/artist/4fYkJEH7XCcWDuESnLBL6V?si=pU9PGywrQvWCSoAK0Tgbxw'
const INSTAGRAM_URL = 'https://www.instagram.com/manjotsinghstudios/'
const WHATSAPP_URL =
  'https://wa.me/+918556041153?text=' +
  encodeURIComponent('Hi, I visited your website and want to know more.')
const EMAIL_ADDRESS = 'productionsanmol@gmail.com'

const NAV_LINKS = [
  { num: '01', label: 'Home', targetId: 'intero' },
  { num: '02', label: 'About', targetId: 'about-section' },
  { num: '03', label: 'Services', targetId: 'parts' },
  { num: '04', label: 'Projects', targetId: 'project' },
  { num: '05', label: 'Coaching', targetId: 'coaching' },
]

const SERVICES = [
  { label: 'Film & Background Score', targetId: 'parts' },
  { label: 'Music Production & Arranging', targetId: 'parts' },
  { label: 'Dolby Atmos & Stereo Mastering', targetId: 'parts' },
  { label: 'Sound Design & Foley', targetId: 'parts' },
  { label: '1-on-1 Audio Mentorship', targetId: 'coaching' },
]

const MINI_WAVEFORM = [
  'h-2.5',
  'h-4',
  'h-6',
  'h-3.5',
  'h-5',
  'h-3',
]

function SpotifyIcon({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm4.59 14.42a.62.62 0 0 1-.86.21c-2.35-1.44-5.31-1.76-8.8-.96a.62.62 0 1 1-.28-1.22c3.82-.87 7.1-.5 9.73 1.11a.62.62 0 0 1 .21.86Zm1.22-2.72a.78.78 0 0 1-1.07.26c-2.69-1.65-6.79-2.13-9.97-1.17a.78.78 0 0 1-.45-1.49c3.63-1.1 8.14-.57 11.23 1.33a.78.78 0 0 1 .26 1.07Zm.11-2.83C14.7 8.95 9.38 8.77 6.3 9.71a.93.93 0 1 1-.54-1.79c3.54-1.07 9.41-.87 13.12 1.33a.94.94 0 0 1-.96 1.62Z" />
    </svg>
  )
}

function Footer() {
  const { setOpenContact } = useContext(UserContext)
  const currentYear = new Date().getFullYear()

  const scrollToSection = (targetId) => {
    document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className="relative w-full overflow-hidden bg-zinc-950 text-white border-t border-white/10">
      {/* Background texture matching portfolio sections */}
      <img
        src={overlay}
        alt=""
        loading="lazy"
        decoding="async"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-35"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_center,rgba(255,255,255,0.08)_0%,rgba(0,0,0,0.4)_45%,rgba(0,0,0,0.92)_100%)]"
      />

      <div className="relative z-10 mx-auto w-[92%] md:w-[90%] xl:w-[88%] max-w-[1440px] 2xl:max-w-[1640px] pt-10 sm:pt-14 lg:pt-16 pb-8">
        {/* Top Studio CTA Banner */}
        <div className="rounded-3xl border border-white/15 bg-white/[0.03] backdrop-blur-2xl p-6 sm:p-8 lg:p-10 shadow-[0_24px_60px_rgba(0,0,0,0.65)] flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/50 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.24em] text-white/75">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Available for Commissions
              </span>

              {/* Subtle equalizer motif */}
              <div aria-hidden="true" className="hidden xs:flex items-center gap-1 h-5">
                {MINI_WAVEFORM.map((height, idx) => (
                  <span
                    key={idx}
                    style={{ animationDelay: `${idx * 140}ms` }}
                    className={`w-[2.5px] ${height} rounded-full bg-gradient-to-t from-white/25 to-white/80 animate-studio-wave`}
                  />
                ))}
              </div>
            </div>

            <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.08]">
              <span className="italic font-semibold">Let&apos;s Craft </span>
              <span className="font-serif font-normal text-white/95">Your Next Sound.</span>
            </h2>

            <p className="text-xs sm:text-sm md:text-base text-white/60 leading-relaxed">
              From evocative film scores and custom music production to Dolby Atmos mixing and
              1-on-1 studio mentorship — reach out to start a conversation.
            </p>
          </div>

          <div className="flex flex-col xs:flex-row items-stretch xs:items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setOpenContact(true)}
              className="inline-flex items-center justify-center gap-2.5 rounded-full bg-white text-black px-6 py-3 text-xs sm:text-sm font-bold uppercase tracking-[0.16em] hover:bg-white/90 transition-all duration-300 active:scale-95"
            >
              <span>Book a Session</span>
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.2}
                aria-hidden="true"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </button>

            
          </div>
        </div>

        {/* Main Footer Grid */}
        <div className="mt-10 sm:mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 pb-10 border-b border-white/10">
          {/* Brand Column */}
          <div className="sm:col-span-2 lg:col-span-4 space-y-4">
            <button
              type="button"
              onClick={() => scrollToSection('intero')}
              aria-label="Back to top of Manjot Singh Studios"
              className="inline-block focus:outline-none group"
            >
              <img
                src={anmol}
                alt="Manjot Singh Studios"
                loading="lazy"
                decoding="async"
                className="w-36 sm:w-44 object-contain opacity-95 group-hover:opacity-100 transition-opacity"
              />
            </button>

            <p className="text-xs sm:text-sm text-white/55 leading-relaxed max-w-sm">
              Audio Production Specialist, Film Composer, Music Producer, and Mix Engineer based in
              Tricity — Chandigarh, Mohali.
            </p>

            {/* Social Action Pills */}
            <div className="flex items-center gap-2.5 pt-1">
              <a
                href={SPOTIFY_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Listen on Spotify"
                title="Spotify"
                className="w-10 h-10 rounded-full border border-white/25 bg-white/[0.04] hover:border-[#1DB954] hover:bg-white/10 text-white/85 hover:text-[#1DB954] flex items-center justify-center transition-all duration-300 active:scale-95"
              >
                <SpotifyIcon className="w-4 h-4" />
              </a>

              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow on Instagram"
                title="Instagram"
                className="w-10 h-10 rounded-full border border-white/25 bg-white/[0.04] hover:border-white hover:bg-white/15 flex items-center justify-center transition-all duration-300 active:scale-95"
              >
                <img src={insta} alt="" className="w-4 h-4 object-contain" />
              </a>

              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat on WhatsApp"
                title="WhatsApp"
                className="w-10 h-10 rounded-full border border-white/25 bg-white/[0.04] hover:border-green-400 hover:bg-white/10 text-white/85 hover:text-green-400 flex items-center justify-center transition-all duration-300 active:scale-95"
              >
                <i className="fa-brands fa-whatsapp text-base" aria-hidden="true" />
              </a>

              
            </div>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.24em] text-white/45">
              Navigation
            </h3>
            <ul className="space-y-2.5">
              {NAV_LINKS.map((item) => (
                <li key={item.label}>
                  <button
                    type="button"
                    onClick={() => scrollToSection(item.targetId)}
                    className="group inline-flex items-center gap-2.5 text-sm text-white/70 hover:text-white transition-colors"
                  >
                    <span className="font-mono text-[11px] text-white/35 group-hover:text-white/80 transition-colors">
                      {item.num}
                    </span>
                    <span className="group-hover:translate-x-0.5 transition-transform duration-200">
                      {item.label}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Column */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.24em] text-white/45">
              Disciplines
            </h3>
            <ul className="space-y-2.5">
              {SERVICES.map((service) => (
                <li key={service.label}>
                  <button
                    type="button"
                    onClick={() => scrollToSection(service.targetId)}
                    className="group inline-flex items-center gap-2 text-left text-sm text-white/70 hover:text-white transition-colors"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-white/30 group-hover:bg-[#cafcd8] transition-colors shrink-0" />
                    <span>{service.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact Column */}
          <div className="sm:col-span-2 lg:col-span-3 space-y-4">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.24em] text-white/45">
              Studio Contact
            </h3>
            <div className="space-y-2.5 text-sm">
              <a
                href={`mailto:${EMAIL_ADDRESS}`}
                className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5 text-white/80 hover:text-white hover:border-white/30 hover:bg-white/[0.07] transition-all"
              >
                <i className="fa-regular fa-envelope text-white/50" aria-hidden="true" />
                <span className="truncate text-xs sm:text-sm">{EMAIL_ADDRESS}</span>
              </a>

              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5 text-white/80 hover:text-white hover:border-white/30 hover:bg-white/[0.07] transition-all"
              >
                <i className="fa-brands fa-whatsapp text-green-400/80" aria-hidden="true" />
                <span className="text-xs sm:text-sm">+91 85560 41153</span>
              </a>

              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5 text-white/80 hover:text-white hover:border-white/30 hover:bg-white/[0.07] transition-all"
              >
                <i className="fa-brands fa-instagram instagram-gradient text-sm" aria-hidden="true" />
                <span className="text-xs sm:text-sm">@manjotsinghstudios</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar (extra right padding clears the fixed back-to-top button) */}
        <div className="pt-6 pr-14 sm:pr-20 xl:pr-24 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[11px] sm:text-xs text-white/45">
          <p>&copy; {currentYear} Manjot Singh Studios. All rights reserved.</p>

          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-white/40">
            <span>&bull; Chandigarh &bull; Mohali &bull; Zirkpur</span>
            
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
