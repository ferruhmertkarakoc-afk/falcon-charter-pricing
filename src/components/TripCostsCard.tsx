import { safeNum, formatUSD } from '../lib/format'
import type { ClientType, TripCosts } from '../types'
import { GlassCard } from './ui/GlassCard'
import { NumberField } from './ui/NumberField'

interface TripCostsCardProps {
  costs: TripCosts
  clientType: ClientType
  nightsOfStay: number
  totalFlightHours: number
  onChange: (patch: Partial<TripCosts>) => void
  onNightsOfStayChange: (value: number) => void
}

function SectionLabel({ children }: { children: string }) {
  return (
    <p className="mb-1.5 text-[10px] font-semibold tracking-widest text-soft-grey/50 uppercase">
      {children}
    </p>
  )
}

function Separator() {
  return <div className="col-span-full h-px bg-white/[0.07]" />
}

/** Section 3 — aggregate trip costs (whole trip, not per leg). */
export function TripCostsCard({
  costs,
  clientType,
  nightsOfStay,
  totalFlightHours,
  onChange,
  onNightsOfStayChange,
}: TripCostsCardProps) {
  const brokerDisabled = clientType === 'Direct'

  const fuelBurn = safeNum(costs.fuelBurnGph)
  const fuelPrice = safeNum(costs.fuelPricePerGallon)
  const fuelAutoActive = fuelBurn > 0 && fuelPrice > 0
  const totalGallons = fuelBurn * totalFlightHours
  const computedFuelCost = fuelAutoActive ? totalGallons * fuelPrice : 0

  return (
    <GlassCard title="Trip Costs" subtitle="Aggregate costs for the whole trip">
      <div className="flex flex-col gap-4">

        {/* ── Fuel ── */}
        <div>
          <SectionLabel>Fuel</SectionLabel>
          <div className="grid grid-cols-2 gap-x-3 gap-y-2.5 sm:grid-cols-4">
            <NumberField
              label="Burn Rate"
              suffix="gal/hr"
              value={costs.fuelBurnGph}
              onChange={(v) => onChange({ fuelBurnGph: v })}
              placeholder="0"
            />
            <NumberField
              label="Price / Gallon"
              prefix="$"
              value={costs.fuelPricePerGallon}
              onChange={(v) => onChange({ fuelPricePerGallon: v })}
              placeholder="0.00"
            />
            {fuelAutoActive ? (
              <div className="col-span-2 flex items-end pb-0.5">
                <div className="w-full rounded-lg border border-white/[0.08] bg-white/[0.04] px-3 py-2">
                  <p className="text-[10px] font-semibold tracking-widest text-soft-grey/50 uppercase mb-0.5">
                    Computed Fuel Cost
                  </p>
                  <p className="text-sm text-soft-grey/70">
                    <span className="text-warm-white font-medium tabular-nums">
                      {Math.round(totalGallons).toLocaleString()} gal
                    </span>
                    <span className="mx-1 text-soft-grey/40">×</span>
                    <span className="text-warm-white font-medium tabular-nums">
                      ${fuelPrice.toFixed(2)}/gal
                    </span>
                    <span className="mx-1.5 text-soft-grey/40">=</span>
                    <span className="font-semibold text-falcon-gold tabular-nums">
                      {formatUSD(computedFuelCost)}
                    </span>
                  </p>
                </div>
              </div>
            ) : (
              <NumberField
                label="Fuel Cost (manual)"
                prefix="$"
                value={costs.fuelCost}
                onChange={(v) => onChange({ fuelCost: v })}
                placeholder="0"
              />
            )}
          </div>
        </div>

        <div className="h-px bg-white/[0.07]" />

        {/* ── Ground Handling ── */}
        <div>
          <SectionLabel>Ground Handling</SectionLabel>
          <div className="grid grid-cols-2 gap-x-3 gap-y-2.5 sm:grid-cols-3">
            <NumberField
              label="Handling"
              prefix="$"
              value={costs.handling}
              onChange={(v) => onChange({ handling: v })}
            />
            <NumberField
              label="Landing"
              prefix="$"
              value={costs.landing}
              onChange={(v) => onChange({ landing: v })}
            />
            <NumberField
              label="Parking"
              prefix="$"
              value={costs.parking}
              onChange={(v) => onChange({ parking: v })}
            />
          </div>
        </div>

        <div className="h-px bg-white/[0.07]" />

        {/* ── Crew & Catering ── */}
        <div>
          <SectionLabel>Crew & Catering</SectionLabel>
          <div className="grid grid-cols-2 gap-x-3 gap-y-2.5 sm:grid-cols-3">
            <NumberField
              label="Crew"
              prefix="$"
              value={costs.crew}
              onChange={(v) => onChange({ crew: v })}
            />
            <NumberField
              label="Catering"
              prefix="$"
              value={costs.catering}
              onChange={(v) => onChange({ catering: v })}
            />
            <NumberField
              label="Nights of Stay"
              suffix="nts"
              value={nightsOfStay}
              onChange={onNightsOfStayChange}
              placeholder="0"
            />
          </div>
        </div>

        <div className="h-px bg-white/[0.07]" />

        {/* ── Permits & Other ── */}
        <div>
          <SectionLabel>Permits & Other</SectionLabel>
          <div className="grid grid-cols-2 gap-x-3 gap-y-2.5 sm:grid-cols-3">
            <NumberField
              label="Permit / Nav"
              prefix="$"
              value={costs.permitNav}
              onChange={(v) => onChange({ permitNav: v })}
            />
            <NumberField
              label="Other"
              prefix="$"
              value={costs.other}
              onChange={(v) => onChange({ other: v })}
            />
          </div>
        </div>

        <div className="h-px bg-white/[0.07]" />

        {/* ── Commissions ── */}
        <div>
          <SectionLabel>Commissions</SectionLabel>
          <div className="grid grid-cols-2 gap-x-3 gap-y-2.5 sm:grid-cols-3">
            <NumberField
              label="Sales Comm."
              suffix="%"
              value={costs.salesCommissionPct}
              onChange={(v) => onChange({ salesCommissionPct: v })}
            />
            <NumberField
              label="Broker Comm."
              suffix="%"
              value={costs.brokerCommissionPct}
              disabled={brokerDisabled}
              onChange={(v) => onChange({ brokerCommissionPct: v })}
            />
          </div>
          {brokerDisabled && (
            <p className="mt-2 text-xs text-soft-grey/60">
              Broker commission disabled for Direct clients.
            </p>
          )}
        </div>

      </div>
    </GlassCard>
  )
}
