/**
 * Entry Validation Utilities
 * 
 * Validate archive entries for completeness and immersion
 */

import { RecordEntry, MythicEntry, ProphecyEntry, TimelineEvent, CollectionEntry } from '@/lib/types'

export interface ValidationIssue {
  field: string
  severity: 'error' | 'warning'
  message: string
}

export interface ValidationResult {
  valid: boolean
  errors: ValidationIssue[]
  warnings: ValidationIssue[]
}

// Forbidden terms that break immersion
const FORBIDDEN_TERMS = [
  'canon',
  'headcanon',
  'fanon',
  'fandom',
  'fictional',
  'au',
  'alternate universe',
  'roleplay',
  'rp',
  'book character',
  'in the books',
  'rick riordan',
  'author',
  'plot armor',
  'mary sue',
  'ship',
  'shipping',
  'ooc',
  'out of character'
]

// Suggested replacements
const TERM_REPLACEMENTS: Record<string, string> = {
  'canon': 'verified record',
  'headcanon': 'probable account',
  'fanon': 'unverified account',
  'fictional': 'mythological',
  'book character': 'recorded individual',
  'in the books': 'in verified records'
}

/**
 * Validate a record entry
 */
export function validateRecord(entry: Partial<RecordEntry>): ValidationResult {
  const errors: ValidationIssue[] = []
  const warnings: ValidationIssue[] = []

  // Required fields
  if (!entry.title || entry.title.trim().length === 0) {
    errors.push({
      field: 'title',
      severity: 'error',
      message: 'Title is required'
    })
  }

  if (!entry.slug || entry.slug.trim().length === 0) {
    errors.push({
      field: 'slug',
      severity: 'error',
      message: 'Slug is required for URL routing'
    })
  }

  if (!entry.excerpt || entry.excerpt.trim().length === 0) {
    errors.push({
      field: 'excerpt',
      severity: 'error',
      message: 'Excerpt/summary is required'
    })
  }

  if (!entry.type || entry.type.trim().length === 0) {
    errors.push({
      field: 'type',
      severity: 'error',
      message: 'Entry type is required (e.g., Demigod, Location, Artifact)'
    })
  }

  if (!entry.archiveReliability) {
    errors.push({
      field: 'archiveReliability',
      severity: 'error',
      message: 'Archive reliability level is required'
    })
  }

  // Warnings for missing optional but recommended fields
  if (!entry.tags || entry.tags.length === 0) {
    warnings.push({
      field: 'tags',
      severity: 'warning',
      message: 'No tags assigned - entry will be harder to discover'
    })
  }

  if (!entry.content || entry.content.trim().length === 0) {
    warnings.push({
      field: 'content',
      severity: 'warning',
      message: 'No detailed content - consider adding more information'
    })
  }

  if (!entry.metadata || entry.metadata.length === 0) {
    warnings.push({
      field: 'metadata',
      severity: 'warning',
      message: 'No metadata - consider adding classification, affiliation, etc.'
    })
  }

  if (!entry.collectionIds || entry.collectionIds.length === 0) {
    warnings.push({
      field: 'collectionIds',
      severity: 'warning',
      message: 'Not assigned to any collections - consider adding to relevant collections'
    })
  }

  // Check for overly long Leo notes
  if (entry.leoNote && entry.leoNote.length > 200) {
    warnings.push({
      field: 'leoNote',
      severity: 'warning',
      message: 'Leo note is quite long - keep it brief and punchy'
    })
  }

  // Check for immersion-breaking terms
  const allText = [
    entry.title,
    entry.excerpt,
    entry.content,
    entry.leoNote,
    ...(entry.aliases || [])
  ].join(' ').toLowerCase()

  for (const term of FORBIDDEN_TERMS) {
    if (allText.includes(term.toLowerCase())) {
      const replacement = TERM_REPLACEMENTS[term]
      warnings.push({
        field: 'content',
        severity: 'warning',
        message: replacement
          ? `Possible immersion break: use "${replacement}" instead of "${term}"`
          : `Possible immersion break: avoid using "${term}"`
      })
    }
  }

  return {
    valid: errors.length === 0,
    errors,
    warnings
  }
}

