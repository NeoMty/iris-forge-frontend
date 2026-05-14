/**
 * Mythics Data
 * 
 * Mythological entities classified by behavior and threat assessment
 */

import { MythicEntry } from '@/lib/types'
import { getRecordById } from './records'

export const mythics: MythicEntry[] = [
  {
    id: 'asterion-mythic',
    slug: 'asterion',
    name: 'Asterion',
    aliases: ['The Minotaur'],
    classification: 'friendly-mythic',
    alignment: 'Peaceful, Guardian of the Labyrinth',
    location: 'Labyrinth (Various Entrances)',
    threatPotential: 'minimal',
    content: getRecordById('asterion')?.content || '',
    metadata: getRecordById('asterion')?.metadata || [],
    relatedEntries: getRecordById('asterion')?.relatedEntries,
    leoNote: getRecordById('asterion')?.leoNote,
    tags: ['friendly-mythic', 'labyrinth', 'ancient-greece'],
    archiveReliability: 'verified',
    createdAt: '2008-06-15T00:00:00Z',
    updatedAt: '2008-08-20T00:00:00Z'
  },
  {
    id: 'bob-mythic',
    slug: 'bob',
    name: 'Bob (Iapetus)',
    aliases: ['Iapetus', 'Bob the Titan'],
    classification: 'friendly-mythic',
    alignment: 'Reformed Titan, Ally',
    location: 'Last seen: Tartarus',
    threatPotential: 'minimal',
    content: getRecordById('bob')?.content || '',
    metadata: getRecordById('bob')?.metadata || [],
    relatedEntries: getRecordById('bob')?.relatedEntries,
    leoNote: getRecordById('bob')?.leoNote,
    tags: ['friendly-mythic', 'titan', 'tartarus', 'sacrifice'],
    archiveReliability: 'verified',
    createdAt: '2009-08-15T00:00:00Z',
    updatedAt: '2010-07-15T00:00:00Z'
  },
  {
    id: 'empusa-unknown',
    slug: 'empusa-unknown',
    name: 'Unknown Empusa',
    classification: 'unknown-signature',
    location: 'Manhattan, NY',
    threatPotential: 'moderate',
    content: `# Overview

An unidentified Empusa signature detected in Manhattan. Empousai are vampiric demons that serve Hecate. They can shapeshift to appear as beautiful women.

## Behavioral Pattern

This particular signature has been detected multiple times but has not engaged with demigods. Unclear if aware of demigod presence or simply avoiding contact.

## Threat Assessment

Moderate threat potential. Empousai are dangerous but typically avoid direct confrontation unless commanded by a deity or working in groups.`,
    metadata: [
      { label: 'Classification', value: 'Unknown Signature' },
      { label: 'Species', value: 'Empusa' },
      { label: 'Location', value: 'Manhattan, NY' },
      { label: 'Threat Potential', value: 'Moderate' },
      { label: 'Status', value: 'Unidentified' }
    ],
    tags: ['hostile-mythic', 'modern-era'],
    archiveReliability: 'uncertain',
    createdAt: '2010-05-10T00:00:00Z',
    updatedAt: '2010-05-10T00:00:00Z'
  },
  {
    id: 'typhon',
    slug: 'typhon',
    name: 'Typhon',
    aliases: ['Father of All Monsters'],
    classification: 'hostile-mythic',
    alignment: 'Primordial Enemy of Olympus',
    location: 'Last seen: New York (defeated)',
    threatPotential: 'extreme',
    content: `# Overview

Typhon is the most powerful monster in Greek mythology, known as the "Father of All Monsters." He was awakened during the Second Titan War and marched on New York, forcing the gods to abandon Olympus to fight him.

## Defeat

Typhon was ultimately defeated by Poseidon, who dropped the island of Manhattan on him, trapping him at the bottom of the Hudson River.

## Abilities

- Immense size (taller than mountains)
- Storm generation
- Extreme durability
- Command over monsters
- Reality-warping presence`,
    metadata: [
      { label: 'Classification', value: 'Hostile Mythic (Primordial)' },
      { label: 'Threat Potential', value: 'Extreme' },
      { label: 'Status', value: 'Defeated, Imprisoned' },
      { label: 'Location', value: 'Hudson River, New York' },
      { label: 'Last Active', value: 'Summer 2009' }
    ],
    leoNote: 'The big guy. Like, literally. Poseidon had to drop an entire island on him. That\'s the kind of problem you don\'t want to deal with twice.',
    tags: ['hostile-mythic', 'primordial', 'titan-war', 'battle-manhattan'],
    archiveReliability: 'verified',
    createdAt: '2009-08-18T00:00:00Z',
    updatedAt: '2009-08-18T00:00:00Z'
  },
  {
    id: 'small-bob',
    slug: 'small-bob',
    name: 'Small Bob',
    classification: 'friendly-mythic',
    alignment: 'friendly',
    archiveReliability: 'verified',
    tags: ['friendly-mythic', 'tartarus', 'underworld'],
    location: 'Tartarus (last known)',
    threatPotential: 'minimal',
    content: `# Overview

Small Bob is a skeletal saber-toothed tiger kitten who befriended Bob (Iapetus) in Tartarus. Despite his undead nature, Small Bob displays loyalty and affection.

## Behavioral Notes

- Fiercely loyal to Bob
- Playful despite being skeletal
- Protective of allies
- Communicates through purring and hissing

## Significance

Small Bob represents hope and companionship even in the darkest places. His friendship with Bob the Titan demonstrates that bonds can form anywhere.`,
    metadata: [
      { label: 'Classification', value: 'Friendly Mythic (Undead Feline)' },
      { label: 'Species', value: 'Skeletal Saber-Toothed Tiger (kitten)' },
      { label: 'Location', value: 'Tartarus' },
      { label: 'Threat Potential', value: 'Minimal' },
      { label: 'Affiliation', value: 'Bob (Iapetus)' }
    ],
    relatedEntries: [
      { id: 'bob', type: 'record', label: 'Bob', href: '/records/bob' }
    ],
    leoNote: 'A skeletal kitten in Tartarus. Somehow that\'s both adorable and terrifying.',
    createdAt: '2010-07-15T00:00:00Z',
    updatedAt: '2010-07-15T00:00:00Z'
  },
  {
    id: 'cocoa-puffs',
    slug: 'cocoa-puffs',
    name: 'Cocoa Puffs',
    classification: 'friendly-mythic',
    alignment: 'friendly',
    archiveReliability: 'verified',
    tags: ['friendly-mythic', 'camp-jupiter'],
    location: 'Camp Jupiter',
    threatPotential: 'minimal',
    content: `# Overview

Cocoa Puffs is a harpy who works in the mess hall at Camp Jupiter. Unlike most harpies, she is friendly and helpful to demigods.

## Behavioral Notes

- Excellent cook
- Friendly disposition
- Protective of Camp Jupiter
- Takes pride in her work

## Role

Serves as head cook in the Camp Jupiter mess hall, preparing meals for the legion.`,
    metadata: [
      { label: 'Classification', value: 'Friendly Mythic (Harpy)' },
      { label: 'Species', value: 'Harpy' },
      { label: 'Location', value: 'Camp Jupiter' },
      { label: 'Threat Potential', value: 'Minimal' },
      { label: 'Role', value: 'Mess Hall Cook' }
    ],
    relatedEntries: [
      { id: 'camp-jupiter', type: 'record', label: 'Camp Jupiter', href: '/records/camp-jupiter' }
    ],
    createdAt: '2010-06-15T00:00:00Z',
    updatedAt: '2010-08-01T00:00:00Z'
  },
  {
    id: 'empousai',
    slug: 'empousai',
    name: 'Empousai',
    classification: 'hostile-mythic',
    alignment: 'hostile',
    archiveReliability: 'verified',
    tags: ['hostile-mythic', 'underworld'],
    location: 'Various (often near demigods)',
    threatPotential: 'significant',
    content: `# Overview

Empousai are female demons who serve Hecate. They are vampiric creatures that feed on blood and can shapeshift to appear as beautiful women.

## Characteristics

- One bronze leg, one donkey leg (true form)
- Can shapeshift to appear human
- Vampiric (feed on blood)
- Ability to charm-speak
- Flaming hair (when agitated)

## Threat Assessment

Empousai are dangerous to demigods, particularly when hunting in groups. They often disguise themselves as cheerleaders or other attractive figures to lure victims.

## Known Encounters

- Multiple encounters during quests
- Infiltrated Wilderness School
- Present during various battles`,
    metadata: [
      { label: 'Classification', value: 'Hostile Mythic (Demon)' },
      { label: 'Species', value: 'Empousa (plural: Empousai)' },
      { label: 'Allegiance', value: 'Hecate, various dark forces' },
      { label: 'Threat Potential', value: 'Significant' },
      { label: 'Weaknesses', value: 'Celestial bronze, Imperial gold' }
    ],
    relatedEntries: [],
    leoNote: 'Demon vampire cheerleaders. Because regular cheerleaders weren\'t scary enough.',
    createdAt: '2005-06-01T00:00:00Z',
    updatedAt: '2010-08-01T00:00:00Z'
  },
  {
    id: 'drakon',
    slug: 'drakon',
    name: 'Lydian Drakon',
    classification: 'hostile-mythic',
    alignment: 'hostile',
    archiveReliability: 'verified',
    tags: ['hostile-mythic', 'titan-war', 'giant'],
    location: 'Defeated (Battle of Manhattan)',
    threatPotential: 'extreme',
    content: `# Overview

The Lydian Drakon was a massive serpent-like creature used by Kronos's army during the Battle of Manhattan. It had not been seen in centuries before the Second Titan War.

## Characteristics

- 200 feet long
- Armored scales resistant to most weapons
- Poisonous breath
- Regenerative abilities
- Extreme strength and durability

## Battle of Manhattan

The drakon was unleashed on Manhattan during the final battle. It took the combined efforts of multiple demigods to defeat it, with Clarisse La Rue delivering the killing blow.

## Historical Note

The drakon had not been seen since the fall of Lydia in ancient times, making its appearance a sign of Kronos's growing power.`,
    metadata: [
      { label: 'Classification', value: 'Hostile Mythic (Drakon)' },
      { label: 'Species', value: 'Lydian Drakon' },
      { label: 'Size', value: '200 feet long' },
      { label: 'Threat Potential', value: 'Extreme' },
      { label: 'Status', value: 'Defeated (Battle of Manhattan, 2009)' }
    ],
    relatedEntries: [],
    createdAt: '2009-08-18T00:00:00Z',
    updatedAt: '2009-08-18T00:00:00Z'
  },
  {
    id: 'hellhound',
    slug: 'hellhound',
    name: 'Hellhound',
    classification: 'hostile-mythic',
    alignment: 'hostile',
    archiveReliability: 'verified',
    tags: ['hostile-mythic', 'underworld'],
    location: 'Underworld, various locations',
    threatPotential: 'significant',
    content: `# Overview

Hellhounds are massive, fire-breathing dogs from the Underworld. They serve as guards and hunters for Hades and other underworld entities.

## Characteristics

- Size varies (from large dog to bear-sized)
- Red glowing eyes
- Shadow travel ability
- Fire breath
- Enhanced strength and speed
- Can track demigods by scent

## Behavior

Most hellhounds are hostile to demigods, though exceptions exist (such as Mrs. O'Leary, who was tamed by Daedalus and later bonded with Percy Jackson).

## Threat Level

Hellhounds are dangerous opponents, particularly in packs. Their ability to shadow travel makes them difficult to escape.`,
    metadata: [
      { label: 'Classification', value: 'Hostile Mythic (Underworld Beast)' },
      { label: 'Species', value: 'Hellhound' },
      { label: 'Origin', value: 'Underworld' },
      { label: 'Threat Potential', value: 'Significant' },
      { label: 'Notable Exception', value: 'Mrs. O\'Leary (friendly)' }
    ],
    relatedEntries: [],
    leoNote: 'Giant fire-breathing dogs from hell. At least they\'re not cats.',
    createdAt: '2005-06-01T00:00:00Z',
    updatedAt: '2010-08-01T00:00:00Z'
  },
  {
    id: 'laistrygonian-giants',
    slug: 'laistrygonian-giants',
    name: 'Laistrygonian Giants',
    classification: 'hostile-mythic',
    alignment: 'hostile',
    archiveReliability: 'verified',
    tags: ['hostile-mythic', 'giant'],
    location: 'Various (often disguised in mortal world)',
    threatPotential: 'significant',
    content: `# Overview

Laistrygonian Giants are a race of cannibalistic giants known for their strength and appetite for demigod flesh. They often disguise themselves in the mortal world.

## Characteristics

- 8-10 feet tall
- Immense strength
- Can disguise themselves as humans (poorly)
- Often work in groups
- Limited intelligence but effective hunters

## Common Disguises

- Cafeteria workers
- Gym teachers
- Security guards
- Other positions of authority over children

## Threat Assessment

While not the most intelligent monsters, Laistrygonians are dangerous due to their strength and persistence. They often attack in groups and can cause significant destruction.

## Known Encounters

- Attacked Percy Jackson at school (disguised as dodgeball players)
- Multiple encounters during various quests
- Present during the Second Titan War`,
    metadata: [
      { label: 'Classification', value: 'Hostile Mythic (Giant)' },
      { label: 'Species', value: 'Laistrygonian Giant' },
      { label: 'Height', value: '8-10 feet' },
      { label: 'Threat Potential', value: 'Significant' },
      { label: 'Weaknesses', value: 'Limited intelligence, celestial bronze' }
    ],
    relatedEntries: [],
    leoNote: 'Cannibal giants disguised as gym teachers. Explains a lot about gym class, honestly.',
    createdAt: '2005-06-01T00:00:00Z',
    updatedAt: '2010-08-01T00:00:00Z'
  }
]

// Helper functions
export function getMythicById(id: string): MythicEntry | undefined {
  return mythics.find(m => m.id === id)
}

export function getMythicBySlug(slug: string): MythicEntry | undefined {
  return mythics.find(m => m.slug === slug)
}

export function getMythicsByClassification(classification: MythicEntry['classification']): MythicEntry[] {
  return mythics.filter(m => m.classification === classification)
}

export function getMythicsByTag(tag: string): MythicEntry[] {
  return mythics.filter(m => m.tags.includes(tag))
}
