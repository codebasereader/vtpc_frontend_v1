import { useEffect, useRef } from 'react'
import { useSelector } from 'react-redux'
import mapMarkup from '../../../assets/karnataka-districts-map.svg?raw'
import { selectLanguage } from '../../../redux/slices/localeSlice'
import { KARNATAKA_DISTRICTS, districtName } from '../../../constants/districts'

const SELECTED_COLOR = '#c83744'

// Vivid but still friendly tints so the map pops against the white card, without
// competing with the solid crimson used for the selected district.
const DISTRICT_COLORS = [
  '#f58ea0',
  '#6fa8ec',
  '#f8c24e',
  '#f7a05f',
  '#55c6b2',
  '#a98cee',
  '#8fd45f',
  '#f56fae',
]

// Below this area (in the SVG's own viewBox units) a district's shape is
// too small for an inline label to fit without spilling into neighbors —
// those districts still get a name via hover tooltip (native `title`) and
// the panel once selected.
const MIN_LABEL_AREA = 900

// The three Bengaluru-area districts are packed tightly (Urban sits inside Rural, South is
// directly below), so their labels are stacked on two lines (same font size as every other district) with a nudge from the centre of the shape
// so they stay inside their own district and don't collide. Davangere's label is nudged up so
// it doesn't run into Chitradurga.
// dx / dy are in the SVG's own units; `text` falls back to the SVG's title.
const LABEL_FONT_SIZE = 7
const LABEL_OVERRIDES = {
  'bengaluru-rural': { text: 'Bengaluru\nRural', dx: 0, dy: -14 },
  'bengaluru-urban': { text: 'Bengaluru\nUrban', dx: 0, dy: 2 },
  ramanagara: { text: 'Bengaluru South\n(Ramanagara)', dx: 24, dy: 12 },
  davangere: { dx: 1.5, dy: -12 },
}

// Kannada labels for the stacked districts (the other names are single words/short phrases).
const KN_LABEL_TEXT = {
  'bengaluru-rural': 'ಬೆಂಗಳೂರು\nಗ್ರಾಮಾಂತರ',
  'bengaluru-urban': 'ಬೆಂಗಳೂರು\nನಗರ',
  ramanagara: 'ಬೆಂಗಳೂರು ದಕ್ಷಿಣ\n(ರಾಮನಗರ)',
}

function fillableParts(anchor) {
  // Excludes <path> elements that live inside a <mask> definition — those
  // aren't visible geometry, they're cutout shapes the mask uses, and
  // recoloring them would corrupt the mask's cutout effect.
  return Array.from(anchor.querySelectorAll('path')).filter((path) => !path.closest('mask'))
}

export default function KarnatakaMap({ selectedId, onSelect }) {
  const language = useSelector(selectLanguage)
  const containerRef = useRef(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    function handleClick(event) {
      const link = event.target.closest('[data-district]')
      if (!link) return
      event.preventDefault()
      onSelect(link.getAttribute('data-district'))
    }

    container.addEventListener('click', handleClick)
    return () => container.removeEventListener('click', handleClick)
  }, [onSelect])

  // Assign each district a base color and a name label, once on mount.
  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    // Start clean: React StrictMode (dev) runs this effect twice, which would stack a second
    // copy of every label on top of the first.
    container.querySelectorAll('text[data-map-label]').forEach((el) => el.remove())

    const anchors = container.querySelectorAll('[data-district]')
    anchors.forEach((anchor, index) => {
      const color = DISTRICT_COLORS[index % DISTRICT_COLORS.length]
      anchor.dataset.baseColor = color
      fillableParts(anchor).forEach((path) => {
        path.style.fill = color
        // Crisp white borders between districts instead of the SVG's muted pink outline.
        path.style.stroke = '#ffffff'
        path.style.strokeWidth = '0.9'
      })

      const slug = anchor.getAttribute('data-district')
      const override = LABEL_OVERRIDES[slug]
      const district = KARNATAKA_DISTRICTS.find((d) => d.slug === slug)
      // Keep the SVG's English title so switching back to English restores it.
      if (anchor.dataset.titleEn === undefined) anchor.dataset.titleEn = anchor.getAttribute('title') || ''
      const isKn = language === 'kn' && Boolean(district)
      anchor.setAttribute('title', isKn ? districtName(district, language) : anchor.dataset.titleEn)
      const name = isKn ? (KN_LABEL_TEXT[slug] ?? districtName(district, language)) : (override?.text ?? anchor.dataset.titleEn)
      const svg = anchor.closest('svg')
      if (!name || !svg) return

      try {
        const box = anchor.getBBox()
        if (box.width * box.height < MIN_LABEL_AREA) return

        const label = document.createElementNS('http://www.w3.org/2000/svg', 'text')
        // A line break in a name starts a new line (centred on the same point).
        const lines = name.split('\n')
        const fontSize = override?.fontSize ?? LABEL_FONT_SIZE
        lines.forEach((line, i) => {
          const span = document.createElementNS('http://www.w3.org/2000/svg', 'tspan')
          span.textContent = line
          span.setAttribute('x', String(box.x + box.width / 2 + (override?.dx ?? 0)))
          span.setAttribute('dy', i === 0 ? String(-((lines.length - 1) * fontSize * 0.55)) : String(fontSize * 1.1))
          label.appendChild(span)
        })
        label.setAttribute('x', String(box.x + box.width / 2 + (override?.dx ?? 0)))
        label.setAttribute('y', String(box.y + box.height / 2 + (override?.dy ?? 0)))
        label.setAttribute('text-anchor', 'middle')
        label.setAttribute('dominant-baseline', 'middle')
        label.setAttribute('font-size', String(override?.fontSize ?? LABEL_FONT_SIZE))
        label.setAttribute('font-weight', '600')
        label.setAttribute('fill', '#2d2d2d')
        label.setAttribute('stroke', 'white')
        label.setAttribute('stroke-width', '2.5')
        label.setAttribute('paint-order', 'stroke')
        label.setAttribute('pointer-events', 'none')
        label.setAttribute('data-map-label', '')
        anchor.appendChild(label)
      } catch {
        // getBBox can throw if the element isn't rendered yet (e.g. hidden
        // ancestor) — skip the label for that district rather than crash.
      }
    })
  }, [language])

  // Toggle the selected district's fill between its base color and the
  // solid highlight color.
  useEffect(() => {
    const container = containerRef.current
    if (!container) return
    container.querySelectorAll('[data-district]').forEach((anchor) => {
      const isSelected = anchor.getAttribute('data-district') === selectedId
      anchor.classList.toggle('map-a-selected', isSelected)
      const color = isSelected ? SELECTED_COLOR : anchor.dataset.baseColor
      fillableParts(anchor).forEach((path) => {
        path.style.fill = color
      })
    })
  }, [selectedId, language])

  return (
    <div
      ref={containerRef}
      className="rounded-3xl bg-white p-4 shadow-[0_10px_30px_rgba(15,40,80,0.10)] ring-1 ring-brand-divider/60 md:p-6 [&_.map-a]:cursor-pointer [&_.map-a]:outline-none [&_.map-a]:transition-[filter] [&_.map-a:hover]:brightness-95 [&_.map-a-selected]:brightness-100"
      role="img"
      aria-label="Map of Karnataka districts — select a district to view its export data"
      dangerouslySetInnerHTML={{ __html: mapMarkup }}
    />
  )
}