/**
 * Validate a mythic entry
 */
export function validateMythic(entry: Partial<MythicEntry>): ValidationResult {
  const errors: ValidationIssue[] = []
  const warnings: ValidationIssue[] = []

  // Required fields
  if (!entry.name || entry.name.trim().length === 0) {
    errors.push({
      field: 'name',
      severity: 'error',
      message: 'Name is required'
    })
  }

  if (!entry.slug || entry.slug.trim().length === 0) {
    errors.push({
      field: 'slug',
      severity: 'error',
      message: 'Slug is required for URL routing'
    })
  }

  if (!entry.classification) {
    errors.push({
      field: 'classification',
      severity: 'error',
      message: 'Classification is required (friendly-mythic, unknown-signature, hostile-mythic, etc.)'
    })
  }

  if (!entry.archiveReliability) {
    errors.push({
      field: 'archiveReliability',
      severity: 'error',
      message: 'Archive reliability level is required'
    })
  }

  // Warnings
  if (!entry.tags || entry.tags.length === 0) {
    warnings.push({
      field: 'tags',
      severity: 'warning',
      message: 'No tags assigned'
    })
  }

  if (!entry.location) {
    warnings.push({
      field: 'location',
      severity: 'warning',
      message: 'No location specified - where was this entity last seen?'
    })
  }

  if (!entry.threatPotential) {
    warnings.push({
      field: 'threatPotential',
      severity: 'warning',
      message: 'No threat assessment - consider adding threat potential level'
    })
  }

  return {
    valid: errors.length === 0,
    errors,
    warnings
  }
}

/**
 * Validate a prophecy entry
 */
export function validateProphecy(entry: Partial<ProphecyEntry>): ValidationResult {
  const errors: ValidationIssue[] = []
  const warnings: ValidationIssue[] = []

  if (!entry.title || entry.title.trim().length === 0) {
    errors.push({
      field: 'title',
      severity: 'error',
      message: 'Title is required'
    })
  }

  if (!entry.slug || entry.slug.trim().length === 0) {
    errors.push({
      field: 'slug',
      severity: 'error',
      message: 'Slug is required'
    })
  }

  if (!entry.text || entry.text.trim().length === 0) {
    errors.push({
      field: 'text',
      severity: 'error',
      message: 'Prophecy text is required'
    })
  }

  if (!entry.source) {
    errors.push({
      field: 'source',
      severity: 'error',
      message: 'Source is required (e.g., Oracle of Delphi, Rachel Elizabeth Dare)'
    })
  }

  if (!entry.archiveReliability) {
    errors.push({
      field: 'archiveReliability',
      severity: 'error',
      message: 'Archive reliability level is required'
    })
  }

  if (!entry.status) {
    warnings.push({
      field: 'status',
      severity: 'warning',
      message: 'No status specified - is this pending, fulfilled, or failed?'
    })
  }

  return {
    valid: errors.length === 0,
    errors,
    warnings
  }
}

/**
 * Validate a timeline event
 */
