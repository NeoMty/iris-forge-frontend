/**
 * Entry Authoring Templates
 * 
 * Reusable templates for creating new archive entries
 * Uses in-universe language only
 */

import { RecordEntry, MythicEntry, ProphecyEntry, TimelineEvent, CollectionEntry } from '@/lib/types'

export interface EntryTemplate {
  type: string
  name: string
  description: string
  requiredFields: string[]
  optionalFields: string[]
  recommendedSections: string[]
  defaultReliability: 'verified' | 'probable' | 'uncertain' | 'conflicting'
  suggestedTags: string[]
  suggestedRelatedTypes: string[]
  template: Partial<RecordEntry | MythicEntry | ProphecyEntry | TimelineEvent | CollectionEntry>
}

export const entryTemplates: Record<string, EntryTemplate> = {
  demigod: {
    type: 'record',
    name: 'Demigod Record',
    description: 'Half-god, half-mortal individual',
    requiredFields: ['title', 'slug', 'excerpt', 'type', 'archiveReliability'],
    optionalFields: ['aliases', 'content', 'classification', 'metadata', 'relatedEntries', 'leoNote'],
    recommendedSections: ['Overview', 'Parentage', 'Abilities', 'Major Quests', 'Personality', 'Known Affiliations'],
    defaultReliability: 'verified',
    suggestedTags: ['demigod', 'camp-halfblood', 'camp-jupiter'],
    suggestedRelatedTypes: ['cabin/cohort', 'quests', 'other demigods', 'divine parent'],
    template: {
      type: 'Demigod',
      archiveReliability: 'verified',
      tags: ['demigod'],
      metadata: [
        { label: 'Classification', value: 'Demigod' },
        { label: 'Parentage', value: '[Divine Parent] (parent), [Mortal Parent] (parent)' },
        { label: 'Affiliation', value: '[Camp Half-Blood / Camp Jupiter]' },
        { label: 'Status', value: 'Active' }
      ],
      content: `# Overview

[Brief description of the demigod]

## Parentage

- **Divine Parent:** [God/Goddess name]
- **Mortal Parent:** [Name]

## Abilities

- [Primary ability]
- [Secondary ability]
- [Weapon proficiency]

## Major Quests

- [Quest 1]
- [Quest 2]

## Personality

[Character traits, strengths, weaknesses]`
    }
  },

  mythic: {
    type: 'mythic',
    name: 'Mythic Entity Record',
    description: 'Mythological creature or being',
    requiredFields: ['name', 'slug', 'classification', 'archiveReliability'],
    optionalFields: ['aliases', 'alignment', 'location', 'threatPotential', 'content', 'metadata', 'relatedEntries', 'leoNote'],
    recommendedSections: ['Overview', 'Behavioral Notes', 'Abilities', 'Known Locations', 'Threat Assessment'],
    defaultReliability: 'verified',
    suggestedTags: ['friendly-mythic', 'hostile-mythic', 'unknown-signature'],
    suggestedRelatedTypes: ['encounters', 'locations', 'related mythics'],
    template: {
      classification: 'unknown-signature',
      archiveReliability: 'verified',
      tags: [],
      metadata: [
        { label: 'Classification', value: '[Friendly / Unknown / Hostile] Mythic' },
        { label: 'Species', value: '[Species name]' },
        { label: 'Location', value: '[Last known location]' },
        { label: 'Threat Potential', value: '[Minimal / Moderate / Significant / Extreme]' }
      ],
      content: `# Overview

[Description of the mythic entity]

## Behavioral Notes

[Observed behavior patterns]

## Abilities

- [Ability 1]
- [Ability 2]

## Known Locations

[Where this entity has been encountered]

## Threat Assessment

[Assessment of danger level to demigods]`
    }
  },

  god: {
    type: 'record',
    name: 'Divine Being Record',
    description: 'Olympian, Titan, or other divine entity',
    requiredFields: ['title', 'slug', 'excerpt', 'type', 'archiveReliability'],
    optionalFields: ['aliases', 'content', 'classification', 'metadata', 'relatedEntries'],
    recommendedSections: ['Overview', 'Domain', 'Symbols', 'Known Children', 'Major Events', 'Personality'],
    defaultReliability: 'verified',
    suggestedTags: ['olympian', 'titan', 'primordial', 'divine-presence'],
    suggestedRelatedTypes: ['children', 'symbols', 'domains', 'related gods'],
    template: {
      type: 'Divine Being',
      archiveReliability: 'verified',
      tags: ['divine-presence'],
      classification: { label: 'Divine Presence', variant: 'divine-presence' },
      metadata: [
        { label: 'Classification', value: 'Divine Being' },
        { label: 'Pantheon', value: '[Greek / Roman / Other]' },
        { label: 'Domain', value: '[Primary domain]' },
        { label: 'Status', value: 'Active' }
      ],
      content: `# Overview

[Description of the divine being]

## Domain

[Areas of influence and power]

## Symbols

- [Symbol 1]
- [Symbol 2]

## Known Children

[List of known demigod children]

## Personality

[Traits, tendencies, relationships with mortals]`
    }
  },

  location: {
    type: 'record',
    name: 'Location Record',
    description: 'Significant place in the mythological world',
    requiredFields: ['title', 'slug', 'excerpt', 'type', 'archiveReliability'],
    optionalFields: ['aliases', 'content', 'metadata', 'relatedEntries', 'leoNote'],
    recommendedSections: ['Overview', 'Geography', 'Access Points', 'Known Inhabitants', 'Hazards', 'Historical Significance'],
    defaultReliability: 'verified',
    suggestedTags: ['location', 'camp-halfblood', 'camp-jupiter', 'underworld', 'labyrinth'],
    suggestedRelatedTypes: ['inhabitants', 'nearby locations', 'events'],
    template: {
      type: 'Location',
      archiveReliability: 'verified',
      tags: [],
      metadata: [
        { label: 'Classification', value: 'Location' },
        { label: 'Type', value: '[Camp / Mythic Realm / Mortal Location]' },
        { label: 'Access', value: '[Public / Restricted / Hidden]' },
        { label: 'Status', value: 'Active' }
      ],
      content: `# Overview

[Description of the location]

## Geography

[Physical description and layout]

## Access Points

[How to reach this location]

## Known Inhabitants

[Who lives here or frequents this place]

## Hazards

[Dangers and threats present]`
    }
  },

  artifact: {
    type: 'record',
    name: 'Artifact Record',
    description: 'Magical item, weapon, or object of power',
    requiredFields: ['title', 'slug', 'excerpt', 'type', 'archiveReliability'],
    optionalFields: ['aliases', 'content', 'metadata', 'relatedEntries', 'leoNote'],
    recommendedSections: ['Overview', 'Abilities', 'History', 'Current Location', 'Known Users'],
    defaultReliability: 'verified',
    suggestedTags: ['artifact', 'weapon', 'engineering'],
    suggestedRelatedTypes: ['creator', 'users', 'related artifacts'],
    template: {
      type: 'Artifact',
      archiveReliability: 'verified',
      tags: ['artifact'],
      metadata: [
        { label: 'Classification', value: 'Artifact' },
        { label: 'Type', value: '[Weapon / Tool / Vehicle / Other]' },
        { label: 'Creator', value: '[Creator name]' },
        { label: 'Current Location', value: '[Location]' }
      ],
      content: `# Overview

[Description of the artifact]

## Abilities

- [Ability 1]
- [Ability 2]

## History

[Origin and significant events]

## Current Location

[Where the artifact is now]

## Known Users

[Who has wielded or used this artifact]`
    }
  },

  prophecy: {
    type: 'prophecy',
    name: 'Prophecy Record',
    description: 'Oracular prediction or divine warning',
    requiredFields: ['title', 'slug', 'text', 'source', 'archiveReliability'],
    optionalFields: ['relatedEntries', 'dateRecorded', 'dateFullfilled', 'status'],
    recommendedSections: ['The Prophecy', 'Interpretation', 'Fulfillment', 'Related Quests'],
    defaultReliability: 'verified',
    suggestedTags: ['prophecy', 'quest'],
    suggestedRelatedTypes: ['quest participants', 'related events'],
    template: {
      source: 'Oracle of Delphi',
      archiveReliability: 'verified',
      tags: ['prophecy'],
      status: 'pending',
      text: `[Prophecy text here
Line by line
In verse form]`
    }
  },

  quest: {
    type: 'record',
    name: 'Quest Report',
    description: 'Official record of a demigod quest',
    requiredFields: ['title', 'slug', 'excerpt', 'type', 'archiveReliability'],
    optionalFields: ['content', 'metadata', 'relatedEntries', 'leoNote'],
    recommendedSections: ['Mission Brief', 'Participants', 'Timeline', 'Challenges', 'Outcome', 'Casualties'],
    defaultReliability: 'verified',
    suggestedTags: ['quest', 'prophecy'],
    suggestedRelatedTypes: ['participants', 'locations', 'prophecy', 'artifacts'],
    template: {
      type: 'Quest Report',
      archiveReliability: 'verified',
      tags: ['quest'],
      metadata: [
        { label: 'Classification', value: 'Quest Report' },
        { label: 'Date', value: '[Quest date]' },
        { label: 'Status', value: '[Success / Failure / Ongoing]' },
        { label: 'Participants', value: [] }
      ],
      content: `# Mission Brief

[Quest objective]

## Participants

- [Demigod 1]
- [Demigod 2]
- [Demigod 3]

## Timeline

[Key events in chronological order]

## Challenges

[Major obstacles faced]

## Outcome

[Result of the quest]`
    }
  },

  timelineEvent: {
    type: 'timeline-event',
    name: 'Timeline Event',
    description: 'Major historical event',
    requiredFields: ['title', 'slug', 'date', 'description', 'archiveReliability'],
    optionalFields: ['relatedEntries', 'location', 'participants', 'outcome'],
    recommendedSections: ['Event Description', 'Participants', 'Outcome', 'Significance'],
    defaultReliability: 'verified',
    suggestedTags: ['titan-war', 'giant-war', 'quest'],
    suggestedRelatedTypes: ['participants', 'locations', 'related events'],
    template: {
      archiveReliability: 'verified',
      tags: [],
      date: '[Season Year]',
      description: '[Brief description of the event]',
      location: '[Where it occurred]',
      participants: [],
      outcome: '[Result of the event]'
    }
  },

  labInvention: {
    type: 'record',
    name: "Leo's Lab Invention Log",
    description: 'Engineering project or experimental device',
    requiredFields: ['title', 'slug', 'excerpt', 'type'],
    optionalFields: ['content', 'metadata', 'leoNote'],
    recommendedSections: ['Design', 'Functionality', 'Testing Notes', 'Safety Warnings', 'Improvements'],
    defaultReliability: 'probable',
    suggestedTags: ['engineering', 'fire', 'hephaestus-cabin', 'bunker-9'],
    suggestedRelatedTypes: ['creator', 'related inventions'],
    template: {
      type: 'Engineering Log',
      archiveReliability: 'probable',
      tags: ['engineering'],
      metadata: [
        { label: 'Classification', value: 'Engineering Log' },
        { label: 'Creator', value: 'Leo Valdez' },
        { label: 'Status', value: '[Prototype / Active / Archived / Destroyed]' },
        { label: 'Safety Rating', value: '[Safe / Caution / Dangerous / Extremely Dangerous]' }
      ],
      content: `# Design

[Technical specifications]

## Functionality

[What it does]

## Testing Notes

[Results from trials]

## Safety Warnings

[Hazards and precautions]`,
      leoNote: 'This is one of my better ideas. Probably won\'t explode.'
    }
  },

  irisMessage: {
    type: 'record',
    name: 'Iris-Message Transcript',
    description: 'Recorded communication via rainbow',
    requiredFields: ['title', 'slug', 'excerpt', 'type'],
    optionalFields: ['content', 'metadata'],
    recommendedSections: ['Participants', 'Timestamp', 'Transcript', 'Context'],
    defaultReliability: 'probable',
    suggestedTags: ['iris-relay'],
    suggestedRelatedTypes: ['participants', 'related events'],
    template: {
      type: 'Iris-Message Transcript',
      archiveReliability: 'probable',
      tags: [],
      metadata: [
        { label: 'Classification', value: 'Communication Record' },
        { label: 'Participants', value: [] },
        { label: 'Timestamp', value: '[Date and time]' },
        { label: 'Archive Reliability', value: 'Probable - Reconstructed from memory' }
      ],
      content: `# Transcript

**[Participant 1]:** [Message]

**[Participant 2]:** [Response]

## Context

[Why this communication was significant]`
    }
  },

  fieldReport: {
    type: 'record',
    name: 'Field Report',
    description: 'Observation report from active mission',
    requiredFields: ['title', 'slug', 'excerpt', 'type'],
    optionalFields: ['content', 'metadata', 'relatedEntries'],
    recommendedSections: ['Situation', 'Observations', 'Threats', 'Recommendations', 'Reporter'],
    defaultReliability: 'probable',
    suggestedTags: ['field-report'],
    suggestedRelatedTypes: ['location', 'mythics', 'participants'],
    template: {
      type: 'Field Report',
      archiveReliability: 'probable',
      tags: [],
      metadata: [
        { label: 'Classification', value: 'Field Report' },
        { label: 'Reporter', value: '[Name]' },
        { label: 'Location', value: '[Where observed]' },
        { label: 'Date', value: '[When observed]' }
      ],
      content: `# Situation

[Current circumstances]

## Observations

[What was witnessed]

## Threats

[Identified dangers]

## Recommendations

[Suggested actions]

---

**Reporter:** [Name]  
**Date:** [Date]`
    }
  },

  collection: {
    type: 'collection',
    name: 'Collection',
    description: 'Curated set of related records',
    requiredFields: ['title', 'slug', 'description', 'entryCount'],
    optionalFields: ['spoilerLevel', 'badge', 'leoNote', 'recordIds'],
    recommendedSections: [],
    defaultReliability: 'verified',
    suggestedTags: [],
    suggestedRelatedTypes: ['records in collection'],
    template: {
      entryCount: 0,
      spoilerLevel: 'medium',
      recordIds: [],
      tags: []
    }
  }
}

/**
 * Get template by type
 */
export function getTemplate(type: string): EntryTemplate | undefined {
  return entryTemplates[type]
}

/**
 * Get all available templates
 */
export function getAllTemplates(): EntryTemplate[] {
  return Object.values(entryTemplates)
}

/**
 * Get template names for selection
 */
export function getTemplateNames(): { value: string; label: string; description: string }[] {
  return Object.entries(entryTemplates).map(([key, template]) => ({
    value: key,
    label: template.name,
    description: template.description
  }))
}
