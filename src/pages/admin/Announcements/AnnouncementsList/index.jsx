import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Plus, Pencil, Trash2, Check, X, ExternalLink, FileText, Link2 } from 'lucide-react'
import { getAnnouncements, deleteAnnouncement, updateAnnouncement } from '../../../../api/announcementsApi'
import { ROUTES } from '../../../../constants/routes'
import { getBilingualText } from '../../../../lib/bilingual'
import { safeUrl } from '../../../../lib/safeUrl'
import { useAccess } from '../../../../lib/access'

export default function AnnouncementsList() {
  const { can } = useAccess()
  const [items, setItems] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')
  const [pendingDeleteId, setPendingDeleteId] = useState(null)
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    let isMounted = true
    getAnnouncements()
      .then((data) => {
        if (isMounted) setItems([...data].sort((a, b) => (a.order ?? 0) - (b.order ?? 0)))
      })
      .catch((err) => {
        if (isMounted) setError(err.message || 'Failed to load announcements.')
      })
      .finally(() => {
        if (isMounted) setIsLoading(false)
      })
    return () => {
      isMounted = false
    }
  }, [])

  async function handleToggleActive(item) {
    setError('')
    const nextActive = item.isActive === false
    try {
      // The file field is left out, so an uploaded PDF stays as it is.
      const type = item.link ? 'link' : item.fileUrl ? 'file' : 'none'
      await updateAnnouncement(item.id, {
        messageEn: getBilingualText(item.message, 'en'),
        messageKn: getBilingualText(item.message, 'kn'),
        order: item.order,
        type,
        link: item.link || '',
        file: null,
        isActive: nextActive,
      })
      setItems(items.map((entry) => (entry.id === item.id ? { ...entry, isActive: nextActive } : entry)))
    } catch (err) {
      setError(err.message || 'Failed to update announcement.')
    }
  }

  async function handleConfirmDelete(id) {
    setIsDeleting(true)
    try {
      await deleteAnnouncement(id)
      setItems(items.filter((item) => item.id !== id))
      setPendingDeleteId(null)
    } catch (err) {
      setError(err.message || 'Failed to delete announcement.')
    } finally {
      setIsDeleting(false)
    }
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-brand-dark">Announcements</h1>
          <p className="mt-1 text-sm text-gray-600">
            Messages that scroll in the blue bar above the home page video, ahead of the active forms. A message can
            optionally open a link or an uploaded PDF.
          </p>
        </div>
        {can('announcements', 'add') && (
<Link
          to={`${ROUTES.ADMIN_ANNOUNCEMENTS}/new`}
          className="flex items-center gap-2 rounded-lg bg-brand-primary px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-brand-primary-dark"
        >
          <Plus size={18} strokeWidth={2} />
          Add Announcement
        </Link>
)}
      </div>

      {error && (
        <p role="alert" className="mt-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">
          {error}
        </p>
      )}

      {isLoading && <p className="mt-8 text-center text-gray-600">Loading announcements…</p>}

      {!isLoading && items.length === 0 && !error && (
        <p className="mt-8 rounded-xl border border-dashed border-brand-divider p-8 text-center text-gray-600">
          No announcements yet. Add the first one above.
        </p>
      )}

      {!isLoading && items.length > 0 && (
        <div className="mt-6 overflow-hidden rounded-2xl border border-brand-divider bg-white">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-brand-divider bg-brand-page">
                <th className="px-4 py-3 text-xs font-bold tracking-wide text-gray-500 uppercase">Order</th>
                <th className="px-4 py-3 text-xs font-bold tracking-wide text-gray-500 uppercase">Message</th>
                <th className="px-4 py-3 text-xs font-bold tracking-wide text-gray-500 uppercase">Attachment</th>
                <th className="px-4 py-3 text-xs font-bold tracking-wide text-gray-500 uppercase">Status</th>
                <th className="px-4 py-3 text-right text-xs font-bold tracking-wide text-gray-500 uppercase">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-divider">
              {items.map((item) => {
                const titleEn = getBilingualText(item.message, 'en')
                const titleKn = getBilingualText(item.message, 'kn')
                const target = safeUrl(item.link || item.fileUrl)
                const isFile = !item.link && Boolean(item.fileUrl)
                return (
                  <tr key={item.id} className="transition-colors hover:bg-brand-page/60">
                    <td className="px-4 py-3 text-sm text-gray-600">{item.order ?? 0}</td>
                    <td className="px-4 py-3">
                      <p className="font-semibold text-brand-dark">{titleEn}</p>
                      {titleKn && <p className="text-sm text-gray-500">{titleKn}</p>}
                    </td>
                    <td className="px-4 py-3">
                      {target ? (
                        <a
                          href={target}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-navy hover:underline"
                        >
                          {isFile ? <FileText size={13} aria-hidden="true" /> : <Link2 size={13} aria-hidden="true" />}
                          {isFile ? 'View PDF' : 'Open link'}
                          <ExternalLink size={12} aria-hidden="true" />
                        </a>
                      ) : (
                        <span className="text-xs text-gray-400">None</span>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <button
                        type="button"
                        onClick={() => handleToggleActive(item)}
                        disabled={!can('announcements', 'edit')}
                        aria-label={`${item.isActive === false ? 'Activate' : 'Deactivate'} ${titleEn}`}
                        className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-70 ${
                          item.isActive === false
                            ? 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                            : 'bg-green-100 text-green-700 hover:bg-green-200'
                        }`}
                      >
                        {item.isActive === false ? 'Inactive' : 'Active'}
                      </button>
                    </td>
                    <td className="px-4 py-3">
                      {pendingDeleteId === item.id ? (
                        <div className="flex items-center justify-end gap-2">
                          <span className="text-sm text-gray-600">Delete?</span>
                          <button
                            type="button"
                            onClick={() => handleConfirmDelete(item.id)}
                            disabled={isDeleting}
                            aria-label={`Confirm delete ${titleEn}`}
                            className="rounded-md bg-red-600 p-1.5 text-white hover:bg-red-700"
                          >
                            <Check size={16} />
                          </button>
                          <button
                            type="button"
                            onClick={() => setPendingDeleteId(null)}
                            disabled={isDeleting}
                            aria-label="Cancel delete"
                            className="rounded-md border border-brand-divider p-1.5 text-gray-600 hover:bg-gray-50"
                          >
                            <X size={16} />
                          </button>
                        </div>
                      ) : (
                        <div className="flex items-center justify-end gap-1">
                          {can('announcements', 'edit') && (
<Link
                            to={`${ROUTES.ADMIN_ANNOUNCEMENTS}/${item.id}/edit`}
                            aria-label={`Edit ${titleEn}`}
                            className="rounded-md p-2 text-gray-500 hover:bg-brand-page hover:text-brand-navy"
                          >
                            <Pencil size={16} />
                          </Link>
)}
                          {can('announcements', 'delete') && (
<button
                            type="button"
                            onClick={() => setPendingDeleteId(item.id)}
                            aria-label={`Delete ${titleEn}`}
                            className="rounded-md p-2 text-gray-500 hover:bg-red-50 hover:text-red-600"
                          >
                            <Trash2 size={16} />
                          </button>
)}
                        </div>
                      )}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
