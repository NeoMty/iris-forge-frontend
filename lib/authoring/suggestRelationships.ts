/**
 * Relationship Suggestion System
 * 
 * Suggest related entries based on shared attributes
 */

import { records } from '@/lib/data/records'
import { mythics } from '@/lib/data/mythics'
import { collections } from '@/lib/data/collections'
import { prophecies } from '@/lib/data/prophecies'
import { timelineEvents } from '@/lib/data/timeline'
import { RelatedEntry } from '@/lib/types'

interface SuggestionCandidate {
  entry: RelatedEntry
  score: number
  reasons: string[]
}

/**
 * Suggest related entries based on content analysis
 */
export function suggestRelationships(entry: {
  id?: string
  title?: string
  tags?: string[]
  collectionIds?: string[]
  content?: string
  type?: string
}): RelatedEntry[] {
  const candidates: SuggestionCandidate[] = []
  
  // Search records
  for (const record of records) {
    if (record.id === entry.id) continue
    
    const score = calculateRelationshipScore(entry, {
      id: record.id,
      title: record.title,
      tags: record.tags,
      collectionIds: record.collectionIds,
      content: record.content
    })
    
    if (score.total > 0.3) {
      candidates.push({
        entry: {
          id: record.id,
          type: 'record',
          label: record.title,
          href: `/records/${record.slug || record.id}`
        },
        score: score.total,
        reasons: score.reasons
      })
    }
  }
  
  // Search mythics
  for (const mythic of mythics) {
    if (mythic.id === entry.id) continue
    
    const score = calculateRelationshipScore(entry, {
      id: mythic.id,
      title: mythic.name,
      tags: mythic.tags,
      content: mythic.content
    })
    
    if (score.total > 0.3) {
      candidates.push({
        entry: {
          id: mythic.id,
          type: 'mythic',
          label: mythic.name,
          href: `/mythics/${mythic.slug}`
        },
        score: score.total,
        reasons: score.reasons
      })
    }
  }
  
  // Search collections
  for (const collection of collections) {
    if (collection.id === entry.id) continue
    
    const score = calculateRelationshipScore(entry, {
      id: collection.id,
      title: collection.title,
      tags: collection.tags
    })
    
    if (score.total > 0.3) {
      candidates.push({
        entry: {
          id: collection.id,
          type: 'collection',
          label: collection.title,
          href: `/collections/${collection.slug}`
        },
        score: score.total,
        reasons: score.reasons
      })
    }
  }
  
  // Search prophecies
  for (const prophecy of prophecies) {
    if (prophecy.id === entry.id) continue
    
    const score = calculateRelationshipScore(entry, {
      id: prophecy.id,
      title: prophecy.title,
      tags: prophecy.tags,
      content: prophecy.text
    })
    
    if (score.total > 0.3) {
      candidates.push({
        entry: {
          id: prophecy.id,
          type: 'prophecy',
          label: prophecy.title,
          href: `/prophecies#${prophecy.slug}`
        },
        score: score.total,
        reasons: score.reasons
      })
    }
  }
  
  // Search timeline events
  for (const event of timelineEvents) {
    if (event.id === entry.id) continue
    
    const score = calculateRelationshipScore(entry, {
      id: event.id,
      title: event.title,
      tags: event.tags,
      content: event.description
    })
    
    if (score.total > 0.3) {
      candidates.push({
        entry: {
          id: event.id,
          type: 'timeline-event',
          label: event.title,
          href: `/timeline#${event.slug}`
        },
        score: score.total,
        reasons: score.reasons
      })
    }
  }
  
  // Sort by score and return top suggestions
  return candidates
    .sort((a, b) => b.score - a.score)
    .slice(0, 10)
    .map(c => c.entry)
}

/**
 * Calculate relationship score between two entries
 */
