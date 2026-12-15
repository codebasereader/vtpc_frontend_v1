// Turns one published market release back into a readable Excel workbook, so staff can
// download exactly what is live on the website for a period (to check it, or to keep a copy).
// It is a report of the published figures, not the upload template.

const head = (value) => ({ value, fontWeight: 'bold', backgroundColor: '#E8EEF7', wrap: true, alignVertical: 'center' })
const num = (value) => ({ value: typeof value === 'number' ? value : null, type: Number, format: '#,##0.00' })
const text = (value) => ({ value: value == null ? '' : String(value), type: String })

function entriesOf(map) {
  return map && typeof map === 'object' ? Object.entries(map) : []
}

/** Excel sheet names: at most 31 characters, none of  \ / ? * [ ] : */
const safeSheetName = (name) => name.replace(/[\\/?*[\]:]/g, ' ').slice(0, 31)

export function marketReleaseFileName(release) {
  return `VTPC-Market-Data-${release.key}.xlsx`
}

/** Sheets for `write-excel-file`. */
export function buildReleaseSheets(release) {
  const unit = release.unit || 'USD Mn'
  const previous = release.previousLabel || 'Previous'
  const current = release.label || 'Current'
  const sheets = []

  sheets.push({
    sheet: 'Period',
    columns: [{ width: 22 }, { width: 40 }],
    data: [
      [head('Item'), head('Value')],
      [text('Period'), text(release.label)],
      [text('Compared with'), text(release.previousLabel)],
      [text('Unit'), text(unit)],
      [text('Source'), text(release.source)],
      [text(`Karnataka total — ${previous}`), num(release.totals?.previous)],
      [text(`Karnataka total — ${current}`), num(release.totals?.current)],
    ],
  })

  const districts = release.districts || []
  if (districts.length > 0) {
    sheets.push({
      sheet: 'Districts',
      columns: [{ width: 28 }, { width: 18 }, { width: 18 }, { width: 16 }, { width: 70 }],
      data: [
        [head('District'), head(`${previous} (${unit})`), head(`${current} (${unit})`), head('Variation (%)'), head('Major products')],
        ...districts.map((d) => [text(d.name), num(d.previous), num(d.current), num(d.variation), text(d.majorProducts)]),
      ],
    })
  }

  const sectorStates = release.sectorStates || []
  if (sectorStates.length > 0) {
    const states = release.states?.length ? release.states : [...new Set(sectorStates.flatMap((row) => Object.keys(row.values || {})))]
    sheets.push({
      sheet: 'Sector by State',
      columns: [{ width: 42 }, ...states.flatMap(() => [{ width: 16 }, { width: 16 }])],
      data: [
        [head('Sector'), ...states.flatMap((state) => [head(`${state} — ${previous}`), head(`${state} — ${current}`)])],
        ...sectorStates.map((row) => [
          text(row.sector),
          ...states.flatMap((state) => [num(row.values?.[state]?.previous), num(row.values?.[state]?.current)]),
        ]),
      ],
    })
  }

  const sectorDistricts = release.sectorDistricts || []
  if (sectorDistricts.length > 0) {
    const names = [...new Set(sectorDistricts.flatMap((row) => entriesOf(row.values).map(([name]) => name)))].sort()
    sheets.push({
      sheet: 'Sector by District',
      columns: [{ width: 42 }, { width: 12 }, { width: 14 }, ...names.map(() => ({ width: 16 }))],
      data: [
        [head('Sector'), head('HS code'), head(`Total (${unit})`), ...names.map(head)],
        ...sectorDistricts.map((row) => [
          text(row.sector),
          text(row.hsCode),
          num(row.total),
          ...names.map((name) => num(row.values?.[name])),
        ]),
      ],
    })
  }

  const countries = release.countryDistricts || []
  if (countries.length > 0) {
    sheets.push({
      sheet: safeSheetName('Country by District'),
      columns: [{ width: 28 }, { width: 30 }, { width: 18 }, { width: 18 }],
      data: [
        [head('District'), head('Country'), head(`${previous} (${unit})`), head(`${current} (${unit})`)],
        ...countries.map((row) => [text(row.district), text(row.country), num(row.previous), num(row.current)]),
      ],
    })
  }

  return sheets
}

/** Builds the workbook in the browser and starts the download. */
export async function downloadMarketRelease(release) {
  const { default: writeExcelFile } = await import('write-excel-file/browser')
  await writeExcelFile(buildReleaseSheets(release)).toFile(marketReleaseFileName(release))
}
