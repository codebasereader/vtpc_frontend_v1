import { useState } from 'react'
import { ArrowLeft, ArrowRight, Star, Trash2 } from 'lucide-react'
import { addAlbumMedia, updateAlbumMedia, reorderAlbumMedia, deleteAlbumMedia } from '../../../../api/galleryApi'
import ConfirmDialog from '../../../../components/ConfirmDialog'
import FileInput from '../../../../components/FileInput'

const iconButton = 'rounded-md p-1.5 text-gray-500 hover:bg-brand-page hover:text-brand-navy disabled:opacity-30'

export default function MediaManager({ album, onChange }) {
  const [progress, setProgress] = useState('')
  const [isBusy, setIsBusy] = useState(false)
  const [errors, setErrors] = useState([])
  const [pendingDelete, setPendingDelete] = useState(null)

  async function run(action) {
    setErrors([])
    setIsBusy(true)
    try {
      onChange(await action())
    } catch (err) {
      setErrors([err.message || 'Something went wrong.'])
    } finally {
      setIsBusy(false)
    }
  }

  // Files go one at a time; one that fails is reported and the rest still upload.
  async function handleFiles(event) {
    const files = [...event.target.files]
    event.target.value = ''
    if (!files.length) return
    setErrors([])
    setIsBusy(true)
    const failed = []
    for (const [index, file] of files.entries()) {
      setProgress(`Uploading ${index + 1} of ${files.length}: ${file.name}`)
      try {
        onChange(await addAlbumMedia(album.id, file))
      } catch (err) {
        failed.push(`${file.name}: ${err.message || 'upload failed'}`)
      }
    }
    setProgress('')
    setErrors(failed)
    setIsBusy(false)
  }

  function move(index, step) {
    const ids = album.media.map((item) => item.id)
    ;[ids[index], ids[index + step]] = [ids[index + step], ids[index]]
    run(() => reorderAlbumMedia(album.id, ids))
  }

  function saveCaption(item, lang, value) {
    if (value.trim() === item.caption[lang]) return
    run(() => updateAlbumMedia(album.id, item.id, { caption: { ...item.caption, [lang]: value } }))
  }

  return (
    <section className="mt-10 max-w-5xl">
      <h2 className="text-lg font-bold text-brand-dark">Photos and videos ({album.media.length})</h2>
      <p className="mt-1 text-sm text-gray-600">
        Select several files at once. Photos (JPG, PNG, WebP) and videos (MP4, WebM) up to 80 MB each. Changes here are
        saved immediately; captions save when you leave the box.
      </p>
      <FileInput
        showSelection={false}
        multiple
        accept="image/jpeg,image/png,image/webp,video/mp4,video/webm"
        onChange={handleFiles}
        disabled={isBusy}
        aria-label="Add photos and videos"
        className="mt-3"
      />
      {progress && (
        <p role="status" className="mt-2 text-sm text-brand-navy">
          {progress}
        </p>
      )}
      {errors.length > 0 && (
        <ul role="alert" className="mt-3 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">
          {errors.map((message) => (
            <li key={message}>{message}</li>
          ))}
        </ul>
      )}

      <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {album.media.map((item, index) => (
          <li key={item.id} className="flex flex-col gap-2 rounded-xl border border-brand-divider bg-white p-3">
            {item.type === 'photo' ? (
              <img src={item.url} alt="" loading="lazy" className="aspect-[4/3] w-full rounded-lg bg-brand-page object-contain" />
            ) : (
              <video src={item.url} controls preload="metadata" className="aspect-[4/3] w-full rounded-lg bg-black" />
            )}
            {['en', 'kn'].map((lang) => (
              <input
                key={`${lang}-${item.caption[lang]}`}
                type="text"
                defaultValue={item.caption[lang]}
                onBlur={(e) => saveCaption(item, lang, e.target.value)}
                placeholder={lang === 'en' ? 'Caption (English, optional)' : 'Caption (Kannada, optional)'}
                aria-label={`Caption ${index + 1} (${lang === 'en' ? 'English' : 'Kannada'})`}
                className="rounded-md border border-brand-divider px-2 py-1.5 text-sm outline-none focus:border-brand-primary"
              />
            ))}
            <div className="flex items-center justify-between">
              <span className="flex gap-1">
                <button type="button" className={iconButton} disabled={isBusy || index === 0} onClick={() => move(index, -1)} aria-label="Move earlier">
                  <ArrowLeft size={16} />
                </button>
                <button type="button" className={iconButton} disabled={isBusy || index === album.media.length - 1} onClick={() => move(index, 1)} aria-label="Move later">
                  <ArrowRight size={16} />
                </button>
              </span>
              {item.type === 'photo' &&
                (item.url === album.cover ? (
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-700">
                    <Star size={13} className="fill-current" aria-hidden="true" /> Cover
                  </span>
                ) : (
                  <button
                    type="button"
                    disabled={isBusy}
                    onClick={() => run(() => updateAlbumMedia(album.id, item.id, { cover: true }))}
                    className="text-xs font-semibold text-brand-navy hover:underline"
                  >
                    Set as cover
                  </button>
                ))}
              <button type="button" className={iconButton} disabled={isBusy} onClick={() => setPendingDelete(item)} aria-label="Remove">
                <Trash2 size={16} />
              </button>
            </div>
          </li>
        ))}
      </ul>

      <ConfirmDialog
        isOpen={Boolean(pendingDelete)}
        title="Remove from album?"
        message="The file will be removed permanently."
        confirmLabel="Remove"
        isBusy={isBusy}
        onConfirm={async () => {
          await run(() => deleteAlbumMedia(album.id, pendingDelete.id))
          setPendingDelete(null)
        }}
        onCancel={() => setPendingDelete(null)}
      />
    </section>
  )
}
