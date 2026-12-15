import { useState } from 'react'
import { Check, Pencil, Plus, Trash2, X } from 'lucide-react'
import { EMAIL_PATTERN } from '../../../../lib/emails'

const inputClass =
  'min-w-0 flex-1 rounded-lg border border-brand-divider px-3 py-2.5 text-sm outline-none transition-colors focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/15'

const iconButton =
  'rounded-md p-2 text-gray-600 transition-colors hover:bg-brand-page hover:text-brand-primary focus-visible:ring-2 focus-visible:ring-brand-primary/30 outline-none'

// Add / edit / delete a list of email addresses. `onPendingChange` lets the parent know the text
// currently typed into the "add" box so it can be included (or flagged) when the form is saved.
export default function EmailListField({ emails, onChange, pending, onPendingChange }) {
  const [editingIndex, setEditingIndex] = useState(null)
  const [editValue, setEditValue] = useState('')
  const [message, setMessage] = useState('')

  function validate(value, ignoreIndex = -1) {
    const trimmed = value.trim()
    if (!EMAIL_PATTERN.test(trimmed)) return 'Enter a valid email address.'
    const duplicate = emails.some((e, i) => i !== ignoreIndex && e.toLowerCase() === trimmed.toLowerCase())
    if (duplicate) return 'That email is already in the list.'
    return ''
  }

  function handleAdd() {
    const problem = validate(pending)
    if (problem) return setMessage(problem)
    onChange([...emails, pending.trim()])
    onPendingChange('')
    setMessage('')
  }

  function startEdit(index) {
    setEditingIndex(index)
    setEditValue(emails[index])
    setMessage('')
  }

  function saveEdit() {
    const problem = validate(editValue, editingIndex)
    if (problem) return setMessage(problem)
    onChange(emails.map((e, i) => (i === editingIndex ? editValue.trim() : e)))
    setEditingIndex(null)
    setMessage('')
  }

  function cancelEdit() {
    setEditingIndex(null)
    setMessage('')
  }

  function handleDelete(index) {
    onChange(emails.filter((_, i) => i !== index))
    if (editingIndex === index) setEditingIndex(null)
    setMessage('')
  }

  function onEnter(handler) {
    return (event) => {
      if (event.key === 'Enter') {
        event.preventDefault()
        handler()
      }
    }
  }

  return (
    <div className="flex flex-col gap-2 text-sm font-medium text-brand-dark">
      <label htmlFor="office-email-new">Emails</label>

      {emails.length > 0 && (
        <ul className="flex flex-col gap-2">
          {emails.map((email, index) => (
            <li
              key={`${email}-${index}`}
              className="flex items-center gap-2 rounded-lg border border-brand-divider bg-brand-page/60 py-1.5 pr-1.5 pl-3"
            >
              {editingIndex === index ? (
                <>
                  <input
                    type="email"
                    value={editValue}
                    onChange={(e) => setEditValue(e.target.value)}
                    onKeyDown={onEnter(saveEdit)}
                    aria-label={`Edit email ${index + 1}`}
                    autoFocus
                    className={`${inputClass} bg-white py-1.5`}
                  />
                  <button type="button" onClick={saveEdit} aria-label="Save email" className={`${iconButton} text-green-700`}>
                    <Check size={16} aria-hidden="true" />
                  </button>
                  <button type="button" onClick={cancelEdit} aria-label="Cancel editing" className={iconButton}>
                    <X size={16} aria-hidden="true" />
                  </button>
                </>
              ) : (
                <>
                  <span className="min-w-0 flex-1 truncate font-normal">{email}</span>
                  <button type="button" onClick={() => startEdit(index)} aria-label={`Edit ${email}`} className={iconButton}>
                    <Pencil size={16} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(index)}
                    aria-label={`Delete ${email}`}
                    className={`${iconButton} hover:text-red-600`}
                  >
                    <Trash2 size={16} aria-hidden="true" />
                  </button>
                </>
              )}
            </li>
          ))}
        </ul>
      )}

      <div className="flex items-center gap-2">
        <input
          id="office-email-new"
          type="email"
          value={pending}
          onChange={(e) => {
            onPendingChange(e.target.value)
            setMessage('')
          }}
          onKeyDown={onEnter(handleAdd)}
          placeholder="e.g. vtpckarnataka@gmail.com"
          className={inputClass}
        />
        <button
          type="button"
          onClick={handleAdd}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-brand-primary px-3 py-2.5 text-sm font-semibold text-brand-primary transition-colors hover:bg-brand-surface"
        >
          <Plus size={16} aria-hidden="true" />
          Add email
        </button>
      </div>

      {message && (
        <span role="alert" className="text-xs font-normal text-red-700">
          {message}
        </span>
      )}
      <span className="text-xs font-normal text-gray-500">Add as many addresses as the office needs.</span>
    </div>
  )
}
