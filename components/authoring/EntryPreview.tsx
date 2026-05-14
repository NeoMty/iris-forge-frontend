/**
 * Entry Preview Component
 * 
 * Preview how an entry will appear in the archive
 */

'use client'

import { RecordEntry, MythicEntry, ProphecyEntry, TimelineEvent } from '@/lib/types'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Chip } from '@/components/ui/Chip'

interface EntryPreviewProps {
  entry: Partial<RecordEntry | MythicEntry | ProphecyEntry | TimelineEvent>
  type: 'record' | 'mythic' | 'prophecy' | 'timeline-event'
}

export function EntryPreview({ entry, type }: EntryPreviewProps) {
  const renderRecordPreview = (record: Partial<RecordEntry>) => (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <div className="flex items-start justify-between mb-2">
          <h1 className="text-3xl font-bold">{record.title || 'Untitled Entry'}</h1>
          {record.classification && (
            <Badge variant={record.classification.variant as any}>
              {record.classification.label}
            </Badge>
          )}
        </div>
        {record.aliases && record.aliases.length > 0 && (
          <p className="text-sm text-text-muted">
            Also known as: {record.aliases.join(', ')}
          </p>
        )}
      </div>

      {/* Excerpt */}
      {record.excerpt && (
        <p className="text-lg text-text-secondary leading-relaxed">
          {record.excerpt}
        </p>
      )}

      {/* Tags */}
      {record.tags && record.tags.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {record.tags.map((tag) => (
            <Chip key={tag} variant="muted">
              {tag}
            </Chip>
          ))}
        </div>
      )}

      {/* Archive Reliability */}
      {record.archiveReliability && (
        <div className="text-sm">
          <span className="text-text-muted">Archive Reliability: </span>
          <span className="text-text-primary capitalize">{record.archiveReliability}</span>
        </div>
      )}

      {/* Content */}
      {record.content && (
        <div className="prose prose-invert max-w-none">
          <div className="whitespace-pre-wrap">{record.content}</div>
        </div>
      )}

      {/* Leo Note */}
      {record.leoNote && (
        <Card className="bg-bronze-muted/5 border-bronze-muted/20">
          <CardContent className="pt-4">
            <p className="text-sm font-handwritten text-bronze-muted italic">
              &quot;{record.leoNote}&quot; — Leo
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  )

  const renderMythicPreview = (mythic: Partial<MythicEntry>) => (
    <div className="space-y-6">
      <div>
        <div className="flex items-start justify-between mb-2">
          <h1 className="text-3xl font-bold">{mythic.name || 'Untitled Mythic'}</h1>
          {mythic.classification && (
            <Badge variant={mythic.classification as any}>
              {mythic.classification.replace('-', ' ')}
            </Badge>
          )}
        </div>
      </div>

      {mythic.location && (
        <div className="text-sm">
          <span className="text-text-muted">Location: </span>
          <span className="text-text-primary">{mythic.location}</span>
        </div>
      )}

      {mythic.threatPotential && (
        <div className="text-sm">
          <span className="text-text-muted">Threat Potential: </span>
          <span className="text-text-primary capitalize">{mythic.threatPotential}</span>
        </div>
      )}

      {mythic.tags && mythic.tags.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {mythic.tags.map((tag) => (
            <Chip key={tag} variant="muted">
              {tag}
            </Chip>
          ))}
        </div>
      )}

      {mythic.content && (
        <div className="prose prose-invert max-w-none">
          <div className="whitespace-pre-wrap">{mythic.content}</div>
        </div>
      )}

      {mythic.leoNote && (
        <Card className="bg-bronze-muted/5 border-bronze-muted/20">
          <CardContent className="pt-4">
            <p className="text-sm font-handwritten text-bronze-muted italic">
              &quot;{mythic.leoNote}&quot; — Leo
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  )

  const renderProphecyPreview = (prophecy: Partial<ProphecyEntry>) => (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">{prophecy.title || 'Untitled Prophecy'}</h1>

      {prophecy.source && (
        <div className="text-sm">
          <span className="text-text-muted">Source: </span>
          <span className="text-text-primary">{prophecy.source}</span>
        </div>
      )}

      {prophecy.text && (
        <Card className="bg-divine-presence/5 border-divine-presence/20">
          <CardContent className="pt-4">
            <p className="font-serif italic text-divine-presence whitespace-pre-line">
              {prophecy.text}
            </p>
          </CardContent>
        </Card>
      )}

      {prophecy.status && (
        <div className="text-sm">
          <span className="text-text-muted">Status: </span>
          <span className="text-text-primary capitalize">{prophecy.status}</span>
        </div>
      )}
    </div>
  )

  const renderTimelinePreview = (event: Partial<TimelineEvent>) => (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">{event.title || 'Untitled Event'}</h1>
        {event.date && (
          <p className="text-sm text-text-muted mt-1">{event.date}</p>
        )}
      </div>

      {event.description && (
        <p className="text-lg text-text-secondary leading-relaxed">
          {event.description}
        </p>
      )}

      {event.location && (
        <div className="text-sm">
          <span className="text-text-muted">Location: </span>
          <span className="text-text-primary">{event.location}</span>
        </div>
      )}

      {event.outcome && (
        <div className="text-sm">
          <span className="text-text-muted">Outcome: </span>
          <span className="text-text-primary">{event.outcome}</span>
        </div>
      )}

      {event.tags && event.tags.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {event.tags.map((tag) => (
            <Chip key={tag} variant="muted">
              {tag}
            </Chip>
          ))}
        </div>
      )}
    </div>
  )

  return (
    <Card>
      <CardHeader>
        <CardTitle>Entry Preview</CardTitle>
      </CardHeader>
      <CardContent>
        {type === 'record' && renderRecordPreview(entry as Partial<RecordEntry>)}
        {type === 'mythic' && renderMythicPreview(entry as Partial<MythicEntry>)}
        {type === 'prophecy' && renderProphecyPreview(entry as Partial<ProphecyEntry>)}
        {type === 'timeline-event' && renderTimelinePreview(entry as Partial<TimelineEvent>)}
      </CardContent>
    </Card>
  )
}
