import { useEffect, useMemo, useState } from 'react'
import { X } from 'lucide-react'
import FileInput from '../../../../components/FileInput'

// Same limit as the backend (GALLERY_MAX_IMAGES).
const MAX_EXTRA_IMAGES = 5

export default function ExtraImagesField({ existing, onExistingChange, files, onFilesChange }) {
  const [notice, setNotice] = useState('')
  const previews = useMemo(() => files.map((file) => URL.createObjectURL(file)), [files])
  useEffect(() => () => previews.forEach((url) => URL.revokeObjectURL(url)), [previews])

  const remaining = MAX_EXTRA_IMAGES - existing.length - files.length

  function handleSelect(event) {
    const selected = [...event.target.files]
    event.target.value = '' // lets the same file be picked again after removing it
    setNotice(
      selected.length > remaining
        ? `Only ${MAX_EXTRA_IMAGES} extra photos are allowed, so some were not added.`
        : '',
    )
    onFilesChange([...files, ...selected.slice(0, remaining)])
  }

  function remove(list, onChange, index) {
    setNotice('')
    onChange(list.filter((_, i) => i !== index))
  }

  const thumbnails = [
    ...existing.map((url, index) => ({ url, onRemove: () => remove(existing, onExistingChange, index) })),
    ...previews.map((url, index) => ({ url, onRemove: () => remove(files, onFilesChange, index) })),
  ]

  return (
    <div className="flex flex-col gap-1.5 text-sm font-medium text-brand-dark">
      <span id="extra-images-label">More images (optional, up to {MAX_EXTRA_IMAGES})</span>
      {thumbnails.length > 0 && (
        <ul className="mb-2 flex flex-wrap gap-3">
          {thumbnails.map((thumbnail, index) => (
            <li key={thumbnail.url} className="relative">
              <img
                src={thumbnail.url}
                alt={`Extra photo ${index + 1}`}
                className="h-20 w-20 rounded-lg border border-brand-divider object-contain"
              />
              <button
                type="button"
                onClick={thumbnail.onRemove}
                aria-label={`Remove extra photo ${index + 1}`}
                className="absolute -top-2 -right-2 flex h-6 w-6 items-center justify-center rounded-full bg-white text-gray-600 shadow ring-1 ring-brand-divider hover:text-brand-primary"
              >
                <X size={14} aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
      )}
      <FileInput
        showSelection={false}
        accept="image/*"
        multiple
        disabled={remaining <= 0}
        onChange={handleSelect}
        aria-labelledby="extra-images-label"
      />
      <span className="text-xs font-normal text-gray-500">
        Shown as thumbnails when a visitor opens the product. Changes apply when you save.
      </span>
      {notice && (
        <span role="alert" className="text-xs font-normal text-red-700">
          {notice}
        </span>
      )}
    </div>
  )
}
