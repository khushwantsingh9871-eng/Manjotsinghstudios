import React, { useContext, useEffect, useState } from 'react'
import top from '../avif/Intero/top.avif'
import arow from '../avif/Intero/arowright.avif'
import overlayarow from '../avif/Intero/element.avif'
import anmol from '../avif/Intero/anmol.avif'
import insta from '../avif/Last/instagram.avif'
import Contact from './Contact'

import UserContext from '../context/userContext'
import { usePortfolio } from '../context/PortfolioContext'

// import { sanityClient } from '../lib/sanity'
// import imageUrlBuilder from '@sanity/image-url'

// // link to image
// const builder = imageUrlBuilder(sanityClient)
// function urlFor(source) {
//   return builder.image(source)
// }
import { urlFor } from '../lib/sanity'

const SPOTIFY_URL =
  'https://open.spotify.com/artist/4fYkJEH7XCcWDuESnLBL6V?si=pU9PGywrQvWCSoAK0Tgbxw'

function SpotifyIcon({ className = 'w-4 h-4' }) {
  return (
    <svg className={`${className} text-[#e5e4e4]`} fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm4.59 14.42a.62.62 0 0 1-.86.21c-2.35-1.44-5.31-1.76-8.8-.96a.62.62 0 1 1-.28-1.22c3.82-.87 7.1-.5 9.73 1.11a.62.62 0 0 1 .21.86Zm1.22-2.72a.78.78 0 0 1-1.07.26c-2.69-1.65-6.79-2.13-9.97-1.17a.78.78 0 0 1-.45-1.49c3.63-1.1 8.14-.57 11.23 1.33a.78.78 0 0 1 .26 1.07Zm.11-2.83C14.7 8.95 9.38 8.77 6.3 9.71a.93.93 0 1 1-.54-1.79c3.54-1.07 9.41-.87 13.12 1.33a.94.94 0 0 1-.96 1.62Z" />
    </svg>
  )
}

const INSTAGRAM_URL = 'https://www.instagram.com/manjotsinghstudios/'

const NAV_ITEMS = [
  { num: '01', label: 'About', subtitle: 'Story & Background', targetId: 'about-section' },
  { num: '02', label: 'Services', subtitle: 'Production, Mixing & Audio', targetId: 'parts' },
  { num: '03', label: 'Projects', subtitle: 'Selected Studio Works', targetId: 'project' },
  { num: '04', label: 'Coaching', subtitle: 'Mentorship & Training', targetId: 'coaching' },
  { num: '05', label: 'Contact', subtitle: 'Direct Inquiry', targetId: null },
]

