/**
 * Tag Suggestion Panel Component
 * 
 * Display suggested tags with confidence scores
 */

'use client'

import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card'
import { Chip } from '@/components/ui/Chip'
import { Tag } from 'lucide-react'
import { archiveTags } from '@/lib/data/tags'

interface TagSuggestion {
  tagId: string
  confidence: number
  reason: string
}

interface TagSuggestionPanelProps {
  suggestions: TagSuggestion[]
  onSelectTag?: (tagId: string) => void
}

export function TagSuggestionPanel({ suggestions, onSelectTag }: TagSuggestionPanelProps) {
  if (suggestions.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Tag size={18} />
            Suggested Tags
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-text-muted">
            No tag suggestions available. Add content to get recommendations.
          </p>
        </CardContent>
      </Card>
    )
  }

  const getTagLabel = (tagId: string) => {
    const tag = archiveTags.find(t => t.id === tagId)
    return tag?.label || tagId
  }

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 0.7) return 'text-mythic-friendly'
    if (confidence >= 0.4) return 'text-iris-blue'
    return 'text-text-muted'
  }

  const getConfidenceLabel = (confidence: number) => {
    if (confidence >= 0.7) return 'High'
    if (confidence >= 0.4) return 'Medium'
    return 'Low'
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Tag size={18} />
          Suggested Tags
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {suggestions.map((suggestion) => (
          <div
            key={suggestion.tagId}
            className="p-3 rounded-md bg-archive-panel border border-archive-divider hover:border-iris-blue/30 transition-colors cursor-pointer"
            onClick={() => onSelectTag?.(suggestion.tagId)}
          >
            <div className="flex items-start justify-between mb-2">
              <Chip variant="muted">{getTagLabel(suggestion.tagId)}</Chip>
              <div className="flex items-center gap-2">
                <span className={`text-xs font-medium ${getConfidenceColor(suggestion.confidence)}`}>
                  {getConfidenceLabel(suggestion.confidence)}
                </span>
                <span className="text-xs text-text-muted">
                  {Math.round(suggestion.confidence * 100)}%
                </span>
              </div>
            </div>
            <p className="text-xs text-text-muted">{suggestion.reason}</p>
          </div>
        ))}

        {suggestions.length === 0 && (
          <p className="text-sm text-text-muted text-center py-4">
            No tag suggestions available
          </p>
        )}
      </CardContent>
    </Card>
  )
}
