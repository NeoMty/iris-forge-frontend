/**
 * Collections Data
 * 
 * Curated sets of related records
 */

import { CollectionEntry } from '@/lib/types'

export const collections: CollectionEntry[] = [
  {
    id: 'the-seven',
    slug: 'the-seven',
    title: 'The Seven',
    description: 'Heroes of the Prophecy of Seven who sailed aboard the Argo II to prevent Gaea\'s awakening',
    entryCount: 7,
    spoilerLevel: 'high',
    badge: { label: '✓ Verified', variant: 'verified' },
    leoNote: 'These guys saved the world. No big deal.',
    recordIds: ['percy-jackson', 'annabeth-chase', 'leo-valdez', 'piper-mclean', 'jason-grace', 'hazel-levesque', 'frank-zhang'],
    tags: ['the-seven', 'prophecy-seven', 'argo-ii-quest', 'giant-war'],
    createdAt: '2010-08-01T00:00:00Z',
    updatedAt: '2010-08-01T00:00:00Z'
  },
  {
    id: 'tartarus-survivors',
    slug: 'tartarus-survivors',
    title: 'Tartarus Survivors',
    description: 'Demigods and mythics who have survived the primordial pit',
    entryCount: 4,
    spoilerLevel: 'high',
    badge: { label: '✓ Verified', variant: 'verified' },
    recordIds: ['percy-jackson', 'annabeth-chase', 'bob', 'small-bob'],
    tags: ['tartarus', 'prophecy-seven', 'sacrifice'],
    createdAt: '2010-07-15T00:00:00Z',
    updatedAt: '2010-07-15T00:00:00Z'
  },
  {
    id: 'friendly-mythics',
    slug: 'friendly-mythics',
    title: 'Friendly Mythics',
    description: 'Non-hostile mythological entities verified as safe for demigod interaction',
    entryCount: 8,
    spoilerLevel: 'low',
    badge: { label: '✓ Friendly', variant: 'verified' },
    leoNote: 'Not all mythics want to kill us. Some are actually pretty cool.',
    recordIds: ['asterion', 'bob', 'small-bob', 'grover-underwood', 'tyson', 'ella', 'mrs-oleary', 'festus'],
    tags: ['friendly-mythic'],
    createdAt: '2009-01-01T00:00:00Z',
    updatedAt: '2010-08-01T00:00:00Z'
  },
  {
    id: 'camp-halfblood-records',
    slug: 'camp-halfblood-records',
    title: 'Camp Half-Blood Records',
    description: 'Official records from Camp Half-Blood, Long Island',
    entryCount: 45,
    spoilerLevel: 'medium',
    badge: { label: 'Camp Half-Blood', variant: 'camp-halfblood' },
    recordIds: ['percy-jackson', 'annabeth-chase', 'grover-underwood', 'chiron'],
    tags: ['camp-halfblood', 'demigod'],
    createdAt: '2005-06-01T00:00:00Z',
    updatedAt: '2010-08-01T00:00:00Z'
  },
  {
    id: 'camp-jupiter-records',
    slug: 'camp-jupiter-records',
    title: 'Camp Jupiter Records',
    description: 'Official records from the Twelfth Legion Fulminata and New Rome',
    entryCount: 38,
    spoilerLevel: 'medium',
    badge: { label: 'Camp Jupiter', variant: 'camp-jupiter' },
    recordIds: ['jason-grace', 'reyna-ramirez-arellano', 'hazel-levesque', 'frank-zhang'],
    tags: ['camp-jupiter', 'new-rome', 'twelfth-legion', 'demigod'],
    createdAt: '2010-06-01T00:00:00Z',
    updatedAt: '2010-08-01T00:00:00Z'
  },
  {
    id: 'argo-ii-logs',
    slug: 'argo-ii-logs',
    title: 'The Argo II Logs',
    description: 'Ship logs and system diagnostics from the Argo II quest',
    entryCount: 23,
    spoilerLevel: 'high',
    badge: { label: '✓ Verified', variant: 'verified' },
    leoNote: 'I built this ship. Every bolt, every wire. She was beautiful.',
    recordIds: ['leo-valdez', 'festus'],
    tags: ['argo-ii-quest', 'engineering', 'hephaestus-cabin', 'prophecy-seven'],
    createdAt: '2010-07-01T00:00:00Z',
    updatedAt: '2010-08-01T00:00:00Z'
  },
  {
    id: 'labyrinth-files',
    slug: 'labyrinth-files',
    title: 'The Labyrinth Files',
    description: 'Records related to Daedalus\'s Labyrinth and its inhabitants',
    entryCount: 12,
    spoilerLevel: 'medium',
    recordIds: ['asterion', 'daedalus'],
    tags: ['labyrinth', 'ancient-greece', 'architecture'],
    createdAt: '2008-06-01T00:00:00Z',
    updatedAt: '2008-08-01T00:00:00Z'
  },
  {
    id: 'prophecies-of-disaster',
    slug: 'prophecies-of-disaster',
    title: 'Prophecies of Disaster',
    description: 'Oracular predictions of world-ending events',
    entryCount: 5,
    spoilerLevel: 'high',
    badge: { label: '✓ Verified', variant: 'verified' },
    recordIds: [],
    tags: ['prophecy', 'quest'],
    createdAt: '2005-01-01T00:00:00Z',
    updatedAt: '2010-08-01T00:00:00Z'
  },
  {
    id: 'children-of-the-big-three',
    slug: 'children-of-the-big-three',
    title: 'Children of the Big Three',
    description: 'Demigods born to Zeus/Jupiter, Poseidon/Neptune, or Hades/Pluto. Extremely rare and powerful.',
    entryCount: 5,
    spoilerLevel: 'medium',
    badge: { label: '✓ Verified', variant: 'verified' },
    recordIds: ['percy-jackson', 'annabeth-chase', 'nico-di-angelo', 'hazel-levesque', 'jason-grace'],
    tags: ['demigod', 'the-seven'],
    leoNote: 'The Big Three made a pact not to have more kids after World War II. Clearly that didn\'t work out.',
    createdAt: '2005-06-01T00:00:00Z',
    updatedAt: '2010-08-01T00:00:00Z'
  },
  {
    id: 'hephaestus-engineering',
    slug: 'hephaestus-engineering',
    title: 'Hephaestus Cabin Engineering Notes',
    description: 'Technical documentation and project logs from Cabin Nine. Includes schematics, test results, and safety warnings.',
    entryCount: 3,
    spoilerLevel: 'low',
    badge: { label: 'Camp Half-Blood', variant: 'camp-halfblood' },
    recordIds: ['festus', 'argo-ii', 'leo-valdez'],
    tags: ['engineering', 'hephaestus-cabin', 'fire'],
    leoNote: 'My personal archive. Most projects have at least a 60% success rate. The other 40% usually just explode.',
    createdAt: '2010-01-01T00:00:00Z',
    updatedAt: '2010-08-01T00:00:00Z'
  },
  {
    id: 'underworld-records',
    slug: 'underworld-records',
    title: 'Underworld Records',
    description: 'Documented encounters with underworld entities, locations, and phenomena. Handle with caution.',
    entryCount: 5,
    spoilerLevel: 'high',
    badge: { label: '⚠ Restricted', variant: 'warning' },
    recordIds: ['nico-di-angelo', 'hazel-levesque', 'bob', 'doors-of-death'],
    tags: ['underworld', 'tartarus', 'sacrifice'],
    leoNote: 'Not my favorite topic. The Underworld is dark, scary, and full of things that want to kill you. But sometimes you gotta go there anyway.',
    createdAt: '2007-12-21T00:00:00Z',
    updatedAt: '2010-08-01T00:00:00Z'
  },
  {
    id: 'argo-ii-logs',
    slug: 'argo-ii-logs',
    title: 'The Argo II Logs',
    description: 'Construction notes, voyage logs, and battle reports from the flying warship Argo II.',
    entryCount: 2,
    spoilerLevel: 'medium',
    badge: { label: '✓ Verified', variant: 'verified' },
    recordIds: ['argo-ii', 'festus'],
    tags: ['engineering', 'argo-ii-quest', 'the-seven'],
    leoNote: 'Six months of work, thousands of hours, and one beautiful ship. She flew like a dream and fought like a champion.',
    createdAt: '2010-07-01T00:00:00Z',
    updatedAt: '2010-08-01T00:00:00Z'
  },
  {
    id: 'camp-halfblood-records',
    slug: 'camp-halfblood-records',
    title: 'Camp Half-Blood Records',
    description: 'Official records of Greek demigods, quests, and camp activities.',
    entryCount: 7,
    spoilerLevel: 'low',
    badge: { label: 'Camp Half-Blood', variant: 'camp-halfblood' },
    recordIds: ['percy-jackson', 'annabeth-chase', 'nico-di-angelo', 'will-solace', 'piper-mclean', 'camp-halfblood'],
    tags: ['camp-halfblood', 'demigod'],
    createdAt: '2005-06-01T00:00:00Z',
    updatedAt: '2010-08-01T00:00:00Z'
  },
  {
    id: 'camp-jupiter-records',
    slug: 'camp-jupiter-records',
    title: 'Camp Jupiter Records',
    description: 'Official records of Roman demigods, legion activities, and New Rome archives.',
    entryCount: 5,
    spoilerLevel: 'low',
    badge: { label: 'Camp Jupiter', variant: 'camp-jupiter' },
    recordIds: ['hazel-levesque', 'jason-grace', 'frank-zhang', 'reyna-ramirez-arellano', 'camp-jupiter'],
    tags: ['camp-jupiter', 'twelfth-legion', 'demigod'],
    createdAt: '2010-06-15T00:00:00Z',
    updatedAt: '2010-08-01T00:00:00Z'
  },
  {
    id: 'hunters-artemis',
    slug: 'hunters-artemis',
    title: 'Hunters of Artemis Records',
    description: 'Records of the immortal hunters who serve Artemis. Includes membership roster and notable hunts.',
    entryCount: 1,
    spoilerLevel: 'low',
    badge: { label: '✓ Verified', variant: 'verified' },
    recordIds: ['reyna-ramirez-arellano'],
    tags: ['hunters-artemis'],
    createdAt: '2010-08-01T00:00:00Z',
    updatedAt: '2010-08-01T00:00:00Z'
  }
]

// Helper functions
export function getCollectionById(id: string): CollectionEntry | undefined {
  return collections.find(c => c.id === id)
}

export function getCollectionBySlug(slug: string): CollectionEntry | undefined {
  return collections.find(c => c.slug === slug)
}

export function getCollectionsByTag(tag: string): CollectionEntry[] {
  return collections.filter(c => c.tags.includes(tag))
}

export function getFeaturedCollections(count: number = 3): CollectionEntry[] {
  return collections.slice(0, count)
}
