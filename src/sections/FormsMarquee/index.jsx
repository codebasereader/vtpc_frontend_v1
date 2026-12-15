import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { Megaphone, FileText } from 'lucide-react'
import { getActiveForms } from '../../api/formsApi'
import { getAnnouncements } from '../../api/announcementsApi'
import { selectLanguage } from '../../redux/slices/localeSlice'
import { forms } from '../../language/forms'
import { localText } from '../../lib/forms'
import { getBilingualTextOrEnglish } from '../../lib/bilingual'
import { safeUrl } from '../../lib/safeUrl'

/**
 * Scrolling announcement bar shown under the header menu on the home page.
 * Admin-written announcements come first (optionally with a link or PDF), then
 * one entry per ACTIVE form: its heading + a "Click here to Register" link to
 * the form page. Renders nothing when there are no active forms.
 * Mirrors the live site's blue ticker (right-to-left, slow, linear, looping).
 */
export default function FormsMarquee() {
  const language = useSelector(selectLanguage)
  const [activeForms, setActiveForms] = useState([])
  const [announcements, setAnnouncements] = useState([])

  useEffect(() => {
    let isMounted = true
    getActiveForms()
      .then((data) => {
        if (isMounted) setActiveForms(Array.isArray(data) ? data : [])
      })
      .catch(() => {
        if (isMounted) setActiveForms([])
      })
    getAnnouncements()
      .then((data) => {
        if (isMounted) setAnnouncements(Array.isArray(data) ? data : [])
      })
      .catch(() => {
        if (isMounted) setAnnouncements([])
      })
    return () => {
      isMounted = false
    }
  }, [])

  const entries = [
    ...announcements
      .filter((item) => item.isActive !== false)
      .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
      .map((item) => ({
        key: `announcement-${item.id}`,
        text: getBilingualTextOrEnglish(item.message, language),
        href: safeUrl(item.link || item.fileUrl),
        isFile: !item.link && Boolean(item.fileUrl),
      }))
      .filter((entry) => entry.text),
    ...activeForms.map((form) => ({
      key: form.id || form.slug,
      text: localText(form.title, language),
      to: `/forms/${form.slug}`,
    })),
  ]

  if (entries.length === 0) return null

  // Longer text scrolls for longer so the reading speed stays constant.
  const characters = entries.reduce((sum, entry) => sum + entry.text.length, 0)
  const duration = Math.max(20, Math.round((characters + entries.length * 24) * 0.22))

  const linkClass =
    'rounded font-semibold text-brand-gold underline underline-offset-2 hover:text-white focus-visible:outline-2 focus-visible:outline-white'

  const renderItems = (ariaHidden) =>
    entries.map((entry) => (
      <span key={entry.key} className="inline-flex items-center gap-3 pr-16">
        <Megaphone size={15} className="shrink-0 text-brand-gold" aria-hidden="true" />
        <span>{entry.text}</span>
        {entry.to && (
          <Link to={entry.to} tabIndex={ariaHidden ? -1 : undefined} className={linkClass}>
            {forms.registerLink[language] || forms.registerLink.en}
          </Link>
        )}
        {entry.href && (
          <a
            href={entry.href}
            target="_blank"
            rel="noreferrer"
            tabIndex={ariaHidden ? -1 : undefined}
            className={`${linkClass} inline-flex items-center gap-1`}
          >
            {entry.isFile && <FileText size={14} aria-hidden="true" />}
            {entry.isFile
              ? language === 'kn' ? 'PDF ವೀಕ್ಷಿಸಿ' : 'View PDF'
              : language === 'kn' ? 'ಇನ್ನಷ್ಟು ಓದಿ' : 'Read more'}
          </a>
        )}
      </span>
    ))

  return (
    <div
      role="region"
      aria-label={forms.announcements[language] || forms.announcements.en}
      className="forms-marquee group flex h-12 shrink-0 items-center overflow-hidden bg-brand-navy text-sm text-white sm:text-base"
    >
      {/* Two identical halves; the track slides left by exactly one half for a seamless loop. */}
      <div
        className="forms-marquee-track flex w-max items-center whitespace-nowrap"
        style={{ '--marquee-duration': `${duration}s` }}
      >
        <div className="flex items-center">{renderItems(false)}</div>
        <div className="flex items-center" aria-hidden="true">
          {renderItems(true)}
        </div>
      </div>
    </div>
  )
}
