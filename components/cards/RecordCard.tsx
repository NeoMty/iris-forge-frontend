/**
 * RecordCard Component
 * 
 * Purpose: Compact record list item
 * Design: Clean, minimal, good for lists
 * Usage: Records page, search results
 */

import { Badge } from '@/components/ui/Badge'
import { ArchiveLink } from '@/components/ui/ArchiveLink'
import { ArrowRight } from 'lucide-react'
import { cn } from '@/lib/utils'

export interface RecordCardProps {
  title: string
  type: string
  excerpt?: string
  classification?: {
    label: string
    variant?: 'friendly-mythic' | 'hostile-mythic' | 'unknown-signature' | 'divine-presence'
  }
  collection?: string
  href: string
  className?: string
}

export function RecordCard({
  title,
  type,
  excerpt,
  classification,
  collection,
  href,
  className,
}: RecordCardProps) {
  return (
    <div
      className={cn(
        'group p-4 border-l-2 border-archive-divider hover:border-iris-blue transition-colors duration-200 bg-archive-charcoal hover:bg-archive-panel rounded-r',
        className
      )}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <ArchiveLink href={href} className="text-base font-semibold no-underline group-hover:underline">
              {title}
            </ArchiveLink>
            {classification && (
              <Badge variant={classification.variant || 'default'} className="shrink-0">
                {classification.label}
              </Badge>
            )}
          </div>

          <div className="flex items-center gap-2 text-xs text-text-muted mb-2">
            <span className="font-medium">{type}</span>
            {collection && (
              <>
                <span>•</span>
                <span>{collection}</span>
              </>
            )}
          </div>

          {excerpt && (
            <p className="text-sm text-text-secondary line-clamp-2">
              {excerpt}
            </p>
          )}
        </div>

        <ArrowRight 
          size={16} 
          className="shrink-0 text-text-disabled group-hover:text-iris-blue transition-colors" 
        />
      </div>
    </div>
  )
}

/**
 * Usage Example:
 * 
 * import { RecordCard } from '@/components/cards/RecordCard'
 * 
 * <RecordCard
 *   title="Asterion (The Minotaur)"
 *   type="Mythic Entity"
 *   excerpt="The Minotaur, also known as Asterion, is a creature with the head of a bull..."
 *   classification={{ label: '✓ Friendly', variant: 'friendly-mythic' }}
 *   collection="Friendly Mythics"
 *   href="/records/asterion"
 * />
 */
