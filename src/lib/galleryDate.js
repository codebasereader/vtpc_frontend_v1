// "2026-11-14" -> "14 November 2026" (Kannada month names when the site is in Kannada).
export function formatAlbumDate(value, language) {
  if (!value) return ''
  const date = new Date(`${value}T00:00:00`)
  if (Number.isNaN(date.getTime())) return ''
  return date.toLocaleDateString(language === 'kn' ? 'kn-IN' : 'en-IN', { day: 'numeric', month: 'long', year: 'numeric' })
}