export function validateTimelineEvent(entry: Partial<TimelineEvent>): ValidationResult {
  const errors: ValidationIssue[] = []
  const warnings: ValidationIssue[] = []

  if (!entry.title || entry.title.trim().length === 0) {
    errors.push({
      field: 'title',
      severity: 'error',
      message: 'Title is required'
    })
  }

  if (!entry.slug || entry.slug.trim().length === 0) {
    errors.push({
      field: 'slug',
      severity: 'error',
      message: 'Slug is required'
    })
  }

  if (!entry.date || entry.date.trim().length === 0) {
    errors.push({
      field: 'date',
      severity: 'error',
      message: 'Date is required (e.g., Summer 2010, Winter 2007)'
    })
  }

  if (!entry.description || entry.description.trim().length === 0) {
    errors.push({
      field: 'description',
      severity: 'error',
      message: 'Description is required'
    })
  }

  if (!entry.archiveReliability) {
    errors.push({
      field: 'archiveReliability',
      severity: 'error',
      message: 'Archive reliability level is required'
    })
  }

  if (!entry.location) {
    warnings.push({
      field: 'location',
      severity: 'warning',
      message: 'No location specified - where did this event occur?'
    })
  }

  if (!entry.participants || entry.participants.length === 0) {
    warnings.push({
      field: 'participants',
      severity: 'warning',
      message: 'No participants listed - who was involved?'
    })
  }

  return {
    valid: errors.length === 0,
    errors,
    warnings
  }
}

/**
 * Validate a collection
 */
export function validateCollection(entry: Partial<CollectionEntry>): ValidationResult {
  const errors: ValidationIssue[] = []
  const warnings: ValidationIssue[] = []

  if (!entry.title || entry.title.trim().length === 0) {
    errors.push({
      field: 'title',
      severity: 'error',
      message: 'Title is required'
    })
  }

  if (!entry.slug || entry.slug.trim().length === 0) {
    errors.push({
      field: 'slug',
      severity: 'error',
      message: 'Slug is required'
    })
  }

  if (!entry.description || entry.description.trim().length === 0) {
    errors.push({
      field: 'description',
      severity: 'error',
      message: 'Description is required'
    })
  }

  if (entry.entryCount === undefined || entry.entryCount === null) {
    errors.push({
      field: 'entryCount',
      severity: 'error',
      message: 'Entry count is required'
    })
  }

  if (!entry.recordIds || entry.recordIds.length === 0) {
    warnings.push({
      field: 'recordIds',
      severity: 'warning',
      message: 'No records assigned to this collection'
    })
  }

  if (entry.recordIds && entry.entryCount && entry.recordIds.length !== entry.entryCount) {
    warnings.push({
      field: 'entryCount',
      severity: 'warning',
      message: `Entry count (${entry.entryCount}) doesn't match number of record IDs (${entry.recordIds.length})`
    })
  }

  return {
    valid: errors.length === 0,
    errors,
    warnings
  }
}

/**
 * Check for duplicate slugs across all entries
 */
export function checkDuplicateSlugs(entries: Array<{ slug?: string; title?: string }>): ValidationIssue[] {
  const slugMap = new Map<string, string[]>()
  const issues: ValidationIssue[] = []

  for (const entry of entries) {
    if (entry.slug) {
      if (!slugMap.has(entry.slug)) {
        slugMap.set(entry.slug, [])
      }
      slugMap.get(entry.slug)!.push(entry.title || 'Untitled')
    }
  }

  for (const [slug, titles] of slugMap.entries()) {
    if (titles.length > 1) {
      issues.push({
        field: 'slug',
        severity: 'error',
        message: `Duplicate slug "${slug}" found in: ${titles.join(', ')}`
      })
    }
  }

  return issues
}

/**
 * Validate any entry type
 */
export function validateEntry(
  entry: Partial<RecordEntry | MythicEntry | ProphecyEntry | TimelineEvent | CollectionEntry>,
  type: 'record' | 'mythic' | 'prophecy' | 'timeline-event' | 'collection'
): ValidationResult {
  switch (type) {
    case 'record':
      return validateRecord(entry as Partial<RecordEntry>)
    case 'mythic':
      return validateMythic(entry as Partial<MythicEntry>)
    case 'prophecy':
      return validateProphecy(entry as Partial<ProphecyEntry>)
    case 'timeline-event':
      return validateTimelineEvent(entry as Partial<TimelineEvent>)
    case 'collection':
      return validateCollection(entry as Partial<CollectionEntry>)
    default:
      return {
        valid: false,
        errors: [{ field: 'type', severity: 'error', message: 'Unknown entry type' }],
        warnings: []
      }
  }
}
