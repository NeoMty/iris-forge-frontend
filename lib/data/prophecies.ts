/**
 * Prophecies Data
 * 
 * Oracular predictions and divine warnings
 */

import { ProphecyEntry } from '@/lib/types'

export const prophecies: ProphecyEntry[] = [
  {
    id: 'great-prophecy',
    slug: 'great-prophecy',
    title: 'The Great Prophecy',
    text: `A half-blood of the eldest gods
Shall reach sixteen against all odds
And see the world in endless sleep
The hero's soul, cursed blade shall reap
A single choice shall end his days
Olympus to preserve or raze`,
    source: 'Oracle of Delphi',
    archiveReliability: 'verified',
    relatedEntries: [
      { id: 'percy-jackson', type: 'record', label: 'Percy Jackson', href: '/records/percy-jackson' },
      { id: 'luke-castellan', type: 'record', label: 'Luke Castellan', href: '/records/luke-castellan' }
    ],
    tags: ['prophecy', 'titan-war', 'summer-2009'],
    status: 'fulfilled',
    dateRecorded: '1993-08-18',
    dateFullfilled: '2009-08-18',
    createdAt: '1993-08-18T00:00:00Z',
    updatedAt: '2009-08-18T00:00:00Z'
  },
  {
    id: 'prophecy-seven',
    slug: 'prophecy-seven',
    title: 'The Prophecy of Seven',
    text: `Seven half-bloods shall answer the call
To storm or fire the world must fall
An oath to keep with a final breath
And foes bear arms to the Doors of Death`,
    source: 'Oracle of Delphi',
    archiveReliability: 'verified',
    relatedEntries: [
      { id: 'the-seven', type: 'collection', label: 'The Seven', href: '/collections/the-seven' },
      { id: 'leo-valdez', type: 'record', label: 'Leo Valdez', href: '/records/leo-valdez' }
    ],
    tags: ['prophecy', 'prophecy-seven', 'giant-war', 'summer-2010'],
    status: 'fulfilled',
    dateRecorded: '2010-06-01',
    dateFullfilled: '2010-08-01',
    createdAt: '2010-06-01T00:00:00Z',
    updatedAt: '2010-08-01T00:00:00Z'
  }
]

// Helper functions
export function getProphecyById(id: string): ProphecyEntry | undefined {
  return prophecies.find(p => p.id === id)
}

export function getProphecyBySlug(slug: string): ProphecyEntry | undefined {
  return prophecies.find(p => p.slug === slug)
}

export function getPropheciesByStatus(status: ProphecyEntry['status']): ProphecyEntry[] {
  return prophecies.filter(p => p.status === status)
}

export function getPropheciesByTag(tag: string): ProphecyEntry[] {
  return prophecies.filter(p => p.tags.includes(tag))
}
