export function formatRubles(kopecks: number | null | undefined): string {
  if (kopecks === null || kopecks === undefined) return '—'
  return new Intl.NumberFormat('ru-RU', {
    style: 'currency',
    currency: 'RUB',
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(kopecks / 100)
}

export function formatInteger(value: number): string {
  return new Intl.NumberFormat('ru-RU').format(value)
}
