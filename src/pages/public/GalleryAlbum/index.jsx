import { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { Link, useParams } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { ArrowLeft } from 'lucide-react'
import { getGalleryAlbum } from '../../../api/galleryApi'
import { selectLanguage } from '../../../redux/slices/localeSlice'
import { getBilingualTextOrEnglish } from '../../../lib/bilingual'
import { useRemote } from '../../../lib/useRemote'
import { formatAlbumDate } from '../../../lib/galleryDate'
import { gallery as t } from '../../../language/gallery'
import { ROUTES } from '../../../constants/routes'
import Lightbox from './Lightbox'

export default function GalleryAlbum() {
  const { slug } = useParams()
  const language = useSelector(selectLanguage)
  const { data: album, error, isLoading } = useRemote(slug, () => getGalleryAlbum(slug))
  const [openIndex, setOpenIndex] = useState(null)

  if (isLoading) return <p className="p-16 text-center text-gray-600">{t.loading[language]}</p>

  const title = album && getBilingualTextOrEnglish(album.title, language)
  const photos = album?.media?.filter((item) => item.type === 'photo') ?? []
  const videos = album?.media?.filter((item) => item.type === 'video') ?? []
  const caption = (item) => getBilingualTextOrEnglish(item.caption, language)

  return (
    <section className="px-4 py-12 md:px-8">
      <div className="mx-auto max-w-6xl">
        <Link to={ROUTES.GALLERY} className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-primary hover:underline">
          <ArrowLeft size={16} aria-hidden="true" />
          {t.back[language]}
        </Link>

        {error || !album?.media ? (
          <p className="mt-10 text-center text-gray-600">{t.notFound[language]}</p>
        ) : (
          <>
            <Helmet>
              <title>{title} — VTPC Karnataka</title>
            </Helmet>
            <h1 className="mt-4 text-2xl font-extrabold text-brand-navy-dark md:text-3xl">{title}</h1>
            <p className="mt-2 text-sm font-medium text-gray-500">
              {[formatAlbumDate(album.eventDate, language), getBilingualTextOrEnglish(album.venue, language)]
                .filter(Boolean)
                .join(' · ')}
            </p>
            <p className="mt-3 max-w-3xl text-base leading-relaxed text-gray-600">
              {getBilingualTextOrEnglish(album.description, language)}
            </p>

            {photos.length > 0 && (
              <>
                <h2 className="mt-10 text-xl font-bold text-brand-navy-dark">{t.photos[language]}</h2>
                <div className="mt-4 grid grid-cols-2 gap-4 lg:grid-cols-3">
                  {photos.map((photo, index) => (
                    <figure key={photo.id}>
                      <button
                        type="button"
                        onClick={() => setOpenIndex(index)}
                        className="block w-full overflow-hidden rounded-xl bg-white ring-1 ring-brand-divider/60 focus-visible:outline-2 focus-visible:outline-brand-primary"
                      >
                        <img
                          src={photo.url}
                          alt={caption(photo) || `${title} — ${index + 1}`}
                          loading="lazy"
                          className="aspect-[4/3] w-full object-contain transition-transform hover:scale-[1.03]"
                        />
                      </button>
                      {caption(photo) && <figcaption className="mt-2 text-sm text-gray-600">{caption(photo)}</figcaption>}
                    </figure>
                  ))}
                </div>
              </>
            )}

            {videos.length > 0 && (
              <>
                <h2 className="mt-10 text-xl font-bold text-brand-navy-dark">{t.videos[language]}</h2>
                <div className="mt-4 grid gap-5 md:grid-cols-2">
                  {videos.map((video) => (
                    <figure key={video.id}>
                      {/* #t=0.5 makes browsers show a frame instead of a black box before playing. */}
                      <video src={`${video.url}#t=0.5`} controls preload="metadata" playsInline className="aspect-video w-full rounded-xl bg-black" />
                      {caption(video) && <figcaption className="mt-2 text-sm text-gray-600">{caption(video)}</figcaption>}
                    </figure>
                  ))}
                </div>
              </>
            )}

            {openIndex !== null && (
              <Lightbox
                photos={photos}
                index={openIndex}
                onChange={setOpenIndex}
                onClose={() => setOpenIndex(null)}
                language={language}
              />
            )}
          </>
        )}
      </div>
    </section>
  )
}
