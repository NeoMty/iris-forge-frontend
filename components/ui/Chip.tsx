/**
 * Chip Component
 * 
 * Purpose: Small, compact status indicators and tags
 * Design: Even more subtle than badges, for inline metadata
 * Usage: Entry counts, small labels, inline status
 */

import { HTMLAttributes, forwardRef, ReactNode } from 'react'
import { cn } from '@/lib/utils'

export interface ChipProps extends HTMLAttributes<HTMLSpanElement> {
  icon?: ReactNode
  variant?: 'default' | 'accent' | 'muted'
}

export const Chip = forwardRef<HTMLSpanElement, ChipProps>(
  ({ className, icon, variant = 'default', children, ...props }, ref) => {
    const variants = {
      default: 'bg-archive-panel text-text-muted',
      accent: 'bg-iris-gold/10 text-bronze-muted',
      muted: 'bg-archive-elevated text-text-disabled',
    }

    return (
      <span
        ref={ref}
        className={cn(
          'inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs',
          variants[variant],
          className
        )}
        {...props}
      >
        {icon && <span className="shrink-0">{icon}</span>}
        {children}
      </span>
    )
  }
)

Chip.displayName = 'Chip'

/**
 * Usage Example:
 * 
 * import { Chip } from '@/components/ui/Chip'
 * import { FileText } from 'lucide-react'
 * 
 * <Chip variant="accent" icon={<FileText size={12} />}>
 *   12 entries
 * </Chip>
 * <Chip variant="muted">Spoiler: Low</Chip>
 */
