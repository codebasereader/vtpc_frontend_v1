import { Link, generatePath } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { ArrowRight, Award } from 'lucide-react'
import { getGalleryAlbums } from '../../api/galleryApi'
import { selectLanguage } from '../../redux/slices/localeSlice'
import { getBilingualTextOrEnglish } from '../../lib/bilingual'
import { useRemote } from '../../lib/useRemote'
import { gallery as t } from '../../language/gallery'
import { ROUTES } from '../../constants/routes'

// The one published album marked "Show on home page". Renders nothing when there is none.
export default function GalleryHighlight() {
  const language = useSelector(selectLanguage)
  const { data } = useRemote('gallery-highlight', getGalleryAlbums)
  const album = Array.isArray(data) ? data.find((item) => item.featureOnHome) : null
  if (!album) return null

  const title = getBilingualTextOrEnglish(album.title, language)
  const text = getBilingualTextOrEnglish(album.highlightText, language) || title

  return (
    <section className="bg-brand-surface px-4 py-10 md:px-8 md:py-14" aria-label={t.highlightLabel[language]}>
      <div className="mx-auto grid max-w-6xl overflow-hidden rounded-2xl bg-white shadow-[0_10px_28px_rgba(15,40,80,0.1)] md:grid-cols-2">
        {album.cover && <img src={album.cover} alt={title} className="aspect-[4/3] h-full w-full object-cover" />}
        <div className="flex flex-col justify-center gap-4 p-6 md:p-10">
          <p className="inline-flex items-center gap-2 text-sm font-bold tracking-wide text-brand-primary uppercase">
            <Award size={18} aria-hidden="true" />
            {title}
          </p>
          <p className="text-xl leading-snug font-bold text-brand-navy-dark md:text-2xl">{text}</p>
          <Link
            to={generatePath(ROUTES.GALLERY_ALBUM, { slug: album.slug })}
            className="inline-flex w-fit items-center gap-2 rounded-lg bg-brand-primary px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-brand-primary-dark"
          >
            {t.highlightLink[language]}
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  )
}
