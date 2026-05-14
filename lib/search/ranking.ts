/**
 * Search Ranking Utilities
 * 
 * Calculate relevance scores for search results
 */

import { tokenize, fuzzyMatch } from './tokenize'
import { countMatches } from './highlighting'

// Field weights for relevance scoring
const FIELD_WEIGHTS = {
  title: 10,
  aliases: 8,
  tags: 6,
  excerpt: 4,
  content: 2
}

/**
 * Calculate relevance score for a search match
 */
export function calculateRelevanceScore(
  query: string,
  fields: {
    title?: string
    aliases?: string[]
    tags?: string[]
    excerpt?: string
    content?: string
  }
): number {
  let score = 0
  const queryTokens = tokenize(query)
  
  if (queryTokens.length === 0) return 0
  
  // Title matches (highest weight)
  if (fields.title) {
    const titleTokens = tokenize(fields.title)
    const exactMatch = fields.title.toLowerCase().includes(query.toLowerCase())
    const partialMatches = countTokenMatches(queryTokens, titleTokens)
    
    if (exactMatch) {
      score += FIELD_WEIGHTS.title * 2 // Bonus for exact match
    } else {
      score += partialMatches * FIELD_WEIGHTS.title
    }
  }
  
  // Alias matches
  if (fields.aliases && fields.aliases.length > 0) {
    for (const alias of fields.aliases) {
      const aliasTokens = tokenize(alias)
      const exactMatch = alias.toLowerCase().includes(query.toLowerCase())
      const partialMatches = countTokenMatches(queryTokens, aliasTokens)
      
      if (exactMatch) {
        score += FIELD_WEIGHTS.aliases * 2
      } else {
        score += partialMatches * FIELD_WEIGHTS.aliases
      }
    }
  }
  
  // Tag matches
  if (fields.tags && fields.tags.length > 0) {
    for (const tag of fields.tags) {
      const tagTokens = tokenize(tag)
      const partialMatches = countTokenMatches(queryTokens, tagTokens)
      score += partialMatches * FIELD_WEIGHTS.tags
    }
  }
  
  // Excerpt matches
  if (fields.excerpt) {
    const excerptMatches = countMatches(fields.excerpt, query)
    score += excerptMatches * FIELD_WEIGHTS.excerpt
  }
  
  // Content matches (lowest weight but can accumulate)
  if (fields.content) {
    const contentMatches = Math.min(countMatches(fields.content, query), 10) // Cap at 10
    score += contentMatches * FIELD_WEIGHTS.content
  }
  
  return score
}

/**
 * Count matching tokens between query and field
 */
function countTokenMatches(queryTokens: string[], fieldTokens: string[]): number {
  let matches = 0
  
  for (const queryToken of queryTokens) {
    for (const fieldToken of fieldTokens) {
      if (fieldToken.includes(queryToken) || queryToken.includes(fieldToken)) {
        matches++
      }
    }
  }
  
  return matches
}

/**
 * Sort results by relevance score
 */
export function sortByRelevance<T extends { relevanceScore: number }>(
  results: T[]
): T[] {
  return [...results].sort((a, b) => b.relevanceScore - a.relevanceScore)
}

/**
 * Sort results alphabetically
 */
export function sortAlphabetically<T extends { title: string }>(
  results: T[]
): T[] {
  return [...results].sort((a, b) => a.title.localeCompare(b.title))
}

/**
 * Sort results by date (newest first)
 */
export function sortByNewest<T extends { createdAt?: string }>(
  results: T[]
): T[] {
  return [...results].sort((a, b) => {
    const dateA = new Date(a.createdAt || 0).getTime()
    const dateB = new Date(b.createdAt || 0).getTime()
    return dateB - dateA
  })
}

/**
 * Sort results by date (oldest first)
 */
export function sortByOldest<T extends { createdAt?: string }>(
  results: T[]
): T[] {
  return [...results].sort((a, b) => {
    const dateA = new Date(a.createdAt || 0).getTime()
    const dateB = new Date(b.createdAt || 0).getTime()
    return dateA - dateB
  })
}