function calculateRelationshipScore(
  entry1: {
    title?: string
    tags?: string[]
    collectionIds?: string[]
    content?: string
  },
  entry2: {
    id: string
    title?: string
    tags?: string[]
    collectionIds?: string[]
    content?: string
  }
): { total: number; reasons: string[] } {
  let score = 0
  const reasons: string[] = []
  
  // Shared tags (strong indicator)
  if (entry1.tags && entry2.tags) {
    const sharedTags = entry1.tags.filter(t => entry2.tags!.includes(t))
    if (sharedTags.length > 0) {
      score += 0.5 * (sharedTags.length / Math.max(entry1.tags.length, entry2.tags.length))
      reasons.push(`${sharedTags.length} shared tags`)
    }
  }
  
  // Shared collections (very strong indicator)
  if (entry1.collectionIds && entry2.collectionIds) {
    const sharedCollections = entry1.collectionIds.filter(c => entry2.collectionIds!.includes(c))
    if (sharedCollections.length > 0) {
      score += 0.7 * sharedCollections.length
      reasons.push(`${sharedCollections.length} shared collections`)
    }
  }
  
  // Title mentioned in content
  if (entry1.title && entry2.content) {
    if (entry2.content.toLowerCase().includes(entry1.title.toLowerCase())) {
      score += 0.6
      reasons.push('mentioned in content')
    }
  }
  
  if (entry2.title && entry1.content) {
    if (entry1.content.toLowerCase().includes(entry2.title.toLowerCase())) {
      score += 0.6
      reasons.push('mentions this entry')
    }
  }
  
  // Similar titles (weak indicator)
  if (entry1.title && entry2.title) {
    const words1 = entry1.title.toLowerCase().split(/\s+/)
    const words2 = entry2.title.toLowerCase().split(/\s+/)
    const sharedWords = words1.filter(w => words2.includes(w) && w.length > 3)
    
    if (sharedWords.length > 0) {
      score += 0.2 * (sharedWords.length / Math.max(words1.length, words2.length))
      reasons.push('similar titles')
    }
  }
  
  return { total: Math.min(score, 1.0), reasons }
}

/**
 * Get relationship suggestions with detailed scoring
 */
export function suggestRelationshipsWithDetails(entry: {
  id?: string
  title?: string
  tags?: string[]
  collectionIds?: string[]
  content?: string
  type?: string
}): Array<{
  entry: RelatedEntry
  score: number
  reasons: string[]
  relationshipType: 'mentioned-in' | 'part-of' | 'related-to' | 'witnessed-by'
}> {
  const candidates: SuggestionCandidate[] = []
  
  // Similar logic as suggestRelationships but with more detail
  // For brevity, using simplified version
  
  const allEntries = [
    ...records.map(r => ({ ...r, entryType: 'record' as const })),
    ...mythics.map(m => ({ ...m, title: m.name, entryType: 'mythic' as const })),
    ...collections.map(c => ({ ...c, entryType: 'collection' as const }))
  ]
  
  for (const candidate of allEntries) {
    if (candidate.id === entry.id) continue
    
    const score = calculateRelationshipScore(entry, candidate)
    
    if (score.total > 0.3) {
      // Determine relationship type
      let relationshipType: 'mentioned-in' | 'part-of' | 'related-to' | 'witnessed-by' = 'related-to'
      
      if (entry.collectionIds?.includes(candidate.id)) {
        relationshipType = 'part-of'
      } else if (candidate.content?.toLowerCase().includes(entry.title?.toLowerCase() || '')) {
        relationshipType = 'mentioned-in'
      }
      
      candidates.push({
        entry: {
          id: candidate.id,
          type: candidate.entryType,
          label: candidate.title || '',
          href: `/${candidate.entryType}s/${candidate.slug || candidate.id}`,
          relationshipType
        },
        score: score.total,
        reasons: score.reasons
      })
    }
  }
  
  return candidates
    .sort((a, b) => b.score - a.score)
    .slice(0, 10)
    .map(c => ({
      entry: c.entry,
      score: c.score,
      reasons: c.reasons,
      relationshipType: c.entry.relationshipType || 'related-to'
    }))
}
