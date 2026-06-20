import type { AircraftId, ClientType } from '../types'
import { AIRCRAFT, getAircraft } from '../constants'
import { formatUSD } from '../lib/format'
import { GlassCard } from './ui/GlassCard'
import { SegmentedControl } from './ui/SegmentedControl'

interface AircraftClientCardProps {
  aircraftId: AircraftId
  clientType: ClientType
  onAircraftChange: (id: AircraftId) => void
  onClientTypeChange: (type: ClientType) => void
}

/** Section 1 — Aircraft selection, revenue rate display, client type. */
export function AircraftClientCard({
  aircraftId,
  clientType,
  onAircraftChange,
  onClientTypeChange,
}: AircraftClientCardProps) {
  const aircraft = getAircraft(aircraftId)

  return (
    <GlassCard title="Aircraft & Client">
      <div className="grid gap-4 sm:grid-cols-3">
        {/* Aircraft dropdown */}
        <label className="block">
          <span className="mb-1 block text-xs font-medium tracking-wide text-soft-grey uppercase">
            Aircraft Type
          </span>
          <div className="relative">
            <select
              value={aircraftId}
              onChange={(e) => onAircraftChange(e.target.value as AircraftId)}
              className="w-full appearance-none rounded-lg border border-white/10 bg-black/20 px-3 py-1.5 text-sm text-warm-white outline-none transition-colors focus:border-falcon-red/70 focus:bg-black/30"
            >
              {AIRCRAFT.map((a) => (
                <option key={a.id} value={a.id} className="bg-warm-black">
                  {a.label}
                </option>
              ))}
            </select>
            <span className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-soft-grey">
              ▾
            </span>
          </div>
        </label>

        {/* Selected revenue hourly rate */}
        <div className="block">
          <span className="mb-1 block text-xs font-medium tracking-wide text-soft-grey uppercase">
            Revenue Hourly Rate
          </span>
          <div className="flex items-baseline gap-2 rounded-lg border border-white/10 bg-black/10 px-3 py-1.5">
            <span className="text-base font-semibold tracking-tight text-warm-white tabular-nums">
              {formatUSD(aircraft.hourlyRate)}
            </span>
            <span className="text-xs text-soft-grey">/ hr</span>
          </div>
        </div>

        {/* Client type segmented control */}
        <div className="block">
          <span className="mb-1 block text-xs font-medium tracking-wide text-soft-grey uppercase">
            Client Type
          </span>
          <SegmentedControl<ClientType>
            ariaLabel="Client type"
            options={[
              { value: 'Direct', label: 'Direct' },
              { value: 'Broker', label: 'Broker' },
            ]}
            value={clientType}
            onChange={onClientTypeChange}
          />
        </div>
      </div>

      <p className="mt-3 text-xs leading-relaxed text-soft-grey/70">
        Aircraft rates are revenue flight selling rates only — not internal
        operating cost.
      </p>
    </GlassCard>
  )
}
