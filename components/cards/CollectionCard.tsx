/**
 * CollectionCard Component
 * 
 * Purpose: Display collection with title, description, entry count
 * Design: Clean card with optional Leo note, muted styling
 * Usage: Collections page, dashboard
 */

'use client'

import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Chip } from '@/components/ui/Chip'
import { Badge } from '@/components/ui/Badge'
import { ArrowRight, FileText } from 'lucide-react'

export interface CollectionCardProps {
  title: string
  description: string
  entryCount: number
  spoilerLevel?: 'low' | 'medium' | 'high'
  leoNote?: string
  href: string
  badge?: {
    label: string
    variant?: 'verified' | 'camp-halfblood' | 'camp-jupiter'
  }
}

export function CollectionCard({
  title,
  description,
  entryCount,
  spoilerLevel = 'low',
  leoNote,
  href,
  badge,
}: CollectionCardProps) {
  const spoilerLabels = {
    low: 'Spoiler: Low',
    medium: 'Spoiler: Medium',
    high: 'Spoiler: High',
  }

  return (
    <Card interactive>
      <CardHeader>
        <div className="flex items-start justify-between mb-2">
          <CardTitle>{title}</CardTitle>
          {badge && (
            <Badge variant={badge.variant || 'verified'}>
              {badge.label}
            </Badge>
          )}
        </div>
        <CardDescription>{description}</CardDescription>
      </CardHeader>

      <CardContent>
        <div className="flex gap-2 flex-wrap mb-4">
          <Chip variant="accent" icon={<FileText size={12} />}>
            {entryCount} {entryCount === 1 ? 'entry' : 'entries'}
          </Chip>
          <Chip variant="muted">{spoilerLabels[spoilerLevel]}</Chip>
        </div>

        {leoNote && (
          <div className="mt-4 p-3 bg-iris-gold/5 border-l-2 border-bronze-muted rounded-r">
            <p className="text-xs font-handwritten text-bronze-muted">
              {leoNote}
            </p>
          </div>
        )}
      </CardContent>

      <CardFooter>
        <Button 
          variant="ghost" 
          icon={<ArrowRight size={16} />} 
          iconPosition="right"
          onClick={() => window.location.href = href}
        >
          View Collection
        </Button>
      </CardFooter>
    </Card>
  )
}

/**
 * Usage Example:
 * 
 * import { CollectionCard } from '@/components/cards/CollectionCard'
 * 
 * <CollectionCard
 *   title="The Seven"
 *   description="Heroes of the Prophecy of Seven"
 *   entryCount={7}
 *   spoilerLevel="high"
 *   href="/collections/the-seven"
 *   badge={{ label: '✓ Verified', variant: 'verified' }}
 *   leoNote="These guys saved the world. No big deal."
 * />
 */
