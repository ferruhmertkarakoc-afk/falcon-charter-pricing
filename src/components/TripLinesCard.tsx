import { AnimatePresence, motion } from 'framer-motion'
import type { FlightType, TripLine } from '../types'
import { lineRevenue } from '../lib/pricing'
import { formatUSD } from '../lib/format'
import { GlassCard } from './ui/GlassCard'
import { SegmentedControl } from './ui/SegmentedControl'
import { TextField } from './ui/TextField'
import { NumberField } from './ui/NumberField'

interface TripLinesCardProps {
  lines: TripLine[]
  hourlyRate: number
  onUpdateLine: (id: string, patch: Partial<TripLine>) => void
  onDeleteLine: (id: string) => void
  onAddLine: () => void
}

const FLIGHT_TYPE_OPTIONS: { value: FlightType; label: string }[] = [
  { value: 'Revenue Flight', label: 'Revenue' },
  { value: 'Positioning Flight', label: 'Positioning' },
]

/** Section 2 — editable flight legs table with add / delete. */
export function TripLinesCard({
  lines,
  hourlyRate,
  onUpdateLine,
  onDeleteLine,
  onAddLine,
}: TripLinesCardProps) {
  return (
    <GlassCard
      title="Trip Lines"
      subtitle="One editable line per flight leg"
      headerRight={
        <button
          type="button"
          onClick={onAddLine}
          className="cursor-pointer rounded-full bg-falcon-burgundy px-4 py-2 text-sm font-medium text-warm-white shadow-lg shadow-falcon-red-deep/40 transition-colors hover:bg-falcon-red"
        >
          + Add Trip Line
        </button>
      }
    >
      {/* Column headers (desktop only) */}
      <div className="hidden grid-cols-[2rem_1fr_1fr_minmax(11rem,auto)_5rem_5rem_7rem_2rem] items-center gap-3 px-1 pb-2 text-xs font-medium tracking-wide text-soft-grey/70 uppercase lg:grid">
        <span>#</span>
        <span>From</span>
        <span>To</span>
        <span>Flight Type</span>
        <span className="text-right">Hours</span>
        <span className="text-right">Pax</span>
        <span className="text-right">Revenue</span>
        <span />
      </div>

      <div className="flex flex-col gap-3">
        <AnimatePresence initial={false}>
        {lines.map((line, index) => {
          const revenue = lineRevenue(line, hourlyRate)
          return (
            <motion.div
              key={line.id}
              initial={{ opacity: 0, height: 0, y: -8 }}
              animate={{ opacity: 1, height: 'auto', y: 0 }}
              exit={{ opacity: 0, height: 0, y: -8 }}
              transition={{ duration: 0.72, ease: [0.25, 0.1, 0.25, 1] }}
              style={{ overflow: 'hidden' }}
            >
            <div
              className="rounded-2xl border border-white/[0.07] bg-black/[0.08] p-3 lg:border-transparent lg:bg-transparent lg:p-1"
            >
            <div className="grid grid-cols-2 items-center gap-3 lg:grid-cols-[2rem_1fr_1fr_minmax(11rem,auto)_5rem_5rem_7rem_2rem]">
              <span className="order-1 text-sm font-medium text-soft-grey tabular-nums lg:text-center">
                {index + 1}
              </span>

              <TextField
                className="order-3 lg:order-2"
                value={line.from}
                placeholder="OMDW"
                uppercase
                onChange={(v) => onUpdateLine(line.id, { from: v })}
              />
              <TextField
                className="order-4 lg:order-3"
                value={line.to}
                placeholder="OERK"
                uppercase
                onChange={(v) => onUpdateLine(line.id, { to: v })}
              />

              <div className="order-5 col-span-2 lg:order-4 lg:col-span-1">
                <SegmentedControl<FlightType>
                  size="sm"
                  ariaLabel={`Flight type for leg ${index + 1}`}
                  options={FLIGHT_TYPE_OPTIONS}
                  value={line.flightType}
                  onChange={(v) => onUpdateLine(line.id, { flightType: v })}
                />
              </div>

              <NumberField
                className="order-6 lg:order-5"
                value={line.flightHours}
                onChange={(v) => onUpdateLine(line.id, { flightHours: v })}
                placeholder="0.0"
              />

              {/* Passengers — Revenue legs only */}
              {line.flightType === 'Revenue Flight' ? (
                <NumberField
                  className="order-7 lg:order-6"
                  value={line.passengers}
                  onChange={(v) => onUpdateLine(line.id, { passengers: v })}
                  placeholder="0"
                />
              ) : (
                <div
                  className="order-7 flex items-center justify-end px-1 lg:order-6"
                  title="Passengers apply to revenue flights only"
                >
                  <span className="text-sm text-soft-grey/40">—</span>
                </div>
              )}

              <div className="order-8 flex items-center justify-end px-1 lg:order-7">
                <span className="text-sm font-medium text-aircraft-silver tabular-nums">
                  {formatUSD(revenue)}
                </span>
              </div>

              <button
                type="button"
                aria-label={`Delete leg ${index + 1}`}
                onClick={() => onDeleteLine(line.id)}
                className="order-2 flex h-8 w-8 items-center justify-center justify-self-end rounded-lg border border-white/10 text-soft-grey transition-colors hover:border-falcon-red/50 hover:bg-falcon-red-deep/30 hover:text-warm-white lg:order-8"
              >
                ✕
              </button>
            </div>

            {/* Chargeable positioning sub-row */}
            {line.flightType === 'Positioning Flight' && (
              <div className="mt-2 flex flex-wrap items-center gap-3 border-t border-white/5 pt-2 pl-1">
                <span className="text-xs text-soft-grey/70">Chargeable to customer?</span>
                <SegmentedControl<'No' | 'Yes'>
                  size="sm"
                  options={[
                    { value: 'No', label: 'No' },
                    { value: 'Yes', label: 'Yes' },
                  ]}
                  value={line.chargeablePositioning ? 'Yes' : 'No'}
                  onChange={(v) => {
                    const chargeable = v === 'Yes'
                    onUpdateLine(line.id, {
                      chargeablePositioning: chargeable,
                      // Default coefficient to 1.0 when first enabling chargeable
                      ...(chargeable && !line.positioningRateCoeff
                        ? { positioningRateCoeff: 1.0 }
                        : {}),
                    })
                  }}
                />
                {line.chargeablePositioning && (
                  <>
                    <span className="text-xs text-soft-grey/70">Rate coefficient</span>
                    <div className="w-24">
                      <NumberField
                        value={line.positioningRateCoeff}
                        placeholder="1.0"
                        onChange={(v) =>
                          onUpdateLine(line.id, { positioningRateCoeff: v })
                        }
                      />
                    </div>
                    <span className="text-xs text-soft-grey/50">
                      = {formatUSD(lineRevenue(line, hourlyRate))}
                    </span>
                  </>
                )}
              </div>
            )}
            </div>
            </motion.div>
          )
        })}
        </AnimatePresence>

        {lines.length === 0 && (
          <p className="rounded-2xl border border-dashed border-white/10 px-4 py-8 text-center text-sm text-soft-grey">
            No trip lines. Add a flight leg to begin pricing.
          </p>
        )}
      </div>
    </GlassCard>
  )
}
