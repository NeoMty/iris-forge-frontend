/**
 * Tokenization Utilities
 * 
 * Text processing for search indexing and matching
 */

// Stop words to ignore in search
const STOP_WORDS = new Set([
  'a', 'an', 'and', 'are', 'as', 'at', 'be', 'by', 'for', 'from',
  'has', 'he', 'in', 'is', 'it', 'its', 'of', 'on', 'that', 'the',
  'to', 'was', 'will', 'with'
])

/**
 * Tokenize text into searchable terms
 */
export function tokenize(text: string): string[] {
  if (!text) return []
  
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, ' ') // Remove punctuation except hyphens
    .split(/\s+/)
    .filter(token => token.length > 1 && !STOP_WORDS.has(token))
}

/**
 * Create n-grams for partial matching
 */
export function createNGrams(text: string, n: number = 3): string[] {
  const tokens = tokenize(text)
  const ngrams: string[] = []
  
  for (const token of tokens) {
    if (token.length >= n) {
      for (let i = 0; i <= token.length - n; i++) {
        ngrams.push(token.substring(i, i + n))
      }
    }
  }
  
  return ngrams
}

/**
 * Normalize text for comparison
 */
export function normalize(text: string): string {
  return text.toLowerCase().trim()
}

/**
 * Check if query matches text (fuzzy)
 */
export function fuzzyMatch(query: string, text: string, threshold: number = 0.7): boolean {
  const queryTokens = tokenize(query)
  const textTokens = tokenize(text)
  
  if (queryTokens.length === 0) return false
  
  let matches = 0
  for (const queryToken of queryTokens) {
    if (textTokens.some(textToken => textToken.includes(queryToken) || queryToken.includes(textToken))) {
      matches++
    }
  }
  
  return matches / queryTokens.length >= threshold
}

/**
 * Extract context around a match
 */
export function extractContext(text: string, query: string, contextLength: number = 100): string {
  const lowerText = text.toLowerCase()
  const lowerQuery = query.toLowerCase()
  
  const index = lowerText.indexOf(lowerQuery)
  if (index === -1) return text.substring(0, contextLength) + '...'
  
  const start = Math.max(0, index - contextLength / 2)
  const end = Math.min(text.length, index + lowerQuery.length + contextLength / 2)
  
  let excerpt = text.substring(start, end)
  if (start > 0) excerpt = '...' + excerpt
  if (end < text.length) excerpt = excerpt + '...'
  
  return excerpt
}
