/**
 * Tag Recommendation System
 * 
 * Suggest relevant tags based on entry content
 */

import { archiveTags } from '@/lib/data/tags'
import { tokenize } from '@/lib/search/tokenize'

/**
 * Suggest tags based on entry content
 */
export function suggestTags(content: {
  title?: string
  excerpt?: string
  content?: string
  type?: string
  classification?: string
  location?: string
}): string[] {
  const suggestions = new Set<string>()
  
  // Combine all text for analysis
  const allText = [
    content.title,
    content.excerpt,
    content.content,
    content.type,
    content.classification,
    content.location
  ].filter(Boolean).join(' ').toLowerCase()
  
  // Check each tag for relevance
  for (const tag of archiveTags) {
    const tagTokens = tokenize(tag.label)
    const textTokens = tokenize(allText)
    
    // Check if tag label appears in content
    if (allText.includes(tag.label.toLowerCase())) {
      suggestions.add(tag.id)
      continue
    }
    
    // Check for token matches
    for (const tagToken of tagTokens) {
      if (textTokens.some(t => t.includes(tagToken) || tagToken.includes(t))) {
        suggestions.add(tag.id)
        break
      }
    }
  }
  
  // Specific keyword-based suggestions
  const keywordMap: Record<string, string[]> = {
    // Locations
    'camp half-blood': ['camp-halfblood'],
    'camp halfblood': ['camp-halfblood'],
    'camp jupiter': ['camp-jupiter'],
    'tartarus': ['tartarus', 'underworld'],
    'labyrinth': ['labyrinth'],
    'underworld': ['underworld'],
    'olympus': ['olympus'],
    'new rome': ['new-rome', 'camp-jupiter'],
    'bunker 9': ['bunker-9', 'hephaestus-cabin'],
    
    // Events
    'titan war': ['titan-war'],
    'giant war': ['giant-war'],
    'prophecy of seven': ['prophecy-seven', 'argo-ii-quest'],
    'battle of manhattan': ['battle-manhattan', 'titan-war'],
    'argo ii': ['argo-ii-quest'],
    
    // Affiliations
    'the seven': ['the-seven', 'prophecy-seven'],
    'hephaestus': ['hephaestus-cabin', 'engineering'],
    'athena': ['athena-cabin', 'strategy'],
    'poseidon': ['poseidon-cabin'],
    'jupiter': ['jupiter-cabin', 'camp-jupiter'],
    'hunters of artemis': ['hunters-artemis'],
    'twelfth legion': ['twelfth-legion', 'camp-jupiter'],
    
    // Classifications
    'demigod': ['demigod'],
    'titan': ['titan'],
    'giant': ['giant'],
    'primordial': ['primordial'],
    'olympian': ['olympian'],
    'friendly': ['friendly-mythic'],
    'hostile': ['hostile-mythic'],
    
    // Themes
    'prophecy': ['prophecy'],
    'quest': ['quest'],
    'sacrifice': ['sacrifice'],
    'engineering': ['engineering'],
    'fire': ['fire'],
    'architecture': ['architecture'],
    'strategy': ['strategy'],
    
    // Specific entities/events
    'bob': ['tartarus', 'sacrifice', 'friendly-mythic'],
    'nyx': ['tartarus', 'primordial'],
    'doors of death': ['tartarus', 'underworld'],
    'festus': ['engineering', 'hephaestus-cabin'],
    'percy jackson': ['poseidon-cabin', 'the-seven'],
    'annabeth chase': ['athena-cabin', 'the-seven', 'architecture'],
    'leo valdez': ['hephaestus-cabin', 'the-seven', 'engineering', 'fire'],
    'nico di angelo': ['underworld', 'sacrifice'],
    'hazel levesque': ['the-seven', 'underworld'],
    'jason grace': ['jupiter-cabin', 'the-seven'],
    'piper mclean': ['the-seven'],
    'frank zhang': ['the-seven', 'camp-jupiter']
  }
  
  for (const [keyword, tags] of Object.entries(keywordMap)) {
    if (allText.includes(keyword)) {
      tags.forEach(tag => suggestions.add(tag))
    }
  }
  
  // Type-based suggestions
  if (content.type) {
    const typeMap: Record<string, string[]> = {
      'demigod': ['demigod'],
      'mythic': ['friendly-mythic'],
      'location': [],
      'artifact': ['artifact'],
      'prophecy': ['prophecy'],
      'quest': ['quest'],
      'engineering': ['engineering']
    }
    
    const typeLower = content.type.toLowerCase()
    for (const [key, tags] of Object.entries(typeMap)) {
      if (typeLower.includes(key)) {
        tags.forEach(tag => suggestions.add(tag))
      }
    }
  }
  
  // Classification-based suggestions
  if (content.classification) {
    const classLower = content.classification.toLowerCase()
    if (classLower.includes('friendly')) suggestions.add('friendly-mythic')
    if (classLower.includes('hostile')) suggestions.add('hostile-mythic')
    if (classLower.includes('divine')) suggestions.add('olympian')
    if (classLower.includes('primordial')) suggestions.add('primordial')
  }
  
  return Array.from(suggestions)
}

/**
 * Get tag suggestions with confidence scores
 */
export function suggestTagsWithConfidence(content: {
  title?: string
  excerpt?: string
  content?: string
  type?: string
  classification?: string
  location?: string
}): Array<{ tagId: string; confidence: number; reason: string }> {
  const suggestions: Array<{ tagId: string; confidence: number; reason: string }> = []
  const allText = [
    content.title,
    content.excerpt,
    content.content,
    content.type,
    content.classification,
    content.location
  ].filter(Boolean).join(' ').toLowerCase()
  
  for (const tag of archiveTags) {
    let confidence = 0
    const reasons: string[] = []
    
    // Exact label match in title (highest confidence)
    if (content.title?.toLowerCase().includes(tag.label.toLowerCase())) {
      confidence += 0.9
      reasons.push('mentioned in title')
    }
    
    // Exact label match in excerpt
    if (content.excerpt?.toLowerCase().includes(tag.label.toLowerCase())) {
      confidence += 0.7
      reasons.push('mentioned in excerpt')
    }
    
    // Exact label match in content
    if (content.content?.toLowerCase().includes(tag.label.toLowerCase())) {
      confidence += 0.5
      reasons.push('mentioned in content')
    }
    
    // Token-based partial match
    const tagTokens = tokenize(tag.label)
    const textTokens = tokenize(allText)
    const matchingTokens = tagTokens.filter(tt => 
      textTokens.some(t => t.includes(tt) || tt.includes(t))
    )
    
    if (matchingTokens.length > 0) {
      confidence += 0.3 * (matchingTokens.length / tagTokens.length)
      reasons.push('related keywords found')
    }
    
    if (confidence > 0.3) {
      suggestions.push({
        tagId: tag.id,
        confidence: Math.min(confidence, 1.0),
        reason: reasons.join(', ')
      })
    }
  }
  
  // Sort by confidence
  return suggestions.sort((a, b) => b.confidence - a.confidence)
}
