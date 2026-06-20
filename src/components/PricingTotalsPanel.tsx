import { motion } from 'framer-motion'
import type { Aircraft, ClientType, PricingTotals, TripCosts } from '../types'
import { formatHours, formatPercent, formatUSD, safeNum } from '../lib/format'

interface PricingTotalsPanelProps {
  totals: PricingTotals
  aircraft: Aircraft
  clientType: ClientType
  costs: TripCosts
  targetMarginPct: number
  onTargetMarginChange: (value: number) => void
  onReset: () => void
}

function Row({
  label,
  value,
  muted = false,
  indent = false,
}: {
  label: string
  value: string
  muted?: boolean
  indent?: boolean
}) {
  return (
    <div className={'flex items-center justify-between gap-4 py-0.5' + (indent ? ' pl-3' : '')}>
      <span className={'text-sm ' + (muted ? 'text-soft-grey/50' : indent ? 'text-soft-grey/80' : 'text-soft-grey')}>
        {label}
      </span>
      <span
        className={
          'text-sm font-medium tabular-nums ' +
          (muted ? 'text-aircraft-silver/40' : indent ? 'text-warm-white/70' : 'text-warm-white')
        }
      >
        {value}
      </span>
    </div>
  )
}

function Subtotal({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-4 py-1 mt-0.5 border-t border-white/10">
      <span className="text-sm font-semibold text-warm-white">{label}</span>
      <span className="text-sm font-semibold tabular-nums text-warm-white">{value}</span>
    </div>
  )
}

function Divider() {
  return <div className="my-1 h-px bg-white/10" />
}

