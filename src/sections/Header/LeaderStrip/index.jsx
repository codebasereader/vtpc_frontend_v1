import { useSelector } from 'react-redux'
import { getBilingualText } from '../../../lib/bilingual'
import { selectLanguage } from '../../../redux/slices/localeSlice'

// One leader: gold-ringed photo with the red name and small designation below it.
export default function LeaderCard({ leader }) {
  const locale = useSelector(selectLanguage)
  if (!leader) return null

  // Falls back to English whenever a record's Kannada text hasn't
  // been filled in yet, rather than showing blank.
  const name = getBilingualText(leader.name, locale) || getBilingualText(leader.name, 'en')
  const designation =
    getBilingualText(leader.designation, locale) || getBilingualText(leader.designation, 'en')

  return (
    <div className={'flex min-w-0 flex-col items-center gap-2 text-center'}>
      {leader.photo ? (
        <img
          src={leader.photo}
          alt={name}
          className="h-20 w-20 shrink-0 rounded-full object-cover ring-2 ring-brand-gold ring-offset-2 sm:h-28 sm:w-28"
        />
      ) : (
        <span className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-brand-page text-lg font-semibold text-brand-navy ring-2 ring-brand-gold ring-offset-2 sm:h-28 sm:w-28">
          {name.charAt(0)}
        </span>
      )}
      <div className="min-w-0 sm:max-w-[200px]">
        <p className="text-sm font-bold leading-tight text-brand-primary sm:text-base">{name}</p>
        <p className="text-xs leading-snug text-gray-600">{designation}</p>
      </div>
    </div>
  )
}
