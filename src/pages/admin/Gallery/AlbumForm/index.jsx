import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { getAdminAlbum, createAlbum, updateAlbum } from '../../../../api/galleryApi'
import { ROUTES } from '../../../../constants/routes'
import Button from '../../../../components/Button'
import ToggleRow from './ToggleRow'
import MediaManager from './MediaManager'

const inputClass =
  'rounded-lg border border-brand-divider px-3 py-2.5 text-sm outline-none transition-colors focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/15'

const EMPTY = {
  title: { en: '', kn: '' },
  venue: { en: '', kn: '' },
  description: { en: '', kn: '' },
  highlightText: { en: '', kn: '' },
  eventDate: '',
  published: false,
  featureOnHome: false,
}

const FIELDS = [
  { key: 'title', label: 'Title', required: true },
  { key: 'venue', label: 'Venue' },
  { key: 'description', label: 'Description', rows: 3 },
]

export default function AlbumForm() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [form, setForm] = useState(EMPTY)
  const [album, setAlbum] = useState(null)
  const [isLoading, setIsLoading] = useState(Boolean(id))
  const [isSaving, setIsSaving] = useState(false)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')

  useEffect(() => {
    if (!id) return undefined
    let isMounted = true
    getAdminAlbum(id)
      .then((data) => {
        if (!isMounted) return
        setAlbum(data)
        setForm(Object.fromEntries(Object.keys(EMPTY).map((key) => [key, data[key]])))
      })
      .catch((err) => {
        if (isMounted) setError(err.message || 'Failed to load the album.')
      })
      .finally(() => {
        if (isMounted) setIsLoading(false)
      })
    return () => {
      isMounted = false
    }
  }, [id])

  const set = (key, value) => setForm((prev) => ({ ...prev, [key]: value }))
  const setText = (key, lang, value) => setForm((prev) => ({ ...prev, [key]: { ...prev[key], [lang]: value } }))

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    setNotice('')
    setIsSaving(true)
    try {
      if (id) {
        setAlbum(await updateAlbum(id, form))
        setNotice('Album details saved.')
      } else {
        const created = await createAlbum(form)
        setAlbum(created)
        navigate(`${ROUTES.ADMIN_GALLERY}/${created.id}/edit`, { replace: true })
        setNotice('Album created. Now add its photos and videos below.')
      }
    } catch (err) {
      setError(err.message || 'Failed to save the album.')
    } finally {
      setIsSaving(false)
    }
  }

  if (isLoading) return <p className="text-center text-gray-600">Loading…</p>

  function textInput({ key, label, required, rows }, lang) {
    const Tag = rows ? 'textarea' : 'input'
    return (
      <label key={`${key}-${lang}`} className="flex flex-col gap-1.5 text-sm font-medium text-brand-dark">
        <span>
          {label} ({lang === 'en' ? 'English' : 'Kannada — optional'})
          {required && lang === 'en' && <span className="text-red-600" aria-hidden="true"> *</span>}
        </span>
        <Tag
          value={form[key][lang]}
          onChange={(e) => setText(key, lang, e.target.value)}
          required={required && lang === 'en'}
          rows={rows}
          className={inputClass}
        />
      </label>
    )
  }

  return (
    <div>
      <Link to={ROUTES.ADMIN_GALLERY} className="inline-flex items-center gap-1.5 text-sm text-gray-600 hover:text-brand-primary">
        <ArrowLeft size={16} />
        Back to Gallery
      </Link>
      <h1 className="mt-3 text-2xl font-bold text-brand-dark">{id ? 'Edit Album' : 'Add Album'}</h1>

      <form onSubmit={handleSubmit} className="mt-6 flex max-w-lg flex-col gap-4">
        {FIELDS.flatMap((field) => [textInput(field, 'en'), textInput(field, 'kn')])}

        <label className="flex flex-col gap-1.5 text-sm font-medium text-brand-dark">
          Event date (first day)
          <input type="date" value={form.eventDate} onChange={(e) => set('eventDate', e.target.value)} className={inputClass} />
        </label>

        <ToggleRow
          label="Published"
          hint="Visible on the website. Keep off until the photos are added."
          checked={form.published}
          onChange={(value) => set('published', value)}
        />
        <ToggleRow
          label="Show on home page"
          hint="Highlights this album below the home page video. Only one album can be highlighted."
          checked={form.featureOnHome}
          onChange={(value) => set('featureOnHome', value)}
        />
        {form.featureOnHome &&
          ['en', 'kn'].map((lang) => textInput({ key: 'highlightText', label: 'Highlight text', rows: 3 }, lang))}

        {error && (
          <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">
            {error}
          </p>
        )}
        {notice && (
          <p role="status" className="rounded-lg bg-green-50 px-3 py-2 text-sm text-green-700">
            {notice}
          </p>
        )}
        <div className="flex gap-3">
          <Button type="submit" disabled={isSaving}>
            {isSaving ? 'Saving…' : id ? 'Save details' : 'Create album'}
          </Button>
          <Button type="button" variant="secondary" onClick={() => navigate(ROUTES.ADMIN_GALLERY)}>
            Close
          </Button>
        </div>
      </form>

      {album && <MediaManager album={album} onChange={setAlbum} />}
    </div>
  )
}
