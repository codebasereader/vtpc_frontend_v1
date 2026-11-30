import { Helmet } from 'react-helmet-async'
import { Link, generatePath } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { Images } from 'lucide-react'
import { getGalleryAlbums } from '../../../api/galleryApi'
import { selectLanguage } from '../../../redux/slices/localeSlice'
import { getBilingualTextOrEnglish } from '../../../lib/bilingual'
import { useRemote } from '../../../lib/useRemote'
import { formatAlbumDate } from '../../../lib/galleryDate'
import { gallery as t } from '../../../language/gallery'
import { ROUTES } from '../../../constants/routes'

export default function Gallery() {
  const language = useSelector(selectLanguage)
  const { data, isLoading } = useRemote('gallery', getGalleryAlbums)
  const albums = Array.isArray(data) ? data : []

  return (
    <>
      <Helmet>
        <title>{t.pageTitle[language]} — VTPC Karnataka</title>
        <meta name="description" content={t.description[language]} />
      </Helmet>

      <section className="bg-brand-navy-dark px-4 py-14 md:px-8 md:py-16">
        <div className="mx-auto max-w-6xl">
          <h1 className="text-3xl font-extrabold text-white md:text-4xl">{t.pageTitle[language]}</h1>
          <p className="mt-3 max-w-2xl text-base text-white/85">{t.description[language]}</p>
        </div>
      </section>

      <section className="px-4 py-14 md:px-8">
        <div className="mx-auto max-w-6xl">
          {isLoading && <p className="text-center text-gray-600">{t.loading[language]}</p>}
          {!isLoading && albums.length === 0 && <p className="text-center text-gray-600">{t.empty[language]}</p>}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {albums.map((album) => (
              <Link
                key={album.id}
                to={generatePath(ROUTES.GALLERY_ALBUM, { slug: album.slug })}
                className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-[0_6px_18px_rgba(15,40,80,0.08)] ring-1 ring-brand-divider/60 transition-all hover:-translate-y-1 hover:shadow-[0_14px_30px_rgba(15,40,80,0.14)]"
              >
                {album.cover ? (
                  <img src={album.cover} alt="" loading="lazy" className="aspect-[4/3] w-full object-cover" />
                ) : (
                  <span className="flex aspect-[4/3] w-full items-center justify-center bg-brand-surface text-gray-400">
                    <Images size={32} aria-hidden="true" />
                  </span>
                )}
                <div className="flex flex-1 flex-col gap-2 p-5">
                  <h2 className="text-lg font-bold text-brand-navy-dark group-hover:text-brand-primary">
                    {getBilingualTextOrEnglish(album.title, language)}
                  </h2>
                  <p className="text-sm text-gray-600">
                    {[formatAlbumDate(album.eventDate, language), getBilingualTextOrEnglish(album.venue, language)]
                      .filter(Boolean)
                      .join(' · ')}
                  </p>
                  <p className="mt-auto text-xs font-semibold text-brand-primary">
                    {album.photoCount} {t.photos[language]}
                    {album.videoCount > 0 && ` · ${album.videoCount} ${t.videos[language]}`}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
