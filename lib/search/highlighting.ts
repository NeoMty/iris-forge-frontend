/**
 * Search Highlighting Utilities
 * 
 * Highlight matching terms in search results
 */

import { tokenize } from './tokenize'

/**
 * Highlight matching terms in text
 * Returns text with <mark> tags around matches
 */
export function highlightMatches(text: string, query: string): string {
  if (!query || !text) return text
  
  const queryTokens = tokenize(query)
  if (queryTokens.length === 0) return text
  
  let highlightedText = text
  
  // Sort tokens by length (longest first) to avoid partial replacements
  const sortedTokens = [...queryTokens].sort((a, b) => b.length - a.length)
  
  for (const token of sortedTokens) {
    // Create case-insensitive regex
    const regex = new RegExp(`(${escapeRegex(token)})`, 'gi')
    highlightedText = highlightedText.replace(regex, '<mark>$1</mark>')
  }
  
  return highlightedText
}

/**
 * Extract and highlight excerpt from content
 */
export function highlightExcerpt(
  content: string,
  query: string,
  maxLength: number = 200
): string {
  if (!query || !content) return content.substring(0, maxLength) + '...'
  
  const lowerContent = content.toLowerCase()
  const queryTokens = tokenize(query)
  
  // Find first match position
  let matchIndex = -1
  for (const token of queryTokens) {
    const index = lowerContent.indexOf(token.toLowerCase())
    if (index !== -1 && (matchIndex === -1 || index < matchIndex)) {
      matchIndex = index
    }
  }
  
  // Extract context around match
  const start = Math.max(0, matchIndex - maxLength / 2)
  const end = Math.min(content.length, matchIndex + maxLength / 2)
  
  let excerpt = content.substring(start, end)
  if (start > 0) excerpt = '...' + excerpt
  if (end < content.length) excerpt = excerpt + '...'
  
  // Highlight matches in excerpt
  return highlightMatches(excerpt, query)
}

/**
 * Escape special regex characters
 */
function escapeRegex(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

/**
 * Strip HTML tags (for display)
 */
export function stripHtml(html: string): string {
  return html.replace(/<[^>]*>/g, '')
}

/**
 * Count matches in text
 */
export function countMatches(text: string, query: string): number {
  if (!query || !text) return 0
  
  const lowerText = text.toLowerCase()
  const queryTokens = tokenize(query)
  
  let count = 0
  for (const token of queryTokens) {
    const regex = new RegExp(escapeRegex(token), 'gi')
    const matches = lowerText.match(regex)
    if (matches) count += matches.length
  }
  
  return count
}
