// ----------------------------------------------------------------------------
// Formatting + numeric-safety helpers.
// Everything that touches user input or computed numbers funnels through
// safeNum() so the UI never renders NaN or Infinity.
// ----------------------------------------------------------------------------

/** Coerce any value to a finite number; empty / invalid / non-finite -> 0. */
export function safeNum(value: unknown): number {
  if (typeof value === 'number') {
    return Number.isFinite(value) ? value : 0
  }
  if (typeof value === 'string') {
    if (value.trim() === '') return 0
    const n = Number(value)
    return Number.isFinite(n) ? n : 0
  }
  return 0
}

const usdFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
})

/** USD with thousands separators, no cents. e.g. 31605 -> "$31,605". */
export function formatUSD(value: number): string {
  return usdFormatter.format(safeNum(value))
}

/** One-decimal percentage. e.g. 30.0775 -> "30.1%". */
export function formatPercent(value: number): string {
  return `${safeNum(value).toFixed(1)}%`
}

/** One-decimal flight hours. e.g. 4.2 -> "4.2". */
export function formatHours(value: number): string {
  return safeNum(value).toFixed(1)
}
