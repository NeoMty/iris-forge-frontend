/**
 * Archive Tags
 * 
 * Centralized tagging system for content organization and relationships
 */

import { ArchiveTag } from '@/lib/types'

export const archiveTags: ArchiveTag[] = [
  // Locations
  { id: 'camp-halfblood', label: 'Camp Half-Blood', category: 'location', description: 'Demigod training camp on Long Island' },
  { id: 'camp-jupiter', label: 'Camp Jupiter', category: 'location', description: 'Roman demigod camp in California' },
  { id: 'tartarus', label: 'Tartarus', category: 'location', description: 'The primordial pit beneath the Underworld' },
  { id: 'labyrinth', label: 'The Labyrinth', category: 'location', description: 'Daedalus\'s ever-changing maze' },
  { id: 'underworld', label: 'Underworld', category: 'location', description: 'Realm of the dead' },
  { id: 'olympus', label: 'Mount Olympus', category: 'location', description: 'Home of the gods' },
  { id: 'new-rome', label: 'New Rome', category: 'location', description: 'Roman demigod city' },
  { id: 'bunker-9', label: 'Bunker 9', category: 'location', description: 'Hephaestus cabin workshop' },
  
  // Events
  { id: 'titan-war', label: 'Second Titan War', category: 'event', description: 'War against Kronos and the Titans' },
  { id: 'giant-war', label: 'Second Giant War', category: 'event', description: 'War against Gaea and the Giants' },
  { id: 'prophecy-seven', label: 'Prophecy of Seven', category: 'event', description: 'Quest to prevent Gaea\'s awakening' },
  { id: 'battle-manhattan', label: 'Battle of Manhattan', category: 'event', description: 'Final battle of the Second Titan War' },
  { id: 'argo-ii-quest', label: 'Argo II Quest', category: 'event', description: 'Journey to Greece to stop Gaea' },
  
  // Affiliations
  { id: 'the-seven', label: 'The Seven', category: 'affiliation', description: 'Heroes of the Prophecy of Seven' },
  { id: 'hephaestus-cabin', label: 'Hephaestus Cabin', category: 'affiliation', description: 'Children of Hephaestus' },
  { id: 'athena-cabin', label: 'Athena Cabin', category: 'affiliation', description: 'Children of Athena' },
  { id: 'poseidon-cabin', label: 'Poseidon Cabin', category: 'affiliation', description: 'Children of Poseidon' },
  { id: 'jupiter-cabin', label: 'Jupiter Cabin', category: 'affiliation', description: 'Children of Jupiter' },
  { id: 'hunters-artemis', label: 'Hunters of Artemis', category: 'affiliation', description: 'Artemis\'s immortal hunters' },
  { id: 'twelfth-legion', label: 'Twelfth Legion Fulminata', category: 'affiliation', description: 'Roman legion at Camp Jupiter' },
  
  // Classifications
  { id: 'demigod', label: 'Demigod', category: 'classification', description: 'Half-god, half-mortal' },
  { id: 'titan', label: 'Titan', category: 'classification', description: 'Ancient divine beings' },
  { id: 'giant', label: 'Giant', category: 'classification', description: 'Children of Gaea' },
  { id: 'primordial', label: 'Primordial', category: 'classification', description: 'Oldest divine entities' },
  { id: 'olympian', label: 'Olympian', category: 'classification', description: 'The twelve Olympian gods' },
  { id: 'friendly-mythic', label: 'Friendly Mythic', category: 'classification', description: 'Non-hostile mythological entity' },
  { id: 'hostile-mythic', label: 'Hostile Mythic', category: 'classification', description: 'Dangerous mythological entity' },
  
  // Timeline
  { id: 'ancient-greece', label: 'Ancient Greece', category: 'timeline', description: 'Classical Greek period' },
  { id: 'modern-era', label: 'Modern Era', category: 'timeline', description: 'Present day' },
  { id: 'summer-2005', label: 'Summer 2005', category: 'timeline', description: 'Lightning Thief quest' },
  { id: 'summer-2009', label: 'Summer 2009', category: 'timeline', description: 'Last Olympian' },
  { id: 'summer-2010', label: 'Summer 2010', category: 'timeline', description: 'Prophecy of Seven quest' },
  
  // Themes
  { id: 'prophecy', label: 'Prophecy', category: 'theme', description: 'Oracular predictions' },
  { id: 'quest', label: 'Quest', category: 'theme', description: 'Heroic journey' },
  { id: 'sacrifice', label: 'Sacrifice', category: 'theme', description: 'Heroic sacrifice' },
  { id: 'engineering', label: 'Engineering', category: 'theme', description: 'Mechanical invention and craftsmanship' },
  { id: 'fire', label: 'Fire', category: 'theme', description: 'Fire-related abilities or events' },
  { id: 'architecture', label: 'Architecture', category: 'theme', description: 'Building and design' },
  { id: 'strategy', label: 'Strategy', category: 'theme', description: 'Tactical planning' },
]

// Helper functions
export function getTagById(id: string): ArchiveTag | undefined {
  return archiveTags.find(tag => tag.id === id)
}

export function getTagsByCategory(category: ArchiveTag['category']): ArchiveTag[] {
  return archiveTags.filter(tag => tag.category === category)
}

export function getTagsByIds(ids: string[]): ArchiveTag[] {
  return ids.map(id => getTagById(id)).filter((tag): tag is ArchiveTag => tag !== undefined)
}
