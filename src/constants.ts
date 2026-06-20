import type { Aircraft, AircraftId, AppState, TripLine } from './types'

// ----------------------------------------------------------------------------
// Aircraft revenue rates (USD per flight hour).
// These are REVENUE FLIGHT SELLING RATES only — not internal operating cost.
// In a later phase this list becomes a fetched aircraft database.
// ----------------------------------------------------------------------------
export const AIRCRAFT: Aircraft[] = [
  { id: 'challenger', label: 'Challenger', hourlyRate: 5000 },
  { id: 'legacy', label: 'Legacy', hourlyRate: 6000 },
  { id: 'g450', label: 'G450', hourlyRate: 6500 },
  { id: 'g550', label: 'G550', hourlyRate: 7500 },
  { id: 'global6500', label: 'Global 6500', hourlyRate: 13000 },
  { id: 'global7500', label: 'Global 7500', hourlyRate: 15000 },
]

export function getAircraft(id: AircraftId): Aircraft {
  return AIRCRAFT.find((a) => a.id === id) ?? AIRCRAFT[0]
}

let lineCounter = 0
/** Stable unique id generator for trip lines (no external deps). */
export function makeLineId(): string {
  lineCounter += 1
  return `line-${lineCounter}`
}

function defaultTripLines(): TripLine[] {
  return [
    {
      id: makeLineId(),
      from: 'OERK',
      to: 'OMDW',
      flightType: 'Positioning Flight',
      flightHours: 2.5,
      passengers: 0,
      chargeablePositioning: true,
      positioningRateCoeff: 1.2,
    },
    {
      id: makeLineId(),
      from: 'OMDW',
      to: 'KLAX',
      flightType: 'Revenue Flight',
      flightHours: 16.5,
      passengers: 6,
      chargeablePositioning: false,
      positioningRateCoeff: 1.0,
    },
    {
      id: makeLineId(),
      from: 'KLAX',
      to: 'OMDW',
      flightType: 'Revenue Flight',
      flightHours: 16.5,
      passengers: 6,
      chargeablePositioning: false,
      positioningRateCoeff: 1.0,
    },
  ]
}

/** Factory so every reset / mount gets a fresh, independent state object. */
export function createDefaultState(): AppState {
  return {
    aircraftId: 'global7500',
    clientType: 'Broker',
    nightsOfStay: 0,
    lines: defaultTripLines(),
    costs: {
      fuelBurnGph: 390,
      fuelPricePerGallon: 8.5,
      fuelCost: 0,
      handling: 10000,
      landing: 5000,
      parking: 5000,
      crew: 5000,
      catering: 8000,
      permitNav: 1000,
      other: 0,
      brokerCommissionPct: 5,
      salesCommissionPct: 3,
      targetMarginPct: 30,
    },
  }
}
