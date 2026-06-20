interface TextFieldProps {
  label?: string
  value: string
  onChange: (value: string) => void
  placeholder?: string
  className?: string
  inputClassName?: string
  /** Uppercase the typed value (used for ICAO airport codes). */
  uppercase?: boolean
}

/** Polished text input for free-text fields such as airport codes. */
export function TextField({
  label,
  value,
  onChange,
  placeholder,
  className = '',
  inputClassName = '',
  uppercase = false,
}: TextFieldProps) {
  return (
    <label className={'block ' + className}>
      {label && (
        <span className="mb-1 block text-xs font-medium tracking-wide text-soft-grey uppercase">
          {label}
        </span>
      )}
      <input
        type="text"
        value={value}
        placeholder={placeholder}
        onChange={(e) =>
          onChange(uppercase ? e.target.value.toUpperCase() : e.target.value)
        }
        className={
          'w-full rounded-lg border border-white/10 bg-black/20 px-3 py-1 text-sm text-warm-white outline-none transition-colors placeholder:text-soft-grey/40 focus:border-falcon-red/70 focus:bg-black/30 ' +
          (uppercase ? 'tracking-wider ' : '') +
          inputClassName
        }
      />
    </label>
  )
}
