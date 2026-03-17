export function formatDateTime(value, language = 'en') {
  if (!value) {
    return '--'
  }

  return new Intl.DateTimeFormat(language === 'hi' ? 'hi-IN' : 'en-IN', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(new Date(value))
}

export function formatNumber(value, maximumFractionDigits = 1, language = 'en') {
  if (value === null || value === undefined || Number.isNaN(Number(value))) {
    return '--'
  }

  return new Intl.NumberFormat(language === 'hi' ? 'hi-IN' : 'en-IN', {
    maximumFractionDigits,
  }).format(Number(value))
}

export function formatRelativeTime(value, language = 'en') {
  if (!value) {
    return '--'
  }

  const diffMs = new Date(value).getTime() - Date.now()
  const minutes = Math.round(diffMs / 60000)
  const formatter = new Intl.RelativeTimeFormat(language === 'hi' ? 'hi-IN' : 'en-IN', { numeric: 'auto' })

  if (Math.abs(minutes) < 60) {
    return formatter.format(minutes, 'minute')
  }

  const hours = Math.round(minutes / 60)
  if (Math.abs(hours) < 24) {
    return formatter.format(hours, 'hour')
  }

  const days = Math.round(hours / 24)
  return formatter.format(days, 'day')
}

export function sentenceCase(value) {
  if (!value) {
    return '--'
  }

  return value
    .toString()
    .replace(/_/g, ' ')
    .toLowerCase()
    .replace(/(^\w|\s\w)/g, (char) => char.toUpperCase())
}

export function normalizePhone(value) {
  return value.trim()
}
