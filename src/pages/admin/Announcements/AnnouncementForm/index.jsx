import { useEffect, useState } from 'react'
import { useNavigate, useParams, Link } from 'react-router-dom'
import { ArrowLeft, FileText } from 'lucide-react'
import { getAnnouncements, createAnnouncement, updateAnnouncement } from '../../../../api/announcementsApi'
import { ROUTES } from '../../../../constants/routes'
import { getBilingualText } from '../../../../lib/bilingual'
import { safeUrl } from '../../../../lib/safeUrl'
import Button from '../../../../components/Button'
import FileInput from '../../../../components/FileInput'

const inputClass =
  'rounded-lg border border-brand-divider px-3 py-2.5 text-sm outline-none transition-colors focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/15'

const TYPES = [
  { value: 'none', label: 'Nothing' },
  { value: 'link', label: 'Link' },
  { value: 'file', label: 'PDF / document' },
]

export default function AnnouncementForm() {
  const { id } = useParams()
  const isEditMode = Boolean(id)
  const navigate = useNavigate()

  const [messageEn, setMessageEn] = useState('')
  const [messageKn, setMessageKn] = useState('')
  const [order, setOrder] = useState(0)
  const [isActive, setIsActive] = useState(true)
  const [type, setType] = useState('none')
  const [link, setLink] = useState('')
  const [file, setFile] = useState(null)
  const [existingFileUrl, setExistingFileUrl] = useState('')

  const [isLoading, setIsLoading] = useState(isEditMode)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!isEditMode) return
    let isMounted = true
    getAnnouncements()
      .then((items) => {
        if (!isMounted) return
        const item = items.find((entry) => entry.id === id)
        if (!item) {
          setError('Announcement not found.')
          return
        }
        setMessageEn(getBilingualText(item.message, 'en'))
        setMessageKn(getBilingualText(item.message, 'kn'))
        setOrder(item.order ?? 0)
        setIsActive(item.isActive !== false)
        setLink(item.link || '')
        setExistingFileUrl(item.fileUrl || '')
        setType(item.link ? 'link' : item.fileUrl ? 'file' : 'none')
      })
      .catch((err) => {
        if (isMounted) setError(err.message || 'Failed to load announcement.')
      })
      .finally(() => {
        if (isMounted) setIsLoading(false)
      })
    return () => {
      isMounted = false
    }
  }, [id, isEditMode])

  const needsFile = type === 'file' && !file && !existingFileUrl

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    if (type === 'link' && !/^https?:\/\//i.test(link.trim())) {
      setError('Enter a web address starting with http:// or https://')
      return
    }
    if (needsFile) {
      setError('Choose a PDF or document to upload.')
      return
    }
    setIsSubmitting(true)
    try {
      const payload = { messageEn, messageKn, order, type, link, file, isActive }
      if (isEditMode) {
        await updateAnnouncement(id, payload)
      } else {
        await createAnnouncement(payload)
      }
      navigate(ROUTES.ADMIN_ANNOUNCEMENTS)
    } catch (err) {
      setError(err.message || 'Failed to save announcement.')
    } finally {
      setIsSubmitting(false)
    }
  }

  if (isLoading) {
    return <p className="text-center text-gray-600">Loading…</p>
  }

  return (
    <div>
      <Link
        to={ROUTES.ADMIN_ANNOUNCEMENTS}
        className="inline-flex items-center gap-1.5 text-sm text-gray-600 hover:text-brand-primary"
      >
        <ArrowLeft size={16} />
        Back to Announcements
      </Link>

      <h1 className="mt-3 text-2xl font-bold text-brand-dark">
        {isEditMode ? 'Edit Announcement' : 'Add Announcement'}
      </h1>

      <form onSubmit={handleSubmit} className="mt-6 flex max-w-lg flex-col gap-4">
        {error && (
          <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">
            {error}
          </p>
        )}

        <label className="flex flex-col gap-1.5 text-sm font-medium text-brand-dark">
          <span>Message (English)<span className="text-red-600" aria-hidden="true"> *</span></span>
          <textarea
            rows={3}
            value={messageEn}
            onChange={(e) => setMessageEn(e.target.value)}
            required
            placeholder="e.g. Applications for the export awards are open until 31 March"
            className={inputClass}
          />
        </label>

        <label className="flex flex-col gap-1.5 text-sm font-medium text-brand-dark">
          <span>Message (Kannada)<span className="text-red-600" aria-hidden="true"> *</span></span>
          <textarea
            rows={3}
            value={messageKn}
            onChange={(e) => setMessageKn(e.target.value)}
            required
            placeholder="ಕನ್ನಡದಲ್ಲಿ ಸಂದೇಶ"
            className={inputClass}
          />
        </label>

        <label className="flex flex-col gap-1.5 text-sm font-medium text-brand-dark">
          <span>Order<span className="text-red-600" aria-hidden="true"> *</span></span>
          <input
            type="number"
            value={order}
            onChange={(e) => setOrder(Number(e.target.value))}
            required
            className={inputClass}
          />
          <span className="text-xs font-normal text-gray-500">Smaller numbers scroll first.</span>
        </label>

        <label className="flex w-fit cursor-pointer items-center gap-3 text-sm font-medium text-brand-dark">
          <input
            type="checkbox"
            role="switch"
            checked={isActive}
            onChange={(e) => setIsActive(e.target.checked)}
            className="h-5 w-5 accent-brand-primary"
          />
          <span>
            Active
            <span className="block text-xs font-normal text-gray-500">
              Only active announcements scroll in the home-page bar.
            </span>
          </span>
        </label>

        <fieldset className="flex flex-col gap-2">
          <legend className="text-sm font-medium text-brand-dark">
            Attach (optional)
          </legend>
          <div className="mt-1 inline-flex w-fit overflow-hidden rounded-lg border border-brand-divider">
            {TYPES.map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => setType(option.value)}
                aria-pressed={type === option.value}
                className={`px-4 py-2 text-sm font-medium transition-colors ${
                  type === option.value ? 'bg-brand-primary text-white' : 'bg-white text-brand-dark hover:bg-brand-page'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </fieldset>

        {type === 'none' ? null : type === 'link' ? (
          <label className="flex flex-col gap-1.5 text-sm font-medium text-brand-dark">
            <span>Link<span className="text-red-600" aria-hidden="true"> *</span></span>
            <input
              type="url"
              value={link}
              onChange={(e) => setLink(e.target.value)}
              required
              placeholder="https://"
              className={inputClass}
            />
          </label>
        ) : (
          <label className="flex flex-col gap-1.5 text-sm font-medium text-brand-dark">
            <span>File (PDF/DOC/XLS){needsFile && <span className="text-red-600" aria-hidden="true"> *</span>}</span>
            {existingFileUrl && !file && (
              <a
                href={safeUrl(existingFileUrl) || undefined}
                target="_blank"
                rel="noreferrer"
                className="mb-1 inline-flex w-fit items-center gap-1.5 text-sm text-brand-primary hover:underline"
              >
                <FileText size={14} aria-hidden="true" />
                View current file
              </a>
            )}
            <FileInput
              accept=".pdf,.doc,.docx,.xls,.xlsx"
              onChange={(e) => setFile(e.target.files?.[0] || null)}
              required={needsFile}
            />
          </label>
        )}

        <div className="mt-2 flex gap-3">
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Saving…' : isEditMode ? 'Save Changes' : 'Create Announcement'}
          </Button>
          <Button type="button" variant="secondary" onClick={() => navigate(ROUTES.ADMIN_ANNOUNCEMENTS)}>
            Cancel
          </Button>
        </div>
      </form>
    </div>
  )
}
