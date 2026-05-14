/**
 * Archive Search Engine
 * 
 * Main search functionality for the Iris Forge archive
 */

import { SearchResult, SearchQuery, SearchResponse } from '@/lib/types'
import { records } from '@/lib/data/records'
import { mythics } from '@/lib/data/mythics'
import { collections } from '@/lib/data/collections'
import { prophecies } from '@/lib/data/prophecies'
import { timelineEvents } from '@/lib/data/timeline'
import { calculateRelevanceScore, sortByRelevance, sortAlphabetically, sortByNewest, sortByOldest } from './ranking'
import { highlightExcerpt } from './highlighting'
import { tokenize } from './tokenize'

/**
 * Main search function
 */
export function searchArchive(searchQuery: SearchQuery): SearchResponse {
  const startTime = performance.now()
  const { query, filters, sort = 'relevance', limit = 50, offset = 0 } = searchQuery
  
  if (!query || query.trim().length === 0) {
    return {
      results: [],
      total: 0,
      query: '',
      executionTime: 0
    }
  }
  
  let results: SearchResult[] = []
  
  // Search records
  if (!filters?.type || filters.type.includes('record')) {
    results.push(...searchRecords(query, filters))
  }
  
  // Search mythics
  if (!filters?.type || filters.type.includes('mythic')) {
    results.push(...searchMythics(query, filters))
  }
  
  // Search collections
  if (!filters?.type || filters.type.includes('collection')) {
    results.push(...searchCollections(query, filters))
  }
  
  // Search prophecies
  if (!filters?.type || filters.type.includes('prophecy')) {
    results.push(...searchProphecies(query, filters))
  }
  
  // Search timeline events
  if (!filters?.type || filters.type.includes('timeline-event')) {
    results.push(...searchTimelineEvents(query, filters))
  }
  
  // Apply sorting
  results = applySorting(results, sort)
  
  // Apply pagination
  const total = results.length
  results = results.slice(offset, offset + limit)
  
  const endTime = performance.now()
  
  return {
    results,
    total,
    query,
    filters,
    executionTime: endTime - startTime
  }
}

/**
 * Search records
 */
function searchRecords(query: string, filters?: SearchQuery['filters']): SearchResult[] {
  const results: SearchResult[] = []
  
  for (const record of records) {
    // Apply filters
    if (filters?.reliability && !filters.reliability.includes(record.archiveReliability)) {
      continue
    }
    
    if (filters?.tags && filters.tags.length > 0) {
      const hasTag = filters.tags.some(tag => record.tags.includes(tag))
      if (!hasTag) continue
    }
    
    if (filters?.collections && filters.collections.length > 0) {
      const hasCollection = filters.collections.some(col => record.collectionIds?.includes(col))
      if (!hasCollection) continue
    }
    
    // Calculate relevance
    const relevanceScore = calculateRelevanceScore(query, {
      title: record.title,
      aliases: record.aliases,
      tags: record.tags,
      excerpt: record.excerpt,
      content: record.content
    })
    
    if (relevanceScore > 0) {
      const matchedFields: string[] = []
      if (record.title.toLowerCase().includes(query.toLowerCase())) matchedFields.push('title')
      if (record.aliases?.some(a => a.toLowerCase().includes(query.toLowerCase()))) matchedFields.push('aliases')
      if (record.tags.some(t => t.toLowerCase().includes(query.toLowerCase()))) matchedFields.push('tags')
      
      results.push({
        id: record.id,
        type: 'record',
        title: record.title,
        excerpt: record.excerpt,
        href: `/records/${record.slug || record.id}`,
        relevanceScore,
        matchedFields,
        highlightedExcerpt: highlightExcerpt(record.content, query),
        classification: record.classification,
        tags: record.tags
      })
    }
  }
  
  return results
}

/**
 * Search mythics
 */
function searchMythics(query: string, filters?: SearchQuery['filters']): SearchResult[] {
  const results: SearchResult[] = []
  
  for (const mythic of mythics) {
    // Apply filters
    if (filters?.classification && !filters.classification.includes(mythic.classification)) {
      continue
    }
    
    if (filters?.reliability && !filters.reliability.includes(mythic.archiveReliability)) {
      continue
    }
    
    if (filters?.tags && filters.tags.length > 0) {
      const hasTag = filters.tags.some(tag => mythic.tags.includes(tag))
      if (!hasTag) continue
    }
    
    // Calculate relevance
    const relevanceScore = calculateRelevanceScore(query, {
      title: mythic.name,
      aliases: mythic.aliases,
      tags: mythic.tags,
      excerpt: mythic.alignment || '',
      content: mythic.content
    })
    
    if (relevanceScore > 0) {
      const matchedFields: string[] = []
      if (mythic.name.toLowerCase().includes(query.toLowerCase())) matchedFields.push('title')
      if (mythic.aliases?.some(a => a.toLowerCase().includes(query.toLowerCase()))) matchedFields.push('aliases')
      
      results.push({
        id: mythic.id,
        type: 'mythic',
        title: mythic.name,
        excerpt: mythic.alignment || `${mythic.classification} entity`,
        href: `/mythics/${mythic.slug}`,
        relevanceScore,
        matchedFields,
        highlightedExcerpt: highlightExcerpt(mythic.content, query),
        classification: {
          label: mythic.classification,
          variant: mythic.classification
        },
        tags: mythic.tags
      })
    }
  }
  
  return results
}

