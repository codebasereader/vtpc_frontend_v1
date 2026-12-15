import { useRef, useState } from 'react'
import { Upload, X } from 'lucide-react'

// Styled file picker for the admin forms. The real <input type="file"> is stretched invisibly over
// the whole box, so clicking anywhere opens the picker and native validation (required) still works.
export default function FileInput({
  accept,
  multiple = false,
  required = false,
  disabled = false,
  onChange,
  placeholder,
  showSelection = true, // false for pickers that upload/consume the files immediately
  className = '',
  ...rest
}) {
  const inputRef = useRef(null)
  const [names, setNames] = useState([])

  function handleChange(event) {
    if (showSelection) setNames(Array.from(event.target.files || []).map((file) => file.name))
    onChange?.(event)
  }

  function handleClear() {
    const input = inputRef.current
    if (!input) return
    input.value = ''
    setNames([])
    onChange?.({ target: input })
  }

  const hasFiles = names.length > 0
  const summary = names.length > 1 ? `${names.length} files selected` : names[0]
  const emptyText = placeholder || (multiple ? 'No files chosen' : 'No file chosen')

  return (
    <div
      className={`relative flex items-center gap-3 rounded-lg border border-dashed bg-white px-3 py-2.5 text-sm transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-brand-primary/25 ${
        disabled
          ? 'cursor-not-allowed border-brand-divider opacity-60'
          : 'border-brand-rose-dark hover:border-brand-primary hover:bg-brand-surface/40'
      } ${className}`}
    >
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        multiple={multiple}
        required={required}
        disabled={disabled}
        onChange={handleChange}
        className="absolute inset-0 h-full w-full cursor-pointer opacity-0 disabled:cursor-not-allowed"
        {...rest}
      />
      <span className="pointer-events-none inline-flex shrink-0 items-center gap-1.5 rounded-md bg-brand-primary px-3 py-1.5 text-xs font-semibold text-white">
        <Upload size={14} aria-hidden="true" />
        {multiple ? 'Choose files' : 'Choose file'}
      </span>
      <span
        className={`pointer-events-none min-w-0 flex-1 truncate font-normal ${hasFiles ? 'text-brand-dark' : 'text-gray-500'}`}
        title={hasFiles ? names.join(', ') : undefined}
      >
        {hasFiles ? summary : emptyText}
      </span>
      {hasFiles && !disabled && (
        <button
          type="button"
          onClick={handleClear}
          aria-label="Remove selected file"
          className="relative z-10 shrink-0 rounded-md p-1 text-gray-500 hover:bg-brand-page hover:text-brand-primary"
        >
          <X size={16} aria-hidden="true" />
        </button>
      )}
    </div>
  )
}
