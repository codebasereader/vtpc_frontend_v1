import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Plus, Pencil, Trash2, ImageOff, Home } from 'lucide-react'
import { getAdminAlbums, deleteAlbum } from '../../../../api/galleryApi'
import { ROUTES } from '../../../../constants/routes'
import ConfirmDialog from '../../../../components/ConfirmDialog'
import { useAccess } from '../../../../lib/access'

export default function GalleryList() {
  const { can } = useAccess()
  const [albums, setAlbums] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')
  const [pendingDelete, setPendingDelete] = useState(null)
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    let isMounted = true
    getAdminAlbums()
      .then((data) => {
        if (isMounted) setAlbums(data)
      })
      .catch((err) => {
        if (isMounted) setError(err.message || 'Failed to load albums.')
      })
      .finally(() => {
        if (isMounted) setIsLoading(false)
      })
    return () => {
      isMounted = false
    }
  }, [])

  async function handleDelete() {
    setIsDeleting(true)
    try {
      await deleteAlbum(pendingDelete.id)
      setAlbums((prev) => prev.filter((album) => album.id !== pendingDelete.id))
    } catch (err) {
      setError(err.message || 'Failed to delete the album.')
    } finally {
      setIsDeleting(false)
      setPendingDelete(null)
    }
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-brand-dark">Gallery</h1>
          <p className="mt-1 text-sm text-gray-600">
            Photos and videos of events, one album per event. Only published albums appear on the website.
          </p>
        </div>
        {can('gallery', 'add') && (
<Link
          to={`${ROUTES.ADMIN_GALLERY}/new`}
          className="flex items-center gap-2 rounded-lg bg-brand-primary px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-brand-primary-dark"
        >
          <Plus size={18} strokeWidth={2} />
          Add Album
        </Link>
)}
      </div>

      {error && (
        <p role="alert" className="mt-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">
          {error}
        </p>
      )}
      {isLoading && <p className="mt-8 text-center text-gray-600">Loading albums…</p>}
      {!isLoading && !error && albums.length === 0 && (
        <p className="mt-8 rounded-xl border border-dashed border-brand-divider p-8 text-center text-gray-600">
          No albums yet. Add the first one above.
        </p>
      )}

      <ul className="mt-6 flex flex-col gap-3">
        {albums.map((album) => (
          <li key={album.id} className="flex flex-wrap items-center gap-4 rounded-2xl border border-brand-divider bg-white p-4">
            {album.cover ? (
              <img src={album.cover} alt="" className="h-16 w-24 rounded-lg object-cover" />
            ) : (
              <span className="flex h-16 w-24 items-center justify-center rounded-lg bg-brand-page text-gray-400">
                <ImageOff size={18} aria-hidden="true" />
              </span>
            )}
            <div className="min-w-0 flex-1">
              <p className="font-semibold text-brand-dark">{album.title.en}</p>
              <p className="text-sm text-gray-500">
                {[album.eventDate, `${album.photoCount} photos`, `${album.videoCount} videos`].filter(Boolean).join(' · ')}
              </p>
              <div className="mt-1.5 flex flex-wrap gap-2 text-xs font-semibold">
                <span
                  className={`rounded-full px-2.5 py-1 ${album.published ? 'bg-green-50 text-green-700' : 'bg-brand-page text-gray-500'}`}
                >
                  {album.published ? 'Published' : 'Hidden'}
                </span>
                {album.featureOnHome && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-brand-gold/20 px-2.5 py-1 text-amber-700">
                    <Home size={12} aria-hidden="true" /> On home page
                  </span>
                )}
              </div>
            </div>
            <div className="flex items-center gap-1">
              {can('gallery', 'edit') && (
<Link
                to={`${ROUTES.ADMIN_GALLERY}/${album.id}/edit`}
                aria-label={`Edit ${album.title.en}`}
                className="rounded-md p-2 text-gray-500 hover:bg-brand-page hover:text-brand-navy"
              >
                <Pencil size={16} />
              </Link>
)}
              {can('gallery', 'delete') && (
<button
                type="button"
                onClick={() => setPendingDelete(album)}
                aria-label={`Delete ${album.title.en}`}
                className="rounded-md p-2 text-gray-500 hover:bg-red-50 hover:text-red-600"
              >
                <Trash2 size={16} />
              </button>
)}
            </div>
          </li>
        ))}
      </ul>

      <ConfirmDialog
        isOpen={Boolean(pendingDelete)}
        title="Delete album?"
        message={`“${pendingDelete?.title.en}” and all its photos and videos will be removed permanently.`}
        confirmLabel="Delete album"
        isBusy={isDeleting}
        onConfirm={handleDelete}
        onCancel={() => setPendingDelete(null)}
      />
    </div>
  )
}
