/**
 * Centralized Type System for Iris Forge Archive
 * 
 * Scalable schema architecture designed for future database integration
 */

// Base types
export type ArchiveReliability = 'verified' | 'probable' | 'uncertain' | 'conflicting'
export type SpoilerLevel = 'low' | 'medium' | 'high'
export type MythicClassification = 'friendly-mythic' | 'unknown-signature' | 'hostile-mythic' | 'divine-presence' | 'primordial-interference'
export type ThreatPotential = 'minimal' | 'moderate' | 'significant' | 'extreme'
export type BadgeVariant = 'verified' | 'camp-halfblood' | 'camp-jupiter' | 'default' | 'warning'

// Archive Tag
export interface ArchiveTag {
  id: string
  label: string
  category: 'location' | 'event' | 'affiliation' | 'classification' | 'timeline' | 'theme'
  description?: string
}

// Related Entry Reference
export interface RelatedEntry {
  id: string
  type: 'record' | 'mythic' | 'collection' | 'prophecy' | 'timeline-event'
  label: string
  href: string
  relationshipType?: 'mentioned-in' | 'part-of' | 'related-to' | 'witnessed-by' | 'created-by'
}

// Metadata Item
export interface MetadataItem {
  label: string
  value: string | string[]
  type?: 'text' | 'list' | 'link' | 'date' | 'classification'
}

// Classification Badge
export interface ClassificationBadge {
  label: string
  variant: BadgeVariant | MythicClassification
}

// Record Entry (Demigods, Entities, Locations, Artifacts, etc.)
export interface RecordEntry {
  id: string
  slug?: string
  title: string
  aliases?: string[]
  type: string
  excerpt: string
  content: string
  classification?: ClassificationBadge
  archiveReliability: ArchiveReliability
  collectionIds?: string[]
  tags: string[]
  metadata: MetadataItem[]
  relatedEntries?: RelatedEntry[]
  leoNote?: string
  createdAt?: string
  updatedAt?: string
  visibility?: 'public' | 'restricted' | 'classified'
  searchableContent?: string // Pre-processed for search
}

// Collection Entry
export interface CollectionEntry {
  id: string
  slug: string
  title: string
  description: string
  entryCount: number
  spoilerLevel: SpoilerLevel
  badge?: ClassificationBadge
  leoNote?: string
  recordIds: string[]
  tags: string[]
  createdAt?: string
  updatedAt?: string
}

// Mythic Entry
export interface MythicEntry {
  id: string
  slug: string
  name: string
  aliases?: string[]
  classification: MythicClassification
  alignment?: string
  location?: string
  threatPotential?: ThreatPotential
  content: string
  metadata: MetadataItem[]
  relatedEntries?: RelatedEntry[]
  leoNote?: string
  tags: string[]
  archiveReliability: ArchiveReliability
  createdAt?: string
  updatedAt?: string
}

// Prophecy Entry
export interface ProphecyEntry {
  id: string
  slug: string
  title: string
  text: string
  source: string
  archiveReliability: ArchiveReliability
  relatedEntries?: RelatedEntry[]
  tags: string[]
  dateRecorded?: string
  dateFullfilled?: string
  status?: 'pending' | 'fulfilled' | 'failed' | 'ongoing'
  createdAt?: string
  updatedAt?: string
}

// Timeline Event
export interface TimelineEvent {
  id: string
  slug: string
  date: string
  title: string
  description: string
  archiveReliability: ArchiveReliability
  relatedEntries?: RelatedEntry[]
  tags: string[]
  location?: string
  participants?: string[]
  outcome?: string
  createdAt?: string
  updatedAt?: string
}

// Archive Category
export interface ArchiveCategory {
  id: string
  slug: string
  title: string
  description: string
  icon: string
  entryCount: number
  href: string
}

// Leo's Lab Entry
export interface LeoLabEntry {
  id: string
  slug: string
  title: string
  description: string
  status: 'active' | 'in-progress' | 'archived' | 'experimental'
  content: string
  tags: string[]
  warnings?: string[]
  leoNote?: string
  createdAt?: string
  updatedAt?: string
}

// Search Result
export interface SearchResult {
  id: string
  type: 'record' | 'mythic' | 'collection' | 'prophecy' | 'timeline-event' | 'leo-lab'
  title: string
  excerpt: string
  href: string
  relevanceScore: number
  matchedFields: string[]
  highlightedExcerpt?: string
  classification?: ClassificationBadge
  tags?: string[]
}

// Search Query
export interface SearchQuery {
  query: string
  filters?: {
    type?: SearchResult['type'][]
    classification?: MythicClassification[]
    reliability?: ArchiveReliability[]
    tags?: string[]
    collections?: string[]
  }
  sort?: 'relevance' | 'alphabetical' | 'newest' | 'oldest'
  limit?: number
  offset?: number
}

// Search Response
export interface SearchResponse {
  results: SearchResult[]
  total: number
  query: string
  filters?: SearchQuery['filters']
  executionTime?: number
}

// Filter Options
export interface FilterOptions {
  classifications: { value: MythicClassification; label: string; count: number }[]
  reliabilities: { value: ArchiveReliability; label: string; count: number }[]
  tags: { value: string; label: string; count: number }[]
  collections: { value: string; label: string; count: number }[]
  types: { value: SearchResult['type']; label: string; count: number }[]
}

// Relationship Map
export interface RelationshipMap {
  [entryId: string]: {
    relatedTo: RelatedEntry[]
    referencedBy: RelatedEntry[]
    sharedTags: string[]
    sharedCollections: string[]
  }
}

// Search Index Entry
export interface SearchIndexEntry {
  id: string
  type: SearchResult['type']
  title: string
  titleTokens: string[]
  aliases?: string[]
  aliasTokens: string[]
  excerpt: string
  excerptTokens: string[]
  content: string
  contentTokens: string[]
  tags: string[]
  tagTokens: string[]
  classification?: string
  reliability: ArchiveReliability
  href: string
}

// Tag Map
export interface TagMap {
  [tagId: string]: {
    tag: ArchiveTag
    entries: {
      id: string
      type: SearchResult['type']
      title: string
      href: string
    }[]
  }
}

// Collection Index
export interface CollectionIndex {
  [collectionId: string]: {
    collection: CollectionEntry
    entries: RecordEntry[]
  }
}
