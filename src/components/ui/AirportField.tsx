import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import type { Airport } from '../../types'
import { findByIcao, searchAirports } from '../../lib/airportSearch'

interface AirportFieldProps {
  value: string
  onChange: (value: string) => void
  placeholder?: string
  className?: string
}

const TYPE_LABEL: Record<Airport['type'], string> = {
  large:    'Large Int\'l',
  medium:   'Regional',
  small:    'GA / Private',
  heliport: 'Heliport',
}

function SpecBadge({ children }: { children: string }) {
  return (
    <span className="rounded border border-white/[0.12] bg-white/[0.06] px-1.5 py-0.5 text-[9px] font-medium tracking-wide text-soft-grey/80 uppercase">
      {children}
    </span>
  )
}

/**
 * Airport autocomplete field.
 *
 * The dropdown is rendered via a React portal onto document.body so it is
 * never clipped by the `overflow: hidden` animation wrapper in TripLinesCard.
 */
export function AirportField({
  value,
  onChange,
  placeholder,
  className = '',
}: AirportFieldProps) {
  const [localQuery, setLocalQuery] = useState(value)
  const [results, setResults]       = useState<Airport[]>([])
  const [focused, setFocused]       = useState(false)
  const [highlight, setHighlight]   = useState(-1)
  const [dropPos, setDropPos]       = useState({ top: 0, left: 0, width: 0 })

  const inputRef   = useRef<HTMLInputElement>(null)
  const dropRef    = useRef<HTMLDivElement>(null)

  const selectedAirport = findByIcao(value)

  // Keep local query in sync when the external value changes while not editing
  useEffect(() => {
    if (!focused) setLocalQuery(value)
  }, [value, focused])

  // Live search
  useEffect(() => {
    if (focused && localQuery.length >= 2) {
      setResults(searchAirports(localQuery))
      setHighlight(-1)
    } else {
      setResults([])
    }
  }, [localQuery, focused])

  // Recalculate dropdown position after every relevant change
  useLayoutEffect(() => {
    if (!focused || !inputRef.current) return
    const rect = inputRef.current.getBoundingClientRect()
    setDropPos({
      top:   rect.bottom + 4,
      left:  rect.left,
      width: Math.max(rect.width, 300),
    })
  }, [focused, results.length])

  // Keep dropdown aligned while user scrolls
  useEffect(() => {
    if (!focused) return
    const update = () => {
      if (!inputRef.current) return
      const rect = inputRef.current.getBoundingClientRect()
      setDropPos({ top: rect.bottom + 4, left: rect.left, width: Math.max(rect.width, 300) })
    }
    window.addEventListener('scroll', update, { capture: true, passive: true })
    window.addEventListener('resize', update, { passive: true })
    return () => {
      window.removeEventListener('scroll', update, true)
      window.removeEventListener('resize', update)
    }
  }, [focused])

  function selectAirport(airport: Airport) {
    onChange(airport.icao)
    setLocalQuery(airport.icao)
    setResults([])
    setFocused(false)
    inputRef.current?.blur()
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (!results.length) return
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setHighlight((h) => Math.min(h + 1, results.length - 1))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setHighlight((h) => Math.max(h - 1, -1))
    } else if (e.key === 'Enter' && highlight >= 0) {
      e.preventDefault()
      selectAirport(results[highlight])
    } else if (e.key === 'Escape') {
      setResults([])
      setFocused(false)
      inputRef.current?.blur()
    }
  }

  const showDrop = focused && results.length > 0

  return (
    <div className={'block ' + className}>
      <input
        ref={inputRef}
        type="text"
        value={localQuery}
        placeholder={placeholder}
        autoComplete="off"
        spellCheck={false}
        onChange={(e) => {
          const v = e.target.value.toUpperCase()
          setLocalQuery(v)
          onChange(v)
        }}
        onFocus={() => {
          setFocused(true)
          if (localQuery.length >= 2) setResults(searchAirports(localQuery))
        }}
        onBlur={() => {
          // Small delay so a mousedown on a result fires before blur clears results
          setTimeout(() => {
            if (!dropRef.current?.contains(document.activeElement)) {
              setFocused(false)
              setResults([])
            }
          }, 120)
        }}
        onKeyDown={handleKeyDown}
        className="w-full rounded-lg border border-white/10 bg-black/20 px-3 py-1 text-sm tracking-wider text-warm-white outline-none transition-colors placeholder:text-soft-grey/40 focus:border-falcon-red/70 focus:bg-black/30"
      />

      {/* Airport info strip shown below the input once a valid airport is selected */}
      {selectedAirport && !focused && (
        <div className="mt-0.5 flex flex-wrap items-center gap-1.5 px-0.5">
          <span className="truncate text-[10px] leading-tight text-soft-grey/55">
            {selectedAirport.name}
          </span>
          <span className="text-[10px] leading-tight text-soft-grey/35">·</span>
          <span className="text-[10px] leading-tight text-soft-grey/55">
            {selectedAirport.country}
          </span>
          <span className="text-[10px] leading-tight text-soft-grey/35">·</span>
          <span className="text-[10px] tabular-nums leading-tight text-soft-grey/55">
            ↑{selectedAirport.elevation.toLocaleString()}ft
          </span>
          <SpecBadge>{TYPE_LABEL[selectedAirport.type]}</SpecBadge>
          <SpecBadge>RVSM</SpecBadge>
        </div>
      )}

      {/* Dropdown — mounted on document.body to escape overflow:hidden containers */}
      {showDrop &&
        createPortal(
          <div
            ref={dropRef}
            role="listbox"
            style={{
              position:              'fixed',
              top:                   dropPos.top,
              left:                  dropPos.left,
              width:                 dropPos.width,
              zIndex:                9999,
              backdropFilter:        'blur(32px)',
              WebkitBackdropFilter:  'blur(32px)',
            }}
            className="max-h-80 overflow-y-auto rounded-xl border border-white/[0.15] bg-[#0e0404]/95 shadow-2xl shadow-black/80"
          >
            {results.map((airport, i) => (
              <button
                key={airport.icao}
                type="button"
                role="option"
                aria-selected={i === highlight}
                onMouseDown={(e) => {
                  e.preventDefault()
                  selectAirport(airport)
                }}
                onMouseEnter={() => setHighlight(i)}
                className={
                  'flex w-full items-start gap-2.5 px-3 py-2.5 text-left transition-colors ' +
                  (i === highlight
                    ? 'bg-white/[0.09]'
                    : 'hover:bg-white/[0.05]') +
                  (i === 0 ? ' rounded-t-xl' : '') +
                  (i === results.length - 1 ? ' rounded-b-xl' : '') +
                  (i > 0 ? ' border-t border-white/[0.05]' : '')
                }
              >
                {/* Code chips */}
                <div className="mt-0.5 flex shrink-0 flex-col gap-1">
                  <span className="rounded bg-falcon-burgundy/80 px-1.5 py-0.5 text-[10px] font-bold tracking-widest text-warm-white">
                    {airport.icao}
                  </span>
                  {airport.iata && (
                    <span className="rounded border border-white/20 px-1.5 py-0.5 text-[10px] font-medium tracking-wider text-aircraft-silver">
                      {airport.iata}
                    </span>
                  )}
                </div>

                {/* Name + city */}
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-warm-white">
                    {airport.name}
                  </p>
                  <p className="mt-0.5 truncate text-xs text-soft-grey/65">
                    {airport.city}, {airport.country}
                  </p>
                  {/* Specs row */}
                  <div className="mt-1.5 flex flex-wrap gap-1">
                    <SpecBadge>{TYPE_LABEL[airport.type]}</SpecBadge>
                    <SpecBadge>RVSM</SpecBadge>
                    {airport.elevation > 5000 && (
                      <SpecBadge>High Elev</SpecBadge>
                    )}
                  </div>
                </div>

                {/* Elevation */}
                <div className="mt-0.5 shrink-0 text-right">
                  <span className="text-xs tabular-nums text-soft-grey/60">
                    ↑{airport.elevation.toLocaleString()}ft
                  </span>
                </div>
              </button>
            ))}
          </div>,
          document.body,
        )}
    </div>
  )
}