/** Section 4 — sticky glass panel with hero selling price + gross margin. */
export function PricingTotalsPanel({
  totals,
  aircraft,
  clientType,
  costs,
  targetMarginPct,
  onTargetMarginChange,
  onReset,
}: PricingTotalsPanelProps) {
  const marginPositive = totals.grossMargin >= 0

  return (
    <div className="lg:sticky lg:top-5">
      <div
        className="rounded-2xl border border-white/[0.13] bg-white/[0.09] p-3.5 transition-[border-color,background-color,box-shadow] duration-200 ease-out shadow-[0_4px_24px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.10)] hover:-translate-y-0.5 hover:border-white/[0.20] hover:bg-white/[0.12] hover:shadow-[0_12px_40px_rgba(0,0,0,0.70),inset_0_1px_0_rgba(255,255,255,0.15)]"
        style={{ backdropFilter: 'blur(32px)', WebkitBackdropFilter: 'blur(32px)' }}
      >
        <div>
          <div className="mb-3 flex items-center justify-between gap-4">
            <h2 className="text-lg font-semibold tracking-tight text-warm-white">
              Pricing Totals
            </h2>
            <button
              type="button"
              onClick={onReset}
              className="cursor-pointer rounded-full border border-white/10 px-3 py-1.5 text-xs font-medium text-soft-grey transition-colors hover:border-white/20 hover:text-warm-white"
            >
              Reset
            </button>
          </div>

          {/* Hero metric — Suggested Selling Price */}
          <div className="flex items-end justify-between gap-3 rounded-xl border border-falcon-red/20 bg-gradient-to-br from-falcon-burgundy/25 to-falcon-red-deep/10 p-4">
            <div>
              <span className="text-xs font-medium tracking-widest text-aircraft-silver uppercase">
                Suggested Selling Price
              </span>
              <motion.div
                key={totals.suggestedSellingPrice}
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.66, ease: 'easeOut' }}
                className="mt-0.5 text-3xl font-bold tracking-tight text-warm-white tabular-nums"
              >
                {formatUSD(totals.suggestedSellingPrice)}
              </motion.div>
            </div>
            <div className="text-right">
              <span className="text-xs tracking-wide text-soft-grey/80 uppercase">
                Margin %
              </span>
              <motion.div
                key={totals.grossMarginPct}
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
                className={
                  'text-xl font-semibold tabular-nums ' +
                  (marginPositive ? 'text-falcon-gold' : 'text-red-300')
                }
              >
                {formatPercent(totals.grossMarginPct)}
              </motion.div>
            </div>
          </div>

          {/* Target Margin — prominently placed as a pricing goal setter */}
          <div className="mt-2.5 flex items-center gap-3 rounded-xl border border-falcon-gold/30 bg-falcon-gold/[0.07] px-3.5 py-2.5">
            <div className="flex-1">
              <p className="text-xs font-semibold tracking-widest text-falcon-gold uppercase">
                Target Margin
              </p>
              <p className="mt-0.5 text-[11px] text-soft-grey/60 leading-tight">
                Back-calculates selling price
              </p>
            </div>
            <div className="flex items-center gap-1.5">
              <input
                type="number"
                min={0}
                max={99}
                step={0.5}
                value={targetMarginPct === 0 ? '' : targetMarginPct}
                placeholder="0"
                onChange={(e) => onTargetMarginChange(safeNum(parseFloat(e.target.value)))}
                className="w-16 rounded-lg border border-falcon-gold/40 bg-transparent px-2 py-1.5 text-right text-sm font-semibold tabular-nums text-falcon-gold placeholder:text-soft-grey/30 focus:border-falcon-gold/70 focus:outline-none"
              />
              <span className="text-sm font-medium text-falcon-gold">%</span>
            </div>
          </div>

          {/* Context */}
          <div className="mt-2">
            <Row label="Selected Aircraft" value={aircraft.label} />
            <Row label="Client Type" value={clientType} />
            <Row label="Revenue Hourly Rate" value={`${formatUSD(aircraft.hourlyRate)} / hr`} />
          </div>

          <Divider />

          {/* Hours */}
          <div>
            <Row label="Revenue Flight Hours" value={formatHours(totals.totalRevenueHours)} />
            <Row label="Positioning Flight Hours" value={formatHours(totals.totalPositioningHours)} />
            <Row label="Total Flight Hours" value={formatHours(totals.totalFlightHours)} />
          </div>

          <Divider />

          {/* Revenue */}
          <div>
            <Row label="Revenue Flight Price" value={formatUSD(totals.revenueFlightPrice)} />
          </div>

          <Divider />

          {/* Costs breakdown — each line individually */}
          <div>
            <Row label="Handling" value={formatUSD(costs.handling)} indent muted={costs.handling === 0} />
            <Row label="Landing" value={formatUSD(costs.landing)} indent muted={costs.landing === 0} />
            <Row label="Parking" value={formatUSD(costs.parking)} indent muted={costs.parking === 0} />
            <Row label="Crew" value={formatUSD(costs.crew)} indent muted={costs.crew === 0} />
            <Row label="Catering" value={formatUSD(costs.catering)} indent muted={costs.catering === 0} />
            <Row label="Permit / Nav" value={formatUSD(costs.permitNav)} indent muted={costs.permitNav === 0} />
            <Row label="Other" value={formatUSD(costs.other)} indent muted={costs.other === 0} />
            <Subtotal label="Trip External Costs" value={formatUSD(totals.tripExternalCosts)} />
          </div>

          <Divider />

          <div>
            <Row
              label="Overnight Stay"
              value={totals.overnightCost > 0 ? formatUSD(totals.overnightCost) : '—'}
              muted={totals.overnightCost === 0}
            />
            <Row label="Fuel Cost" value={formatUSD(costs.fuelCost)} />
            <Subtotal label="Direct Trip Cost" value={formatUSD(totals.directTripCost)} />
          </div>

          <Divider />

          <div>
            <Row label="Sales Commission" value={formatUSD(totals.salesCommissionAmount)} />
            <Row
              label="Broker Commission"
              value={formatUSD(totals.brokerCommissionAmount)}
              muted={clientType === 'Direct'}
            />
            <Subtotal label="Total Costs" value={formatUSD(totals.totalCost)} />
          </div>

          <Divider />

          <div>
            <Row label="Suggested Selling Price" value={formatUSD(totals.suggestedSellingPrice)} />
            <div className="flex items-center justify-between gap-4 py-1">
              <span className="text-sm font-medium text-warm-white">Gross Margin</span>
              <motion.span
                key={totals.grossMargin}
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
                className={
                  'text-base font-semibold tabular-nums ' +
                  (marginPositive ? 'text-falcon-gold' : 'text-red-300')
                }
              >
                {formatUSD(totals.grossMargin)}
              </motion.span>
            </div>
          </div>
        </div>
      </div>

      <p className="mt-3 px-2 text-xs leading-relaxed text-soft-grey/60">
        Internal manual pricing estimate. Final pricing remains subject to
        aircraft availability, owner/operator approval, permits, airport charges
        and operational feasibility.
      </p>
    </div>
  )
}
