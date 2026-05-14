/**
 * Central Data Export
 * 
 * Single source of truth for all archive data
 */

// Export all data
export * from './tags'
export * from './collections'
export * from './records'
export * from './mythics'
export * from './prophecies'
export * from './timeline'

// Re-export types for convenience
export type {
  ArchiveTag,
  CollectionEntry,
  RecordEntry,
  MythicEntry,
  ProphecyEntry,
  TimelineEvent,
  SearchResult,
  SearchQuery,
  SearchResponse,
  FilterOptions
} from '@/lib/types'
