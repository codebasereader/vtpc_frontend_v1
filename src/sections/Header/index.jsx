import { useCallback, useState } from 'react'
import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { ROUTES } from '../../constants/routes'
import { selectLanguage } from '../../redux/slices/localeSlice'
import { common } from '../../language/common'
import LeaderCard from './LeaderStrip'
import useLeaders from './useLeaders'
import NavBar from './NavBar'
import MobileNavPanel from './MobileNavPanel'

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const language = useSelector(selectLanguage)
  const leaders = useLeaders()
  const closeMobileMenu = useCallback(() => setIsMobileMenuOpen(false), [])

  return (
    <header className="bg-white shadow-sm">
      <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:p-2">
        {common.header.skipToContent[language]}
      </a>

      {/* Thin gold-to-red rule across the very top. */}
      <div className="h-1 bg-gradient-to-r from-brand-gold to-brand-primary" aria-hidden="true" />

      <div className="grid grid-cols-2 items-start gap-x-4 gap-y-4 px-4 py-4 md:px-8 lg:grid-cols-[auto_minmax(0,1fr)_auto] lg:items-center lg:gap-4">
        {/* Middle: emblem, title and VTPC logo. First on small screens; hugs the left leader on desktop. */}
        <Link
          to={ROUTES.HOME}
          className="order-first col-span-2 flex items-center justify-center gap-3 sm:gap-4 lg:order-none lg:col-span-1 lg:col-start-2 lg:row-start-1 lg:justify-start lg:pl-2 2xl:justify-center 2xl:gap-8"
        >
          <img src="/assets/GOK%20LOGO%201.png" alt="Government of Karnataka" className="h-12 w-12 shrink-0 object-contain sm:h-16 sm:w-16 xl:h-[4.5rem] xl:w-[4.5rem] 2xl:h-24 2xl:w-24" />
          <span className="min-w-0 text-center">
            {/* Single line at every width: the font scales with the viewport on small screens. */}
            <span
              className="block whitespace-nowrap text-[clamp(0.65rem,3.3vw,1.25rem)] font-bold leading-tight text-brand-navy sm:text-[1.65rem] xl:text-[1.7rem] min-[1440px]:text-[1.9rem] 2xl:text-[2.3rem]"
              style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
            >
              {common.header.orgTitle[language]}
            </span>
            {/* The "VTPC" lettering is cut from the logo itself so the font and colour match it exactly. */}
            <span className="mt-1.5 flex justify-center">
              <img
                src="/assets/vtpc-wordmark.png"
                alt="VTPC"
                className="h-6 w-auto object-contain sm:h-8 2xl:h-10"
              />
            </span>
          </span>
          <img src="/assets/Logo.png" alt="VTPC Karnataka" className="hidden h-10 shrink-0 object-contain sm:block xl:h-12 2xl:h-16" />
        </Link>

        {/* Left: first leader. */}
        <div className="lg:col-start-1 lg:row-start-1">
          <LeaderCard leader={leaders[0]} />
        </div>

        {/* Right: second leader. */}
        <div className="flex justify-end lg:col-start-3 lg:row-start-1">
          <LeaderCard leader={leaders[1]} />
        </div>
      </div>

      <NavBar isMobileMenuOpen={isMobileMenuOpen} onToggleMobileMenu={() => setIsMobileMenuOpen(true)} />

      <MobileNavPanel isOpen={isMobileMenuOpen} onNavigate={closeMobileMenu} />
    </header>
  )
}
