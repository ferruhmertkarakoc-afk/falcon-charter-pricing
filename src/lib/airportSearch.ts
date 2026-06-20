import type { Airport } from '../types'
import { AIRPORTS } from '../data/airports'

/** Look up a single airport by exact ICAO code (case-insensitive). */
export function findByIcao(icao: string): Airport | undefined {
  if (!icao) return undefined
  const u = icao.toUpperCase()
  return AIRPORTS.find((a) => a.icao === u)
}

/**
 * Score-ranked search across ICAO prefix, IATA prefix, airport name, and city.
 * Returns up to `limit` results, best match first.
 */
export function searchAirports(query: string, limit = 8): Airport[] {
  const raw = query.trim()
  if (raw.length < 2) return []

  const q = raw.toUpperCase()
  const ql = raw.toLowerCase()

  const scored: [Airport, number][] = []

  for (const a of AIRPORTS) {
    let score = 0

    // Exact / prefix matches on codes (highest priority)
    if (a.icao === q)              score = 100
    else if (a.icao.startsWith(q)) score =  80
    else if (a.iata === q)         score =  90
    else if (a.iata.startsWith(q)) score =  70
    else {
      // Substring matches on name and city
      const nl = a.name.toLowerCase()
      const cl = a.city.toLowerCase()

      if (nl.startsWith(ql))      score = 60
      else if (nl.includes(ql))   score = 40

      if (cl.startsWith(ql))      score = Math.max(score, 55)
      else if (cl.includes(ql))   score = Math.max(score, 35)
    }

    if (score > 0) scored.push([a, score])
  }

  return scored
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit)
    .map(([a]) => a)
}
