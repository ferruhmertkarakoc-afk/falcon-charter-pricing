import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

interface GlassCardProps {
  title?: string
  subtitle?: string
  children: ReactNode
  className?: string
  headerRight?: ReactNode
}

/** Frosted-glass card. backdrop-filter lives directly on the element for Chromium stability. */
export function GlassCard({
  title,
  subtitle,
  children,
  className = '',
  headerRight,
}: GlassCardProps) {
  return (
    <motion.section
      whileHover={{ y: -2 }}
      transition={{ type: 'spring', stiffness: 380, damping: 28 }}
      className={
        'relative rounded-2xl border border-white/[0.13] bg-white/[0.09] p-3.5 ' +
        'shadow-[0_4px_24px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.10)] ' +
        'hover:border-white/[0.20] hover:bg-white/[0.12] ' +
        'hover:shadow-[0_12px_40px_rgba(0,0,0,0.70),inset_0_1px_0_rgba(255,255,255,0.15)] ' +
        'transition-[border-color,background-color,box-shadow] duration-200 ease-out ' +
        className
      }
      style={{
        backdropFilter: 'blur(32px)',
        WebkitBackdropFilter: 'blur(32px)',
      }}
    >
      {(title || headerRight) && (
        <header className="mb-2.5 flex items-start justify-between gap-4">
          <div>
            {title && (
              <h2 className="text-lg font-semibold tracking-tight text-warm-white">
                {title}
              </h2>
            )}
            {subtitle && (
              <p className="mt-0.5 text-sm text-soft-grey">{subtitle}</p>
            )}
          </div>
          {headerRight}
        </header>
      )}
      {children}
    </motion.section>
  )
}
