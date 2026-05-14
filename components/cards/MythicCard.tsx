/**
 * MythicCard Component
 * 
 * Purpose: Display mythic entity with classification and status
 * Design: Supports friendly/unknown/hostile without framing all as enemies
 * Usage: Mythics page, related mythics
 */

import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Chip } from '@/components/ui/Chip'
import { MapPin, AlertCircle } from 'lucide-react'
import { ArchiveLink } from '@/components/ui/ArchiveLink'

export interface MythicCardProps {
  name: string
  classification: 'friendly-mythic' | 'unknown-signature' | 'hostile-mythic' | 'divine-presence'
  alignment?: string
  location?: string
  threatPotential?: 'minimal' | 'moderate' | 'significant' | 'extreme'
  href: string
}

export function MythicCard({
  name,
  classification,
  alignment,
  location,
  threatPotential,
  href,
}: MythicCardProps) {
  const classificationLabels = {
    'friendly-mythic': '✓ Friendly Mythic',
    'unknown-signature': '? Unknown Signature',
    'hostile-mythic': '⚠ Hostile Mythic',
    'divine-presence': '✦ Divine Presence',
  }

  const threatLabels = {
    minimal: 'Threat: Minimal',
    moderate: 'Threat: Moderate',
    significant: 'Threat: Significant',
    extreme: 'Threat: Extreme',
  }

  return (
    <Card interactive>
      <CardHeader>
        <div className="flex items-start justify-between mb-2">
          <CardTitle>
            <ArchiveLink href={href} className="no-underline hover:underline">
              {name}
            </ArchiveLink>
          </CardTitle>
          <Badge variant={classification}>
            {classificationLabels[classification]}
          </Badge>
        </div>
        {alignment && (
          <CardDescription>{alignment}</CardDescription>
        )}
      </CardHeader>

      <CardContent>
        <div className="space-y-2">
          {location && (
            <div className="flex items-center gap-2 text-sm text-text-secondary">
              <MapPin size={14} className="text-text-muted shrink-0" />
              <span>Known Location: {location}</span>
            </div>
          )}

          {threatPotential && (
            <div className="flex items-center gap-2">
              <Chip 
                variant={threatPotential === 'minimal' ? 'default' : 'muted'}
                icon={threatPotential !== 'minimal' ? <AlertCircle size={12} /> : undefined}
              >
                {threatLabels[threatPotential]}
              </Chip>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}

/**
 * Usage Example:
 * 
 * import { MythicCard } from '@/components/cards/MythicCard'
 * 
 * <MythicCard
 *   name="Asterion"
 *   classification="friendly-mythic"
 *   alignment="Peaceful, Guardian of the Labyrinth"
 *   location="Labyrinth (Various Entrances)"
 *   threatPotential="minimal"
 *   href="/mythics/asterion"
 * />
 * 
 * <MythicCard
 *   name="Unknown Empusa"
 *   classification="unknown-signature"
 *   location="Manhattan, NY"
 *   threatPotential="moderate"
 *   href="/mythics/empusa-unknown"
 * />
 */
