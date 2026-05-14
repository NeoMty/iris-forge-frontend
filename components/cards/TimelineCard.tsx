/**
 * TimelineCard Component
 * 
 * Purpose: Display timeline event with date and reliability
 * Design: Clean, uses in-universe language for confidence
 * Usage: Timeline page
 */

import { Badge } from '@/components/ui/Badge'
import { ArchiveLink } from '@/components/ui/ArchiveLink'
import { Calendar, FileText } from 'lucide-react'

export interface TimelineCardProps {
  date: string
  title: string
  description: string
  relatedEntries?: Array<{
    label: string
    href: string
  }>
  reliability?: 'verified' | 'probable' | 'uncertain'
}

export function TimelineCard({
  date,
  title,
  description,
  relatedEntries,
  reliability = 'verified',
}: TimelineCardProps) {
  const reliabilityLabels = {
    verified: '✓ Verified by Multiple Sources',
    probable: 'Probable (Corroborated)',
    uncertain: 'Uncertain (Single Source)',
  }

  const reliabilityVariants = {
    verified: 'verified' as const,
    probable: 'default' as const,
    uncertain: 'warning' as const,
  }

  return (
    <div className="relative pl-8 pb-8 border-l-2 border-archive-divider last:border-l-0 last:pb-0">
      {/* Timeline Dot */}
      <div className="absolute left-0 top-0 -translate-x-[9px] w-4 h-4 rounded-full bg-iris-blue border-2 border-archive-black"></div>

      {/* Content */}
      <div className="bg-archive-charcoal border border-archive-divider rounded-archive p-4">
        <div className="flex items-start justify-between gap-4 mb-2">
          <div className="flex items-center gap-2 text-sm text-text-muted">
            <Calendar size={14} />
            <time>{date}</time>
          </div>
          <Badge variant={reliabilityVariants[reliability]} className="shrink-0 text-xs">
            {reliabilityLabels[reliability]}
          </Badge>
        </div>

        <h3 className="text-lg font-semibold text-text-primary mb-2">
          {title}
        </h3>

        <p className="text-sm text-text-body mb-4 leading-relaxed">
          {description}
        </p>

        {relatedEntries && relatedEntries.length > 0 && (
          <div className="pt-3 border-t border-archive-divider">
            <div className="flex items-center gap-2 text-xs text-text-muted mb-2">
              <FileText size={12} />
              <span>Related Entries:</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {relatedEntries.map((entry, index) => (
                <ArchiveLink 
                  key={index} 
                  href={entry.href}
                  className="text-xs"
                >
                  {entry.label}
                </ArchiveLink>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

/**
 * Usage Example:
 * 
 * import { TimelineCard } from '@/components/cards/TimelineCard'
 * 
 * <TimelineCard
 *   date="Summer 2005"
 *   title="The Lightning Thief Quest"
 *   description="Percy Jackson embarks on his first quest to prevent a war between the gods..."
 *   reliability="verified"
 *   relatedEntries={[
 *     { label: 'Percy Jackson', href: '/records/percy-jackson' },
 *     { label: 'Zeus', href: '/records/zeus' },
 *   ]}
 * />
 */