/**
 * Search collections
 */
function searchCollections(query: string, filters?: SearchQuery['filters']): SearchResult[] {
  const results: SearchResult[] = []
  
  for (const collection of collections) {
    // Apply filters
    if (filters?.tags && filters.tags.length > 0) {
      const hasTag = filters.tags.some(tag => collection.tags.includes(tag))
      if (!hasTag) continue
    }
    
    // Calculate relevance
    const relevanceScore = calculateRelevanceScore(query, {
      title: collection.title,
      tags: collection.tags,
      excerpt: collection.description
    })
    
    if (relevanceScore > 0) {
      const matchedFields: string[] = []
      if (collection.title.toLowerCase().includes(query.toLowerCase())) matchedFields.push('title')
      
      results.push({
        id: collection.id,
        type: 'collection',
        title: collection.title,
        excerpt: collection.description,
        href: `/collections/${collection.slug}`,
        relevanceScore,
        matchedFields,
        tags: collection.tags
      })
    }
  }
  
  return results
}

/**
 * Search prophecies
 */
function searchProphecies(query: string, filters?: SearchQuery['filters']): SearchResult[] {
  const results: SearchResult[] = []
  
  for (const prophecy of prophecies) {
    // Apply filters
    if (filters?.reliability && !filters.reliability.includes(prophecy.archiveReliability)) {
      continue
    }
    
    if (filters?.tags && filters.tags.length > 0) {
      const hasTag = filters.tags.some(tag => prophecy.tags.includes(tag))
      if (!hasTag) continue
    }
    
    // Calculate relevance
    const relevanceScore = calculateRelevanceScore(query, {
      title: prophecy.title,
      tags: prophecy.tags,
      content: prophecy.text
    })
    
    if (relevanceScore > 0) {
      results.push({
        id: prophecy.id,
        type: 'prophecy',
        title: prophecy.title,
        excerpt: prophecy.text.substring(0, 100) + '...',
        href: `/prophecies#${prophecy.slug}`,
        relevanceScore,
        matchedFields: ['content'],
        highlightedExcerpt: highlightExcerpt(prophecy.text, query),
        tags: prophecy.tags
      })
    }
  }
  
  return results
}

/**
 * Search timeline events
 */
function searchTimelineEvents(query: string, filters?: SearchQuery['filters']): SearchResult[] {
  const results: SearchResult[] = []
  
  for (const event of timelineEvents) {
    // Apply filters
    if (filters?.reliability && !filters.reliability.includes(event.archiveReliability)) {
      continue
    }
    
    if (filters?.tags && filters.tags.length > 0) {
      const hasTag = filters.tags.some(tag => event.tags.includes(tag))
      if (!hasTag) continue
    }
    
    // Calculate relevance
    const relevanceScore = calculateRelevanceScore(query, {
      title: event.title,
      tags: event.tags,
      excerpt: event.description
    })
    
    if (relevanceScore > 0) {
      results.push({
        id: event.id,
        type: 'timeline-event',
        title: event.title,
        excerpt: `${event.date} - ${event.description}`,
        href: `/timeline#${event.slug}`,
        relevanceScore,
        matchedFields: ['title'],
        tags: event.tags
      })
    }
  }
  
  return results
}

/**
 * Apply sorting to results
 */
function applySorting(results: SearchResult[], sort: SearchQuery['sort']): SearchResult[] {
  switch (sort) {
    case 'alphabetical':
      return sortAlphabetically(results)
    case 'newest':
    case 'oldest':
      // For now, sort by relevance since SearchResult doesn't have createdAt
      // In future, we can add createdAt to SearchResult type
      return sortByRelevance(results)
    case 'relevance':
    default:
      return sortByRelevance(results)
  }
}

/**
 * Get search suggestions (for autocomplete)
 */
export function getSearchSuggestions(query: string, limit: number = 5): SearchResult[] {
  if (!query || query.length < 2) return []
  
  const results = searchArchive({ query, limit })
  return results.results.slice(0, limit)
}
