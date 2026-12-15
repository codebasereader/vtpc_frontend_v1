import { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import { getRtiMenus } from '../../api/rtiMenusApi'
import { selectLanguage } from '../../redux/slices/localeSlice'
import { common } from '../../language/common'
import { getBilingualTextOrEnglish } from '../../lib/bilingual'
import { safeUrl } from '../../lib/safeUrl'
import { DEFAULT_RTI_ITEMS, RTI_FALLBACK_HREF } from '../../lib/rtiDefaults'

/** Returns the RTI dropdown entries as `{ id, label, href, external }`, in the current language. */
export default function useRtiMenu() {
  const language = useSelector(selectLanguage)
  const [menus, setMenus] = useState(null)

  useEffect(() => {
    let isMounted = true
    getRtiMenus()
      .then((data) => {
        if (isMounted) setMenus(Array.isArray(data) ? data : [])
      })
      .catch(() => {
        if (isMounted) setMenus([])
      })
    return () => {
      isMounted = false
    }
  }, [])

  if (menus === null) return []

  const custom = [...menus]
    .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
    .map((item) => ({
      id: item.id,
      label: getBilingualTextOrEnglish(item.title, language),
      href: safeUrl(item.link || item.fileUrl),
    }))
    .filter((item) => item.label)
    // An entry with no link or PDF yet still shows; it opens the Downloads page.
    .map((item) => ({ ...item, external: Boolean(item.href), href: item.href || RTI_FALLBACK_HREF }))

  if (custom.length > 0) return custom

  // Nothing added in admin yet: show the standard links.
  return DEFAULT_RTI_ITEMS.map((item) => ({
    id: item.key,
    label: common.rti[item.key][language],
    href: item.link || RTI_FALLBACK_HREF,
    external: Boolean(item.link),
  }))
}
