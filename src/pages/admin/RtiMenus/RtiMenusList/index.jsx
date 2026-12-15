import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Plus, Pencil, Trash2, Check, X, ExternalLink, FileText, Link2 } from 'lucide-react'
import { getRtiMenus, deleteRtiMenu, createRtiMenu } from '../../../../api/rtiMenusApi'
import { ROUTES } from '../../../../constants/routes'
import { getBilingualText } from '../../../../lib/bilingual'
import { safeUrl } from '../../../../lib/safeUrl'
import { defaultRtiRows } from '../../../../lib/rtiDefaults'
import Button from '../../../../components/Button'
import { useAccess } from '../../../../lib/access'

export default function RtiMenusList() {
  const { can } = useAccess()
  const [items, setItems] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')
  const [pendingDeleteId, setPendingDeleteId] = useState(null)
  const [isDeleting, setIsDeleting] = useState(false)
  const [isImporting, setIsImporting] = useState(false)

  useEffect(() => {
    let isMounted = true
    getRtiMenus()
      .then((data) => {
        if (isMounted) setItems([...data].sort((a, b) => (a.order ?? 0) - (b.order ?? 0)))
      })
      .catch((err) => {
        if (isMounted) setError(err.message || 'Failed to load RTI menu.')
      })
      .finally(() => {
        if (isMounted) setIsLoading(false)
      })
    return () => {
      isMounted = false
    }
  }, [])

  // Adds the standard RTI links as ordinary rows, so each can be edited and given a link or PDF.
  async function handleImportDefaults() {
    setIsImporting(true)
    setError('')
    try {
      for (const row of defaultRtiRows) {
        await createRtiMenu(row)
      }
    } catch (err) {
      setError(err.message || 'Could not add every standard RTI item. Reload the page to see which were added.')
    }
    try {
      const data = await getRtiMenus()
      setItems([...data].sort((a, b) => (a.order ?? 0) - (b.order ?? 0)))
    } finally {
      setIsImporting(false)
    }
  }

  async function handleConfirmDelete(id) {
    setIsDeleting(true)
    try {
      await deleteRtiMenu(id)
      setItems(items.filter((item) => item.id !== id))
      setPendingDeleteId(null)
    } catch (err) {
      setError(err.message || 'Failed to delete menu item.')
    } finally {
      setIsDeleting(false)
    }
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-brand-dark">RTI Menu</h1>
          <p className="mt-1 text-sm text-gray-600">
            Entries shown in the RTI dropdown in the website menu. Each one opens a link or an uploaded PDF. While
            this list is empty the website shows its standard RTI links.
          </p>
        </div>
        {can('rtiMenus', 'add') && (
<Link
          to={`${ROUTES.ADMIN_RTI_MENUS}/new`}
          className="flex items-center gap-2 rounded-lg bg-brand-primary px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-brand-primary-dark"
        >
          <Plus size={18} strokeWidth={2} />
          Add Menu Item
        </Link>
)}
      </div>

      {error && (
        <p role="alert" className="mt-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">
          {error}
        </p>
      )}

      {isLoading && <p className="mt-8 text-center text-gray-600">Loading RTI menu…</p>}

      {!isLoading && items.length === 0 && !error && (
        <div className="mt-8 rounded-xl border border-dashed border-brand-divider p-8 text-center text-gray-600">
          <p>No RTI menu items yet. The website is showing its standard RTI links.</p>
          <p className="mx-auto mt-2 max-w-xl text-sm">
            To attach a link or PDF to those (for example 4(1) A, 4(1) B and the PIO notification), add the standard
            items here first, then edit each one.
          </p>
          <div className="mt-4 flex justify-center">
            <Button type="button" onClick={handleImportDefaults} disabled={isImporting}>
              {isImporting ? 'Adding…' : 'Add the standard RTI items'}
            </Button>
          </div>
        </div>
      )}

      {!isLoading && items.length > 0 && (
        <div className="mt-6 overflow-hidden rounded-2xl border border-brand-divider bg-white">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-brand-divider bg-brand-page">
                <th className="px-4 py-3 text-xs font-bold tracking-wide text-gray-500 uppercase">Order</th>
                <th className="px-4 py-3 text-xs font-bold tracking-wide text-gray-500 uppercase">Menu item</th>
                <th className="px-4 py-3 text-xs font-bold tracking-wide text-gray-500 uppercase">Opens</th>
                <th className="px-4 py-3 text-right text-xs font-bold tracking-wide text-gray-500 uppercase">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-divider">
              {items.map((item) => {
                const titleEn = getBilingualText(item.title, 'en')
                const titleKn = getBilingualText(item.title, 'kn')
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
                        <span className="inline-flex rounded-full bg-amber-100 px-2.5 py-1 text-xs font-semibold text-amber-800">
                          Needs a link or PDF
                        </span>
                      )}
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
                          {can('rtiMenus', 'edit') && (
<Link
                            to={`${ROUTES.ADMIN_RTI_MENUS}/${item.id}/edit`}
                            aria-label={`Edit ${titleEn}`}
                            className="rounded-md p-2 text-gray-500 hover:bg-brand-page hover:text-brand-navy"
                          >
                            <Pencil size={16} />
                          </Link>
)}
                          {can('rtiMenus', 'delete') && (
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
