// ----------------------------------------------------------------------------
// Domain types for the Falcon Charter Pricing Tool (Phase 1)
// Kept deliberately small and explicit so later phases can extend them
// (aircraft database, airport cost database, multi-currency, etc.).
// ----------------------------------------------------------------------------

export type AirportType = 'large' | 'medium' | 'small' | 'heliport'

export interface Airport {
  icao: string
  iata: string
  name: string
  city: string
  country: string
  /** Elevation above MSL in feet. */
  elevation: number
  type: AirportType
  /** Decimal degrees, WGS-84. */
  lat: number
  lon: number
}

export type AircraftId =
  | 'challenger'
  | 'legacy'
  | 'g450'
  | 'g550'
  | 'global6500'
  | 'global7500'

export interface Aircraft {
  id: AircraftId
  /** Display name, e.g. "Global 7500" */
  label: string
  /** Revenue flight selling rate in USD per flight hour */
  hourlyRate: number
}

export type ClientType = 'Direct' | 'Broker'

export type FlightType = 'Revenue Flight' | 'Positioning Flight'

export interface TripLine {
  id: string
  from: string
  to: string
  flightType: FlightType
  flightHours: number
  /** Number of passengers — captured for Revenue Flight legs only. */
  passengers: number
  /** Whether this positioning leg is billed to the customer. */
  chargeablePositioning: boolean
  /** Multiplier applied to the aircraft hourly rate for chargeable positioning. */
  positioningRateCoeff: number
  // Revenue amount is intentionally derived (see lib/pricing.ts), not stored.
}

export interface TripCosts {
  /** Fuel burn rate in gallons per hour for this tail. */
  fuelBurnGph: number
  /** Jet-A price per US gallon at the time of quoting. */
  fuelPricePerGallon: number
  /** Manual fuel cost override — used only when burn rate or price per gallon is 0. */
  fuelCost: number
  handling: number
  landing: number
  parking: number
  crew: number
  catering: number
  permitNav: number
  other: number
  /** Percentage, e.g. 5 means 5% */
  brokerCommissionPct: number
  /** Charter sales dept commission, % of selling price. Internal cost. */
  salesCommissionPct: number
  /** When > 0, back-calculates the selling price to achieve this gross margin %. */
  targetMarginPct: number
}

export interface AppState {
  aircraftId: AircraftId
  clientType: ClientType
  /** Number of nights the trip stays over (informational in Phase 1). */
  nightsOfStay: number
  lines: TripLine[]
  costs: TripCosts
}

/** Full set of computed pricing values (single source of truth for the UI). */
export interface PricingTotals {
  totalRevenueHours: number
  totalPositioningHours: number
  totalFlightHours: number
  revenueFlightPrice: number
  fuelCost: number
  tripExternalCosts: number
  overnightCost: number
  directTripCost: number
  baseSellingPrice: number
  brokerCommissionAmount: number
  salesCommissionAmount: number
  suggestedSellingPrice: number
  totalCost: number
  grossMargin: number
  grossMarginPct: number
}
