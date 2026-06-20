import { useEffect, useState } from 'react'
import { safeNum } from '../../lib/format'

interface NumberFieldProps {
  label?: string
  value: number
  onChange: (value: number) => void
  /** Right-aligned adornment, e.g. "USD" or "%". */
  suffix?: string
  /** Left adornment, e.g. "$". */
  prefix?: string
  step?: number
  min?: number
  disabled?: boolean
  placeholder?: string
  className?: string
  inputClassName?: string
}

/**
 * Numeric input that lets the user freely clear / type decimals locally while
 * always reporting a finite number upward. Empty input is treated as 0.
 */
export function NumberField({
  label,
  value,
  onChange,
  suffix,
  prefix,
  step = 'any' as unknown as number,
  min,
  disabled = false,
  placeholder,
  className = '',
  inputClassName = '',
}: NumberFieldProps) {
  const [text, setText] = useState<string>(String(value))

  // Keep the local buffer in sync when the value changes from outside
  // (e.g. Reset, or a forced 0), but don't fight the user mid-edit.
  useEffect(() => {
    if (safeNum(text) !== value) {
      setText(value === 0 ? '' : String(value))
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value])

  const base =
    'w-full rounded-lg border bg-black/20 px-3 py-1 text-right text-sm tabular-nums outline-none transition-colors ' +
    (disabled
      ? 'cursor-not-allowed border-white/5 text-soft-grey/40'
      : 'border-white/10 text-warm-white focus:border-falcon-red/70 focus:bg-black/30')

  return (
    <label className={'block ' + className}>
      {label && (
        <span className="mb-1 block text-xs font-medium tracking-wide text-soft-grey uppercase">
          {label}
        </span>
      )}
      <div className="relative">
        {prefix && (
          <span className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-sm text-soft-grey">
            {prefix}
          </span>
        )}
        <input
          type="number"
          inputMode="decimal"
          step={step}
          min={min}
          disabled={disabled}
          placeholder={placeholder}
          value={text}
          onChange={(e) => {
            setText(e.target.value)
            onChange(safeNum(e.target.value))
          }}
          onBlur={() => {
            // Normalise the displayed text to the canonical number on blur.
            setText(value === 0 ? '' : String(value))
          }}
          className={
            base +
            (prefix ? ' pl-7' : '') +
            (suffix ? ' pr-12' : '') +
            ' ' +
            inputClassName
          }
        />
        {suffix && (
          <span className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-xs text-soft-grey">
            {suffix}
          </span>
        )}
      </div>
    </label>
  )
}
