// An office can have several email addresses. The API stores them in its single `email` text field,
// separated by commas, so older single-address records keep working unchanged.
export function parseEmails(value) {
  return String(value || '')
    .split(/[,;\s]+/)
    .map((item) => item.trim())
    .filter(Boolean)
}

export function joinEmails(list) {
  return list.join(', ')
}

export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
