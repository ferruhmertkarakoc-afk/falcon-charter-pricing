import { useEffect, useMemo, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import type { AircraftId, ClientType, TripCosts, TripLine } from './types'
import { createDefaultState, getAircraft, makeLineId } from './constants'
import { computeTotals } from './lib/pricing'
import { TopNav } from './components/TopNav'
import { AircraftClientCard } from './components/AircraftClientCard'
import { TripLinesCard } from './components/TripLinesCard'
import { TripCostsCard } from './components/TripCostsCard'
import { PricingTotalsPanel } from './components/PricingTotalsPanel'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 1.5, ease: [0.25, 0.1, 0.25, 1] as const, delay },
})

export default function App() {
  const bgRef = useRef<HTMLDivElement>(null)

  // Parallax: background shifts at 0.6× the cursor travel, cards stay fixed.
  // Direct DOM mutation avoids React re-renders on every mousemove.
  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      if (!bgRef.current) return
      const x = (e.clientX / window.innerWidth - 0.5) * 10
      const y = (e.clientY / window.innerHeight - 0.5) * 10
      bgRef.current.style.transform = `translate(${x * 0.6}px, ${y * 0.6}px) scale(1.04)`
    }
    window.addEventListener('mousemove', onMove, { passive: true })
    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  const [state, setState] = useState(createDefaultState)

  // Live recompute of every total whenever any input changes.
  const totals = useMemo(() => computeTotals(state), [state])
  const aircraft = getAircraft(state.aircraftId)

  // ---- State updates -------------------------------------------------------
  function setAircraft(aircraftId: AircraftId) {
    setState((s) => ({ ...s, aircraftId }))
  }

  function setClientType(clientType: ClientType) {
    setState((s) => ({
      ...s,
      clientType,
      costs:
        clientType === 'Direct'
          ? { ...s.costs, brokerCommissionPct: 0 }
          : s.costs,
    }))
  }

  function updateLine(id: string, patch: Partial<TripLine>) {
    setState((s) => ({
      ...s,
      lines: s.lines.map((line) =>
        line.id === id ? { ...line, ...patch } : line,
      ),
    }))
  }

  function deleteLine(id: string) {
    setState((s) => ({ ...s, lines: s.lines.filter((line) => line.id !== id) }))
  }

  function addLine() {
    setState((s) => ({
      ...s,
      lines: [
        ...s.lines,
        {
          id: makeLineId(),
          from: '',
          to: '',
          flightType: 'Revenue Flight',
          flightHours: 0,
          passengers: 0,
          chargeablePositioning: false,
          positioningRateCoeff: 1.0,
        },
      ],
    }))
  }

  function updateCosts(patch: Partial<TripCosts>) {
    setState((s) => ({ ...s, costs: { ...s.costs, ...patch } }))
  }

  function setNightsOfStay(nightsOfStay: number) {
    setState((s) => ({ ...s, nightsOfStay }))
  }

  function reset() {
    setState(createDefaultState())
  }

  // ---- Layout --------------------------------------------------------------
  return (
    <>
      {/* Parallax background — moves at 0.6× cursor speed via ref, no re-renders */}
      <div
        ref={bgRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 will-change-transform"
        style={{
          backgroundColor: '#080302',
          backgroundImage: [
            'radial-gradient(1100px 600px at 88% -8%, rgba(143,29,44,0.22), transparent 55%)',
            'radial-gradient(900px 600px at 0% 108%, rgba(30,8,6,0.80), transparent 60%)',
            'linear-gradient(160deg, #180a08 0%, #0d0504 55%, #060201 100%)',
          ].join(','),
          transform: 'scale(1.04)',
          transition: 'transform 0.14s ease-out',
        }}
      />

      <div className="mx-auto max-w-7xl px-4 py-3 sm:px-6 lg:px-6">
        <motion.div {...fadeUp(0)}>
          <TopNav />
        </motion.div>

        <main className="mt-3 grid gap-3 lg:grid-cols-[minmax(0,1fr)_23rem] lg:items-start">
          {/* Left column: inputs */}
          <div className="flex flex-col gap-3">
            <motion.div {...fadeUp(0.24)}>
              <AircraftClientCard
                aircraftId={state.aircraftId}
                clientType={state.clientType}
                onAircraftChange={setAircraft}
                onClientTypeChange={setClientType}
              />
            </motion.div>
            <motion.div {...fadeUp(0.48)}>
              <TripLinesCard
                lines={state.lines}
                hourlyRate={aircraft.hourlyRate}
                onUpdateLine={updateLine}
                onDeleteLine={deleteLine}
                onAddLine={addLine}
              />
            </motion.div>
            <motion.div {...fadeUp(0.72)}>
              <TripCostsCard
                costs={state.costs}
                clientType={state.clientType}
                nightsOfStay={state.nightsOfStay}
                totalFlightHours={totals.totalFlightHours}
                onChange={updateCosts}
                onNightsOfStayChange={setNightsOfStay}
              />
            </motion.div>
          </div>

          {/* Right column: slides in from the right */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.65, ease: [0.25, 0.1, 0.25, 1], delay: 0.36 }}
          >
            <PricingTotalsPanel
              totals={totals}
              aircraft={aircraft}
              clientType={state.clientType}
              costs={state.costs}
              targetMarginPct={state.costs.targetMarginPct}
              onTargetMarginChange={(v) => updateCosts({ targetMarginPct: v })}
              onReset={reset}
            />
          </motion.div>
        </main>
      </div>
    </>
  )
}