function Intero() {
  const { setOpenContact } = useContext(UserContext)
  const { data, loading, error } = usePortfolio()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileMenuOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  

  const siteSettings = data.siteSettings

  const handleNavAction = (item) => {
    setMobileMenuOpen(false)
    if (item.targetId) {
      document.getElementById(item.targetId)?.scrollIntoView({ behavior: 'smooth' })
      return
    }
    setOpenContact(true)
  }

  return (
    <div id="intero" className="overflow-hidden w-full  relative">
      <Contact />

      {/* Bottom-right floating action stack: Spotify (lg+) + Back to Top */}
      <div className="fixed z-30 bottom-4 right-4 xl:bottom-6 xl:right-6 2xl:bottom-8 2xl:right-8 flex flex-col items-center gap-3 xl:gap-3.5">
        {/* <a
          href={SPOTIFY_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Listen on Spotify"
          title="Listen on Spotify"
          className="hidden lg:flex w-12 h-12 xl:w-14 xl:h-14 2xl:w-16 2xl:h-16 rounded-full border border-white/30 bg-black/65 backdrop-blur-md hover:border-[#1DB954] hover:bg-black/85 items-center justify-center shadow-lg shadow-black/40 transition-all duration-300 active:scale-95"
        >
          <SpotifyIcon className="w-5 h-5 xl:w-6 xl:h-6 2xl:w-7 2xl:h-7" />
        </a> */}

        <button
          type="button"
          aria-label="Scroll to top"
          title="Back to top"
          onClick={() => {
            document.getElementById('intero')?.scrollIntoView({ behavior: 'smooth' })
          }}
          className="w-11 h-11 sm:w-12 sm:h-12 xl:w-14 xl:h-14 2xl:w-16 2xl:h-16 rounded-full border border-white/30 bg-black/65 backdrop-blur-md text-white hover:border-white hover:bg-white hover:text-black flex items-center justify-center shadow-lg shadow-black/40 transition-all duration-300 active:scale-95"
        >
          <svg
            className="w-5 h-5 xl:w-6 xl:h-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2.2}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7" />
          </svg>
        </button>
      </div>

      <div className="relative flex h-[600px] sm:h-[700px] md:min-h-[80vh] lg:min-h-screen w-full items-center justify-center bg-cover bg-center">
        {/* Background layers */}
        <img
          className="absolute top-0 left-0 h-full w-full  object-cover"
          src={urlFor(siteSettings.backgroundImage)}
          alt=""
          
          fetchPriority="high"
        />

        <img
          className="absolute top-0 bg-[#00000034] left-0 h-full w-full object-cover"
          src={top}
          alt=""
        />

        <img
          className="absolute top-0 left-0 bg-[#00000034] h-full w-full object-cover max-lg:hidden"
          src={overlayarow}
          alt=""
        />

        {/* Click-away Backdrop when Menu Popup is Open */}
        {mobileMenuOpen && (
          <div
            aria-hidden="true"
            onClick={() => setMobileMenuOpen(false)}
            className="fixed inset-0 z-30 bg-black/55 backdrop-blur-[2px] transition-opacity"
          />
        )}

        {/* Fixed Seamless Top Navbar blended into gradient */}
        <header className="fixed top-0 inset-x-0 z-40 bg-gradient-to-b from-black/90 via-black/50 to-transparent">
          <div className="px-4 sm:px-6 pt-3.5 pb-6 flex items-center justify-between gap-3">
            {/* Brand Logo */}
            <button
              type="button"
              aria-label="Back to top"
              onClick={() => {
                setMobileMenuOpen(false)
                document.getElementById('intero')?.scrollIntoView({ behavior: 'smooth' })
              }}
              className="flex items-center shrink-0 focus:outline-none"
            >
              <img
                className="w-32 xs:w-36 sm:w-44 object-contain opacity-95"
                src={anmol}
                alt="Manjot Singh Studios"
              />
            </button>

            {/* Right Actions: Spotify + Instagram + Menu Toggle */}
            <div className="flex items-center gap-2">
              <a
                href={SPOTIFY_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Spotify"
                className="w-9 h-9 rounded-full border border-white/40 bg-black/25 backdrop-blur-xs hover:bg-white/15 flex items-center justify-center transition-colors"
              >
                <SpotifyIcon className="w-4 h-4" />
              </a>

              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 rounded-full border border-white/40 bg-black/25 backdrop-blur-xs hover:bg-white/15 flex items-center justify-center transition-colors"
              >
                <img className="w-4 h-4 object-contain" src={insta} alt="" />
              </a>

              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                aria-expanded={mobileMenuOpen}
                aria-label="Toggle navigation menu"
                className={`w-9 h-9 rounded-full border flex items-center justify-center transition-all duration-300 active:scale-95 ${
                  mobileMenuOpen
                    ? 'bg-white text-black border-white'
                    : 'bg-black/25 text-white border-white/40 backdrop-blur-xs hover:bg-white/15'
                }`}
              >
                {mobileMenuOpen ? (
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                ) : (
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 7h16M4 12h16M4 17h16" />
                  </svg>
                )}
              </button>
            </div>
          </div>

          {/* Studio Editorial Menu Popup */}
          <div
            className={`grid transition-all duration-300 ease-out ${
              mobileMenuOpen
                ? 'grid-rows-[1fr] opacity-100 -mt-2 pb-4'
                : 'grid-rows-[0fr] opacity-0 pointer-events-none'
            }`}
          >
            <div className="overflow-hidden px-4 sm:px-6">
              <div className="w-full sm:ml-auto sm:w-[350px] md:w-[370px] rounded-3xl bg-zinc-950/90 backdrop-blur-2xl border border-white/15 p-4 shadow-[0_24px_60px_rgba(0,0,0,0.85)] space-y-3">
                {/* Popup Header */}
                <div className="flex items-center justify-between px-1 pb-2 border-b border-white/10">
                  <span className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.24em] text-white/60">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    Navigation
                  </span>
                  <span className="text-[11px] font-medium tracking-wider text-white/50">
                    @manjotsinghstudios
                  </span>
                </div>

                {/* Editorial Section Links */}
                <nav aria-label="Menu navigation" className="space-y-1.5">
                  {NAV_ITEMS.filter((item) => item.targetId !== null).map((item) => (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => handleNavAction(item)}
                      className="group w-full flex items-center justify-between px-3.5 py-2.5 rounded-2xl border border-white/10 bg-white/[0.03] hover:bg-white/[0.1] hover:border-white/30 transition-all duration-200 active:scale-[0.98] text-left"
                    >
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-[11px] text-white/40 group-hover:text-white/80 transition-colors">
                          {item.num}
                        </span>
                        <div>
                          <span className="block text-sm font-medium tracking-wide text-white">
                            {item.label}
                          </span>
                          <span className="block text-[11px] text-white/45 group-hover:text-white/65 transition-colors">
                            {item.subtitle}
                          </span>
                        </div>
                      </div>
                      <svg
                        className="w-4 h-4 text-white/35 group-hover:text-white group-hover:translate-x-1 transition-all duration-200"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                      </svg>
                    </button>
                  ))}
                </nav>

                {/* Primary Contact CTA & Quick Social Footer */}
                <div className="pt-2 border-t border-white/10 space-y-2.5">
                  <button
                    type="button"
                    onClick={() => handleNavAction(NAV_ITEMS[NAV_ITEMS.length - 1])}
                    className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-2xl bg-white text-black hover:bg-white/90 text-xs font-bold uppercase tracking-[0.16em] transition-all active:scale-[0.98]"
                  >
                    <span>Contact Now</span>
                    {/* <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.4}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg> */}
                  </button>

                  <div className="flex items-center justify-between px-1 text-[11px] text-white/55">
                    <a
                      href={SPOTIFY_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 hover:text-[#1DB954] transition-colors"
                    >
                      <SpotifyIcon className="w-3.5 h-3.5" />
                      <span>Spotify</span>
                    </a>
                    <a
                      href={INSTAGRAM_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                    >
                      <img className="w-3.5 h-3.5 object-contain" src={insta} alt="" />
                      <span>Instagram</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Main content */}
        <div
          className="
            relative
            flex
            min-h-screen
            w-[92%]
            flex-col
            justify-center
            pt-24
            pb-12

            md:w-[90%]

            lg:flex-row
            lg:items-center
            lg:justify-between
            lg:gap-8
            lg:py-10

            xl:w-[88%]
            xl:max-w-[1440px]
            xl:mx-auto
            xl:gap-10
            xl:py-12

            2xl:max-w-[1640px]
            2xl:gap-16

            3xl:max-w-[1920px]
            3xl:gap-24
          "
        >
          {/* Mobile & Tablet Hero Titles (< lg) */}
          <div className="lg:hidden flex flex-col items-center text-center mb-6 sm:mb-8">
            <h1 className="text-[44px] xs:text-[56px] sm:text-[72px] md:text-[84px] leading-[0.95] font-semibold italic text-white">
              Production
            </h1>
            <div className="mt-2 flex items-center justify-center gap-2.5 xs:gap-3 sm:gap-5">
              <img
                className="h-8 w-8 xs:h-10 xs:w-10 sm:h-12 sm:w-12 md:h-14 md:w-14 object-contain"
                src={arow}
                alt=""
              />
              <h2 className="whitespace-nowrap font-serif text-[38px] xs:text-[48px] sm:text-[64px] md:text-[76px] leading-none text-white">
                Portfolio
              </h2>
            </div>
          </div>

          {/* Desktop Left section (lg+) */}
          <div
            className="
              relative
              hidden
              w-full
              flex-1
              min-w-0
              flex-col
              justify-center
              lg:flex
              lg:gap-4
              xl:gap-6
              2xl:gap-8
              3xl:gap-10
            "
          >
            {/* Brand mark */}
            <img
              className="
              hidden
                w-[220px]
                object-contain
                lg:w-[240px]
                xl:w-[290px]
                2xl:w-[340px]
                3xl:w-[400px]
              "
              src={anmol}
              alt=""
            />

            {/* Production */}
            <h1
              className="
                leading-[0.95]
                font-semibold
                italic
                text-white
                lg:text-[112px]
                xl:text-[138px]
                2xl:text-[168px]
                3xl:text-[205px]
              "
            >
              Production
            </h1>

            {/* Portfolio */}
            <div
              className="
                flex
                items-center
                lg:gap-6
                lg:pl-[64px]

                xl:gap-8
                xl:pl-[96px]

                2xl:gap-10
                2xl:pl-[130px]

                3xl:gap-12
                3xl:pl-[165px]
              "
            >
              <img
                className="
                  object-contain
                  shrink-0
                  lg:h-20
                  lg:w-20
                  xl:h-24
                  xl:w-24
                  2xl:h-28
                  2xl:w-28
                  3xl:h-36
                  3xl:w-36
                "
                src={arow}
                alt=""
              />

              <h1
                className="
                  whitespace-nowrap
                  font-serif
                  leading-[0.95]
                  text-white
                  lg:text-[98px]
                  xl:text-[122px]
                  2xl:text-[148px]
                  3xl:text-[180px]
                "
              >
                Portfolio
              </h1>
            </div>
          </div>

          {/* Right navigation */}
          <div
            className="
              z-10
              flex
              w-full
              flex-col
              items-center
              gap-3
              sm:gap-4
              md:gap-5
              
              lg:mt-12     
              lg:w-[270px]
              
              lg:items-end
              lg:gap-12
              lg:pr-6

              xl:w-[290px]
              xl:gap-12
              xl:pr-4

              2xl:w-[320px]
              2xl:gap-12
              2xl:pr-0

              3xl:w-[360px]
              3xl:gap-16
            "
          >
            {NAV_ITEMS.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => handleNavAction(item)}
                className="
                  w-full
                  max-w-[260px]
                  rounded-full
                  border-2
                  border-white/90
                  bg-black/55
                  backdrop-blur-sm
                  px-5
                  py-2
                  text-center
                  text-base
                  text-white
                  transition
                  duration-300
                  hover:bg-white
                  hover:text-black
                  active:scale-[0.98]

                  sm:text-lg

                  md:py-2.5
                  md:text-xl


                  xl:max-w-[280px]
                  xl:py-3

                  2xl:max-w-[310px]
                  2xl:py-3.5
                  2xl:text-2xl

                  3xl:max-w-[350px]
                  3xl:py-4
                  3xl:text-[26px]
                "
              >
                {item.label}
              </button>
            ))}

            <p
              className="
                mt-1
                w-full
                max-w-[260px]
                rounded-full
                border
                border-white/15
                bg-black/45
                backdrop-blur-sm
                px-5
                py-2
                text-center
                text-sm
                text-white

                sm:text-base

                md:text-lg

                xl:max-w-[280px]

                2xl:max-w-[310px]
                2xl:py-2.5
                2xl:text-xl

                3xl:max-w-[350px]
                3xl:py-3
                3xl:text-2xl
              "
            >
              @manjotsinghstudios
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Intero