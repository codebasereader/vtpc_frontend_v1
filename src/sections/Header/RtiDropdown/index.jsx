import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { ChevronDown } from 'lucide-react'
import { selectLanguage } from '../../../redux/slices/localeSlice'
import { common } from '../../../language/common'
import useRtiMenu from '../useRtiMenu'

export default function RtiDropdown() {
  const language = useSelector(selectLanguage)
  const [isOpen, setIsOpen] = useState(false)
  const items = useRtiMenu()

  return (
    <div className="relative" onMouseLeave={() => setIsOpen(false)}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        onMouseEnter={() => setIsOpen(true)}
        aria-expanded={isOpen}
        className="my-1.5 flex items-center gap-1 whitespace-nowrap px-2 py-1.5 text-sm font-medium text-white/90 hover:text-white lg:px-3 lg:text-base"
      >
        {common.nav.rti[language]}
        <ChevronDown size={14} className={`transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      {isOpen && items.length > 0 && (
        <div className="absolute left-0 z-20 mt-0 w-72 rounded-lg border border-brand-divider bg-white py-2 shadow-lg">
          {items.map((link) =>
            link.external ? (
              <a
                key={link.id}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="block px-4 py-2 text-base text-brand-dark hover:bg-brand-page"
              >
                {link.label}
              </a>
            ) : (
              <Link
                key={link.id}
                to={link.href}
                onClick={() => setIsOpen(false)}
                className="block px-4 py-2 text-base text-brand-dark hover:bg-brand-page"
              >
                {link.label}
              </Link>
            )
          )}
        </div>
      )}
    </div>
  )
}
