interface SegmentedOption<T extends string> {
  value: T
  label: string
}

interface SegmentedControlProps<T extends string> {
  options: SegmentedOption<T>[]
  value: T
  onChange: (value: T) => void
  /** Visual density: 'md' for cards, 'sm' for table cells. */
  size?: 'sm' | 'md'
  ariaLabel?: string
}

/** Pill-style segmented control with a burgundy active state. */
export function SegmentedControl<T extends string>({
  options,
  value,
  onChange,
  size = 'md',
  ariaLabel,
}: SegmentedControlProps<T>) {
  const pad = size === 'sm' ? 'px-3 py-1.5 text-xs' : 'px-4 py-2 text-sm'
  return (
    <div
      role="radiogroup"
      aria-label={ariaLabel}
      className="inline-flex rounded-full border border-white/10 bg-black/20 p-1"
    >
      {options.map((opt) => {
        const active = opt.value === value
        return (
          <button
            key={opt.value}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onChange(opt.value)}
            className={
              `${pad} cursor-pointer rounded-full font-medium whitespace-nowrap transition-all duration-200 ` +
              (active
                ? 'bg-falcon-burgundy text-warm-white shadow-lg shadow-falcon-red-deep/40'
                : 'text-soft-grey hover:text-warm-white')
            }
          >
            {opt.label}
          </button>
        )
      })}
    </div>
  )
}
