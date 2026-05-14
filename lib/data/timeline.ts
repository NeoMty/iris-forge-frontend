/**
 * Timeline Data
 * 
 * Chronological record of major events
 */

import { TimelineEvent } from '@/lib/types'

export const timelineEvents: TimelineEvent[] = [
  {
    id: 'lightning-thief',
    slug: 'lightning-thief',
    date: 'Summer 2005',
    title: 'The Lightning Thief Quest',
    description: 'Percy Jackson embarks on his first quest to prevent a war between the gods by recovering Zeus\'s master bolt. Discovers his parentage and prevents a war between Poseidon and Zeus.',
    archiveReliability: 'verified',
    relatedEntries: [
      { id: 'percy-jackson', type: 'record', label: 'Percy Jackson', href: '/records/percy-jackson' },
      { id: 'annabeth-chase', type: 'record', label: 'Annabeth Chase', href: '/records/annabeth-chase' },
      { id: 'grover-underwood', type: 'record', label: 'Grover Underwood', href: '/records/grover-underwood' }
    ],
    tags: ['quest', 'summer-2005', 'camp-halfblood'],
    location: 'United States',
    participants: ['Percy Jackson', 'Annabeth Chase', 'Grover Underwood'],
    outcome: 'Success - War prevented, master bolt returned',
    createdAt: '2005-08-20T00:00:00Z',
    updatedAt: '2005-08-20T00:00:00Z'
  },
  {
    id: 'sea-of-monsters',
    slug: 'sea-of-monsters',
    date: 'Summer 2006',
    title: 'The Sea of Monsters Quest',
    description: 'Percy and Annabeth journey to the Sea of Monsters to retrieve the Golden Fleece and save Thalia\'s tree. Thalia Grace is resurrected from her tree form.',
    archiveReliability: 'verified',
    relatedEntries: [
      { id: 'percy-jackson', type: 'record', label: 'Percy Jackson', href: '/records/percy-jackson' },
      { id: 'annabeth-chase', type: 'record', label: 'Annabeth Chase', href: '/records/annabeth-chase' },
      { id: 'thalia-grace', type: 'record', label: 'Thalia Grace', href: '/records/thalia-grace' },
      { id: 'tyson', type: 'record', label: 'Tyson', href: '/records/tyson' }
    ],
    tags: ['quest', 'camp-halfblood'],
    location: 'Sea of Monsters',
    participants: ['Percy Jackson', 'Annabeth Chase', 'Tyson', 'Clarisse La Rue'],
    outcome: 'Success - Golden Fleece retrieved, Thalia resurrected',
    createdAt: '2006-08-20T00:00:00Z',
    updatedAt: '2006-08-20T00:00:00Z'
  },
  {
    id: 'titans-curse',
    slug: 'titans-curse',
    date: 'Winter 2007',
    title: 'The Titan\'s Curse Quest',
    description: 'Artemis is captured. Percy, Thalia, Grover, and Zoë Nightshade quest to rescue her. Bianca di Angelo joins the Hunters and sacrifices herself. Atlas is defeated and returns to holding up the sky.',
    archiveReliability: 'verified',
    relatedEntries: [
      { id: 'percy-jackson', type: 'record', label: 'Percy Jackson', href: '/records/percy-jackson' },
      { id: 'thalia-grace', type: 'record', label: 'Thalia Grace', href: '/records/thalia-grace' },
      { id: 'zoe-nightshade', type: 'record', label: 'Zoë Nightshade', href: '/records/zoe-nightshade' }
    ],
    tags: ['quest', 'sacrifice', 'hunters-artemis', 'titan-war'],
    location: 'Mount Tamalpais',
    participants: ['Percy Jackson', 'Thalia Grace', 'Zoë Nightshade', 'Grover Underwood', 'Bianca di Angelo'],
    outcome: 'Success - Artemis rescued, Atlas defeated, Bianca sacrificed',
    createdAt: '2007-12-21T00:00:00Z',
    updatedAt: '2007-12-21T00:00:00Z'
  },
  {
    id: 'battle-labyrinth',
    slug: 'battle-labyrinth',
    date: 'Summer 2008',
    title: 'The Battle of the Labyrinth',
    description: 'Percy and Annabeth navigate Daedalus\'s Labyrinth to prevent Luke\'s army from using it to invade Camp Half-Blood. Daedalus sacrifices himself to destroy the Labyrinth. Pan dies, passing his spirit to the wild.',
    archiveReliability: 'verified',
    relatedEntries: [
      { id: 'percy-jackson', type: 'record', label: 'Percy Jackson', href: '/records/percy-jackson' },
      { id: 'annabeth-chase', type: 'record', label: 'Annabeth Chase', href: '/records/annabeth-chase' },
      { id: 'grover-underwood', type: 'record', label: 'Grover Underwood', href: '/records/grover-underwood' },
      { id: 'asterion', type: 'record', label: 'Asterion', href: '/records/asterion' }
    ],
    tags: ['quest', 'labyrinth', 'titan-war', 'sacrifice', 'summer-2008'],
    location: 'The Labyrinth',
    participants: ['Percy Jackson', 'Annabeth Chase', 'Grover Underwood', 'Tyson', 'Nico di Angelo'],
    outcome: 'Success - Labyrinth destroyed, invasion prevented',
    createdAt: '2008-08-20T00:00:00Z',
    updatedAt: '2008-08-20T00:00:00Z'
  },
  {
    id: 'last-olympian',
    slug: 'last-olympian',
    date: 'Summer 2009',
    title: 'The Last Olympian - Battle of Manhattan',
    description: 'The Second Titan War culminates in the Battle of Manhattan. Percy leads the defense of Olympus. Luke Castellan sacrifices himself to defeat Kronos. The gods swear on the River Styx to claim their children.',
    archiveReliability: 'verified',
    relatedEntries: [
      { id: 'percy-jackson', type: 'record', label: 'Percy Jackson', href: '/records/percy-jackson' },
      { id: 'annabeth-chase', type: 'record', label: 'Annabeth Chase', href: '/records/annabeth-chase' },
      { id: 'luke-castellan', type: 'record', label: 'Luke Castellan', href: '/records/luke-castellan' }
    ],
    tags: ['titan-war', 'battle-manhattan', 'summer-2009', 'sacrifice'],
    location: 'New York City',
    participants: ['Percy Jackson', 'Annabeth Chase', 'Grover Underwood', 'Thalia Grace', 'Nico di Angelo', 'Luke Castellan'],
    outcome: 'Victory - Kronos defeated, Titan War ended',
    createdAt: '2009-08-18T00:00:00Z',
    updatedAt: '2009-08-18T00:00:00Z'
  },
  {
    id: 'prophecy-seven-quest',
    slug: 'prophecy-seven-quest',
    date: 'Summer 2010',
    title: 'The Prophecy of Seven Quest',
    description: 'Seven demigods (Percy, Annabeth, Jason, Piper, Leo, Hazel, Frank) sail aboard the Argo II to prevent Gaea\'s awakening. Journey includes closing the Doors of Death, retrieving the Athena Parthenos, and the final battle with the giants and Gaea.',
    archiveReliability: 'verified',
    relatedEntries: [
      { id: 'the-seven', type: 'collection', label: 'The Seven', href: '/collections/the-seven' },
      { id: 'leo-valdez', type: 'record', label: 'Leo Valdez', href: '/records/leo-valdez' },
      { id: 'argo-ii-logs', type: 'collection', label: 'Argo II Logs', href: '/collections/argo-ii-logs' }
    ],
    tags: ['prophecy-seven', 'argo-ii-quest', 'giant-war', 'summer-2010', 'sacrifice'],
    location: 'Mediterranean, Greece, United States',
    participants: ['Percy Jackson', 'Annabeth Chase', 'Leo Valdez', 'Piper McLean', 'Jason Grace', 'Hazel Levesque', 'Frank Zhang'],
    outcome: 'Victory - Gaea defeated, Giants destroyed, Leo sacrificed and returned',
    createdAt: '2010-08-01T00:00:00Z',
    updatedAt: '2010-08-01T00:00:00Z'
  }
]

// Helper functions
export function getTimelineEventById(id: string): TimelineEvent | undefined {
  return timelineEvents.find(e => e.id === id)
}

export function getTimelineEventBySlug(slug: string): TimelineEvent | undefined {
  return timelineEvents.find(e => e.slug === slug)
}

export function getTimelineEventsByTag(tag: string): TimelineEvent[] {
  return timelineEvents.filter(e => e.tags.includes(tag))
}

export function getTimelineEventsSorted(): TimelineEvent[] {
  return [...timelineEvents].sort((a, b) => {
    const dateA = new Date(a.createdAt || 0).getTime()
    const dateB = new Date(b.createdAt || 0).getTime()
    return dateA - dateB
  })
}
