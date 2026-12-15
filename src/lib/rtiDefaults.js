import { ROUTES } from '../constants/routes'
import { common } from '../language/common'

// The RTI links the website has always shown. The first three have an address; the last three
// (4(1) A, 4(1) B, the PIO notification) are documents that still need a PDF or link from the admin.
export const DEFAULT_RTI_ITEMS = [
  { key: 'login', link: 'https://rtionline.karnataka.gov.in/index.php?lan=M' },
  { key: 'manual', link: 'https://ceg.karnataka.gov.in/assets/front/pdf/rti%20manual/RTI%20Manual%20English.pdf' },
  { key: 'online', link: 'https://rtionline.karnataka.gov.in/index.php?lan=E' },
  { key: 'section4_1A', link: '' },
  { key: 'section4_1B', link: '' },
  { key: 'pioNotification', link: '' },
]

/** Same items as admin rows: titles in both languages, in display order. */
export const defaultRtiRows = DEFAULT_RTI_ITEMS.map((item, index) => ({
  titleEn: common.rti[item.key].en,
  titleKn: common.rti[item.key].kn,
  order: index + 1,
  type: item.link ? 'link' : 'none',
  link: item.link,
  file: null,
}))

// Where an unmapped entry sends visitors until a PDF or link is attached.
export const RTI_FALLBACK_HREF = ROUTES.DOWNLOADS
