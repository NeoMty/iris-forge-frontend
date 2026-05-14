/**
 * Relationship Suggestion Panel Component
 * 
 * Display suggested related entries
 */

'use client'

import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card'
import { Link2 } from 'lucide-react'
import { RelatedEntry } from '@/lib/types'

interface RelationshipSuggestion {
  entry: RelatedEntry
  score: number
  reasons: string[]
  relationshipType: 'mentioned-in' | 'part-of' | 'related-to' | 'witnessed-by'
}

interface RelationshipSuggestionPanelProps {
  suggestions: RelationshipSuggestion[]
  onSelectRelationship?: (entry: RelatedEntry) => void
}

export function RelationshipSuggestionPanel({ 
  suggestions, 
  onSelectRelationship 
}: RelationshipSuggestionPanelProps) {
  if (suggestions.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Link2 size={18} />
            Suggested Relationships
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-text-muted">
            No relationship suggestions available. Add content and tags to get recommendations.
          </p>
        </CardContent>
      </Card>
    )
  }

  const getRelationshipLabel = (type: string) => {
    const labels: Record<string, string> = {
      'mentioned-in': 'Mentioned in',
      'part-of': 'Part of',
      'related-to': 'Related to',
      'witnessed-by': 'Witnessed by'
    }
    return labels[type] || type
  }

  const getScoreColor = (score: number) => {
    if (score >= 0.7) return 'text-mythic-friendly'
    if (score >= 0.4) return 'text-iris-blue'
    return 'text-text-muted'
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Link2 size={18} />
          Suggested Relationships
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {suggestions.map((suggestion, index) => (
          <div
            key={index}
            className="p-3 rounded-md bg-archive-panel border border-archive-divider hover:border-iris-blue/30 transition-colors cursor-pointer"
            onClick={() => onSelectRelationship?.(suggestion.entry)}
          >
            <div className="flex items-start justify-between mb-2">
              <div>
                <p className="font-medium text-sm">{suggestion.entry.label}</p>
                <p className="text-xs text-text-muted capitalize">
                  {getRelationshipLabel(suggestion.relationshipType)} · {suggestion.entry.type}
                </p>
              </div>
              <span className={`text-xs font-medium ${getScoreColor(suggestion.score)}`}>
                {Math.round(suggestion.score * 100)}%
              </span>
            </div>
            {suggestion.reasons.length > 0 && (
              <p className="text-xs text-text-muted">
                {suggestion.reasons.join(', ')}
              </p>
            )}
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
