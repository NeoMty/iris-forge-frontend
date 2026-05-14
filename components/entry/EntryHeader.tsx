/**
 * EntryHeader Component
 * 
 * Purpose: Entry page header with title, subtitle, badges
 * Design: Clean, readable, uses in-universe terminology
 * Usage: Top of entry pages
 */

import { Badge } from '@/components/ui/Badge'

export interface EntryHeaderProps {
  title: string
  subtitle?: string
  aliases?: string[]
  classification?: {
    label: string
    variant?: 'friendly-mythic' | 'hostile-mythic' | 'unknown-signature' | 'divine-presence' | 'camp-halfblood' | 'camp-jupiter'
  }
  reliability?: 'verified' | 'probable' | 'uncertain'
}

export function EntryHeader({
  title,
  subtitle,
  aliases,
  classification,
  reliability = 'verified',
}: EntryHeaderProps) {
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
    <header className="mb-8">
      <div className="flex flex-wrap items-start gap-3 mb-4">
        {classification && (
          <Badge variant={classification.variant || 'default'}>
            {classification.label}
          </Badge>
        )}
        <Badge variant={reliabilityVariants[reliability]}>
          {reliabilityLabels[reliability]}
        </Badge>
      </div>

      <h1 className="text-4xl font-bold text-text-primary mb-2">
        {title}
      </h1>

      {subtitle && (
        <p className="text-xl text-text-secondary mb-3">
          {subtitle}
        </p>
      )}

      {aliases && aliases.length > 0 && (
        <div className="text-sm text-text-muted">
          <span className="font-medium">Also known as:</span>{' '}
          {aliases.join(', ')}
        </div>
      )}
    </header>
  )
}

/**
 * Usage Example:
 * 
 * import { EntryHeader } from '@/components/entry/EntryHeader'
 * 
 * <EntryHeader
 *   title="Asterion"
 *   subtitle="The Minotaur"
 *   aliases={['The Bull of Minos', 'Guardian of the Labyrinth']}
 *   classification={{ label: '✓ Friendly Mythic', variant: 'friendly-mythic' }}
 *   reliability="verified"
 * />
 */
