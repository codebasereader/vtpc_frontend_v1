import { useEffect } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { gallery as t } from '../../../language/gallery'
import { getBilingualTextOrEnglish } from '../../../lib/bilingual'

const buttonClass = 'absolute flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-brand-navy-dark shadow hover:bg-white'

export default function Lightbox({ photos, index, onChange, onClose, language }) {
  const photo = photos[index]
  const count = photos.length
  const caption = getBilingualTextOrEnglish(photo.caption, language)

  useEffect(() => {
    function handleKey(event) {
      if (event.key === 'Escape') onClose()
      if (event.key === 'ArrowRight') onChange((index + 1) % count)
      if (event.key === 'ArrowLeft') onChange((index - 1 + count) % count)
    }
    document.addEventListener('keydown', handleKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', handleKey)
      document.body.style.overflow = ''
    }
  }, [index, count, onChange, onClose])

  const step = (event, by) => {
    event.stopPropagation()
    onChange((index + by + count) % count)
  }

  return (
    <div role="dialog" aria-modal="true" onClick={onClose} className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/90 p-4">
      <button type="button" onClick={onClose} aria-label={t.close[language]} className={`${buttonClass} top-4 right-4`}>
        <X size={20} aria-hidden="true" />
      </button>
      <img src={photo.url} alt={caption} onClick={(event) => event.stopPropagation()} className="max-h-[82vh] max-w-full object-contain" />
      <p className="mt-3 text-center text-sm text-white/85">
        {caption && `${caption} · `}
        {index + 1} / {count}
      </p>
      {count > 1 && (
        <>
          <button type="button" onClick={(event) => step(event, -1)} aria-label={t.previous[language]} className={`${buttonClass} top-1/2 left-3 -translate-y-1/2`}>
            <ChevronLeft size={22} aria-hidden="true" />
          </button>
          <button type="button" onClick={(event) => step(event, 1)} aria-label={t.next[language]} className={`${buttonClass} top-1/2 right-3 -translate-y-1/2`}>
            <ChevronRight size={22} aria-hidden="true" />
          </button>
        </>
      )}
    </div>
  )
}
