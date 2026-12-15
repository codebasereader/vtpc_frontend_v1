import { useEffect, useState } from 'react'
import { useNavigate, useParams, Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { getStaff, createStaff, updateStaff } from '../../../../api/staffApi'
import { ROUTES } from '../../../../constants/routes'
import Button from '../../../../components/Button'

const inputClass =
  'rounded-lg border border-brand-divider px-3 py-2.5 text-sm outline-none transition-colors focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/15'

export default function GoverningCouncilForm() {
  const { id } = useParams()
  const isEditMode = Boolean(id)
  const navigate = useNavigate()

  const [name, setName] = useState('')
  const [role, setRole] = useState('')
  const [nameKn, setNameKn] = useState('')
  const [roleKn, setRoleKn] = useState('')
  const [order, setOrder] = useState(1)

  const [isLoading, setIsLoading] = useState(isEditMode)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!isEditMode) return
    let isMounted = true
    getStaff()
      .then((staff) => {
        const member = staff.find((item) => item.id === id)
        if (!isMounted) return
        if (!member) {
          setError('Member not found.')
          return
        }
        setName(member.name || '')
        setRole(member.role || '')
        setNameKn(member.nameKn || '')
        setRoleKn(member.roleKn || '')
        setOrder(member.order ?? 1)
      })
      .catch((err) => {
        if (isMounted) setError(err.message || 'Failed to load member.')
      })
      .finally(() => {
        if (isMounted) setIsLoading(false)
      })
    return () => {
      isMounted = false
    }
  }, [id, isEditMode])

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    setIsSubmitting(true)
    try {
      const payload = { name, role, nameKn, roleKn, group: 'governing-council', order }
      if (isEditMode) {
        await updateStaff(id, payload)
      } else {
        await createStaff(payload)
      }
      navigate(ROUTES.ADMIN_GOVERNING_COUNCIL)
    } catch (err) {
      setError(err.message || 'Failed to save member.')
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
        to={ROUTES.ADMIN_GOVERNING_COUNCIL}
        className="inline-flex items-center gap-1.5 text-sm text-gray-600 hover:text-brand-primary"
      >
        <ArrowLeft size={16} />
        Back to Governing Council
      </Link>

      <h1 className="mt-3 text-2xl font-bold text-brand-dark">
        {isEditMode ? 'Edit Council Member' : 'Add Council Member'}
      </h1>

      <form onSubmit={handleSubmit} className="mt-6 flex max-w-lg flex-col gap-4">
        {error && (
          <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">
            {error}
          </p>
        )}

        <label className="flex flex-col gap-1.5 text-sm font-medium text-brand-dark">
          <span>Member (name / office held)<span className="text-red-600" aria-hidden="true"> *</span></span>
          <textarea
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            rows={2}
            placeholder="e.g. Commissioner for Industrial Development and Director for Industries & Commerce"
            className={inputClass}
          />
        </label>

        <label className="flex flex-col gap-1.5 text-sm font-medium text-brand-dark">
          <span>Designation<span className="text-red-600" aria-hidden="true"> *</span></span>
          <input
            type="text"
            value={role}
            onChange={(e) => setRole(e.target.value)}
            required
            placeholder="e.g. Chairman"
            className={inputClass}
          />
        </label>

        <label className="flex flex-col gap-1.5 text-sm font-medium text-brand-dark">
          Member in Kannada (ಕನ್ನಡ)
          <textarea
            value={nameKn}
            onChange={(e) => setNameKn(e.target.value)}
            rows={2}
            className={inputClass}
          />
        </label>

        <label className="flex flex-col gap-1.5 text-sm font-medium text-brand-dark">
          Designation in Kannada (ಕನ್ನಡ)
          <input
            type="text"
            value={roleKn}
            onChange={(e) => setRoleKn(e.target.value)}
            className={inputClass}
          />
          <span className="text-xs font-normal text-gray-500">Optional — English is shown if left empty.</span>
        </label>

        <label className="flex flex-col gap-1.5 text-sm font-medium text-brand-dark">
          <span>Sl.No. (order)<span className="text-red-600" aria-hidden="true"> *</span></span>
          <input
            type="number"
            value={order}
            onChange={(e) => setOrder(Number(e.target.value))}
            required
            min={1}
            className={inputClass}
          />
        </label>

        <div className="mt-2 flex gap-3">
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Saving…' : isEditMode ? 'Save Changes' : 'Create Member'}
          </Button>
          <Button type="button" variant="secondary" onClick={() => navigate(ROUTES.ADMIN_GOVERNING_COUNCIL)}>
            Cancel
          </Button>
        </div>
      </form>
    </div>
  )
}
