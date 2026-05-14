/**
 * Badge Component
 * 
 * Purpose: Muted classification badges that don't overwhelm content
 * Design: Quiet, subtle, supports multiple mythic/archive variants
 * Usage: Entry classifications, status indicators, metadata tags
 */

import { HTMLAttributes, forwardRef } from 'react'
import { cn } from '@/lib/utils'

export type BadgeVariant = 
  | 'default'
  | 'friendly-mythic'
  | 'unknown-signature'
  | 'hostile-mythic'
  | 'divine-presence'
  | 'primordial'
  | 'primordial-interference'
  | 'camp-halfblood'
  | 'camp-jupiter'
  | 'prophecy'
  | 'warning'
  | 'verified'

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant
}

export const Badge = forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, variant = 'default', ...props }, ref) => {
    const variants: Record<BadgeVariant, string> = {
      'default': 'bg-archive-panel border-archive-divider text-text-secondary',
      
      // Mythic classifications - muted, not visually aggressive
      'friendly-mythic': 'bg-mythic-friendly/10 border-mythic-friendly/25 text-mythic-friendly',
      'unknown-signature': 'bg-mythic-unknown/10 border-mythic-unknown/25 text-mythic-unknown',
      'hostile-mythic': 'bg-mythic-hostile/15 border-mythic-hostile/25 text-mythic-hostile',
      'divine-presence': 'bg-divine-presence/10 border-divine-presence/25 text-divine-presence',
      'primordial': 'bg-primordial/15 border-primordial/30 text-primordial',
      'primordial-interference': 'bg-primordial/15 border-primordial/30 text-primordial',
      
      // Camp affiliations - subtle
      'camp-halfblood': 'bg-iris-blue/10 border-iris-blue/25 text-iris-blue',
      'camp-jupiter': 'bg-iris-gold/10 border-iris-gold/25 text-iris-gold',
      
      // Special statuses
      'prophecy': 'bg-divine-presence/10 border-divine-presence/20 text-divine-presence',
      'warning': 'bg-mythic-hostile/10 border-mythic-hostile/20 text-mythic-hostile',
      'verified': 'bg-mythic-friendly/10 border-mythic-friendly/20 text-mythic-friendly',
    }

    return (
      <span
        ref={ref}
        className={cn(
          'inline-flex items-center px-2.5 py-0.5 rounded text-xs font-semibold border transition-colors',
          variants[variant],
          className
        )}
        {...props}
      />
    )
  }
)

Badge.displayName = 'Badge'

/**
 * Usage Example:
 * 
 * import { Badge } from '@/components/ui/Badge'
 * 
 * <Badge variant="friendly-mythic">✓ Friendly Mythic</Badge>
 * <Badge variant="camp-jupiter">Camp Jupiter</Badge>
 * <Badge variant="verified">Verified by Annabeth</Badge>
 * <Badge variant="unknown-signature">Unknown Signature</Badge>
 */
