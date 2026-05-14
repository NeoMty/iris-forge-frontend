/**
 * Records Data
 * 
 * Individual archive entries (demigods, entities, locations, artifacts, etc.)
 */

import { RecordEntry } from '@/lib/types'

export const records: RecordEntry[] = [
  {
    id: 'asterion',
    slug: 'asterion',
    title: 'Asterion',
    aliases: ['The Minotaur', 'Minotaur'],
    type: 'Mythic Entity',
    excerpt: 'The Minotaur, also known as Asterion, is a creature with the head of a bull and body of a man. Currently serves as guardian of the Labyrinth.',
    content: `# Overview

The Minotaur, also known as Asterion, is a creature with the head of a bull and the body of a man. Despite his fearsome reputation in ancient Greek mythology, Asterion has proven to be a peaceful guardian of the Labyrinth.

## Behavioral Notes

Asterion has shown no hostile intent toward demigods who approach him respectfully. He appears to have a deep connection to the Labyrinth itself and serves as its protector rather than a mindless monster.

## Known Locations

The Labyrinth has multiple entrances across North America. Asterion has been encountered at several of these locations, suggesting he can navigate the entire network.

## Abilities

- Superhuman strength
- Enhanced durability
- Intimate knowledge of Labyrinth pathways
- Ability to sense intruders within the Labyrinth`,
    classification: { label: '✓ Friendly', variant: 'friendly-mythic' },
    archiveReliability: 'verified',
    collectionIds: ['friendly-mythics', 'labyrinth-files'],
    tags: ['friendly-mythic', 'labyrinth', 'ancient-greece'],
    metadata: [
      { label: 'Classification', value: 'Friendly Mythic' },
      { label: 'Affiliation', value: 'Independent' },
      { label: 'Location', value: 'Labyrinth (Various Entrances)' },
      { label: 'First Recorded', value: 'Ancient Greece' },
      { label: 'Threat Potential', value: 'Minimal' },
      { label: 'Related Collections', value: ['Friendly Mythics', 'Labyrinth Files'] }
    ],
    relatedEntries: [
      { id: 'daedalus', type: 'record', label: 'Daedalus', href: '/records/daedalus' },
      { id: 'labyrinth', type: 'record', label: 'The Labyrinth', href: '/records/labyrinth' }
    ],
    leoNote: 'Asterion is actually pretty chill once you get to know him. He helped us navigate the Labyrinth and didn\'t try to kill us even once. That\'s like, friendship material in the demigod world.',
    createdAt: '2008-06-15T00:00:00Z',
    updatedAt: '2008-08-20T00:00:00Z',
    visibility: 'public'
  },
  {
    id: 'percy-jackson',
    slug: 'percy-jackson',
    title: 'Percy Jackson',
    aliases: ['Perseus Jackson', 'Seaweed Brain'],
    type: 'Demigod',
    excerpt: 'Son of Poseidon, hero of the Second Titan War and the Second Giant War. Known for his loyalty and powerful water-based abilities.',
    content: `# Overview

Perseus "Percy" Jackson is a Greek demigod, son of Poseidon and Sally Jackson. He is one of the most powerful demigods of his generation and has played crucial roles in preventing multiple apocalyptic events.

## Major Quests

- The Lightning Thief Quest (Summer 2005)
- The Sea of Monsters Quest (Summer 2006)
- The Titan's Curse Quest (Winter 2007)
- The Battle of the Labyrinth (Summer 2008)
- The Last Olympian (Summer 2009)
- The Son of Neptune Quest (Fall 2010)
- The Mark of Athena Quest (Summer 2010)

## Abilities

- Hydrokinesis (water manipulation)
- Communication with marine life
- Underwater breathing
- Enhanced strength and healing in water
- Resistance to fire (due to Styx blessing - expired)
- Swordsmanship (Riptide)

## Personality

Loyal to a fault, sarcastic, brave, and often acts before thinking. Has a strong sense of justice and will go to extreme lengths to protect his friends and family.`,
    classification: { label: '✓ Verified', variant: 'verified' },
    archiveReliability: 'verified',
    collectionIds: ['the-seven', 'tartarus-survivors', 'camp-halfblood-records'],
    tags: ['demigod', 'poseidon-cabin', 'the-seven', 'tartarus', 'titan-war', 'giant-war', 'camp-halfblood'],
    metadata: [
      { label: 'Classification', value: 'Demigod' },
      { label: 'Parentage', value: 'Poseidon (father), Sally Jackson (mother)' },
      { label: 'Affiliation', value: ['Camp Half-Blood', 'The Seven'] },
      { label: 'Known Weapons', value: 'Riptide (Anaklusmos)' },
      { label: 'Status', value: 'Active' },
      { label: 'Related Collections', value: ['The Seven', 'Tartarus Survivors', 'Camp Half-Blood Records'] }
    ],
    relatedEntries: [
      { id: 'annabeth-chase', type: 'record', label: 'Annabeth Chase', href: '/records/annabeth-chase' },
      { id: 'grover-underwood', type: 'record', label: 'Grover Underwood', href: '/records/grover-underwood' },
      { id: 'tyson', type: 'record', label: 'Tyson', href: '/records/tyson' }
    ],
    leoNote: 'Percy\'s the guy who can summon hurricanes but still manages to fail most of his math tests. Priorities, right?',
    createdAt: '2005-06-28T00:00:00Z',
    updatedAt: '2010-08-01T00:00:00Z',
    visibility: 'public'
  },
  {
    id: 'annabeth-chase',
    slug: 'annabeth-chase',
    title: 'Annabeth Chase',
    aliases: ['Wise Girl'],
    type: 'Demigod',
    excerpt: 'Daughter of Athena, architect of Olympus, and one of the most brilliant strategic minds among demigods.',
    content: `# Overview

Annabeth Chase is a Greek demigod, daughter of Athena and Frederick Chase. She is renowned for her intelligence, strategic thinking, and architectural abilities. She played a crucial role in both the Second Titan War and the Second Giant War.

## Major Accomplishments

- Architect of Olympus (redesigned after the Second Titan War)
- Survived Tartarus
- Retrieved the Athena Parthenos
- Key strategist in multiple world-saving quests

## Abilities

- Genius-level intellect
- Master strategist
- Architectural expertise
- Invisibility cap (gift from mother)
- Skilled in hand-to-hand combat
- Knife fighting expertise

## Personality

Brilliant, determined, and fiercely loyal. Can be prideful at times (inherited from Athena). Has a deep fear of spiders due to Arachne's curse on Athena's children.`,
    classification: { label: '✓ Verified', variant: 'verified' },
    archiveReliability: 'verified',
    collectionIds: ['the-seven', 'tartarus-survivors', 'camp-halfblood-records'],
    tags: ['demigod', 'athena-cabin', 'the-seven', 'tartarus', 'titan-war', 'giant-war', 'camp-halfblood', 'architecture', 'strategy'],
    metadata: [
      { label: 'Classification', value: 'Demigod' },
      { label: 'Parentage', value: 'Athena (mother), Frederick Chase (father)' },
      { label: 'Affiliation', value: ['Camp Half-Blood', 'The Seven'] },
      { label: 'Known Weapons', value: 'Drakon bone sword, invisibility cap' },
      { label: 'Status', value: 'Active' },
      { label: 'Related Collections', value: ['The Seven', 'Tartarus Survivors', 'Camp Half-Blood Records'] }
    ],
    relatedEntries: [
      { id: 'percy-jackson', type: 'record', label: 'Percy Jackson', href: '/records/percy-jackson' },
      { id: 'luke-castellan', type: 'record', label: 'Luke Castellan', href: '/records/luke-castellan' },
      { id: 'thalia-grace', type: 'record', label: 'Thalia Grace', href: '/records/thalia-grace' }
    ],
    createdAt: '2005-06-28T00:00:00Z',
    updatedAt: '2010-08-01T00:00:00Z',
    visibility: 'public'
  },
  {
    id: 'leo-valdez',
    slug: 'leo-valdez',
    title: 'Leo Valdez',
    aliases: ['Supreme Commander', 'Repair Boy', 'Team Leo'],
    type: 'Demigod',
    excerpt: 'Son of Hephaestus, supreme commander of the Argo II, and the first demigod in centuries to wield fire.',
    content: `# Overview

Leo Valdez is a Greek demigod, son of Hephaestus and Esperanza Valdez. He is the first child of Hephaestus in centuries to possess the ability to create and control fire. He designed and built the Argo II and served as its chief engineer.

## Major Accomplishments

- Built the Argo II
- Resurrected Festus as the ship's figurehead
- Defeated Gaea (with significant cost)
- Rescued Calypso from Ogygia
- Survived death via Physician's Cure

## Abilities

- Pyrokinesis (fire generation and control)
- Master mechanic and inventor
- Can sense and manipulate machinery
- Superhuman crafting abilities
- Resistance to heat and fire

## Personality

Humorous, uses jokes as a defense mechanism. Extremely intelligent but often underestimated. Loyal friend, though struggles with feelings of being the "seventh wheel." Has deep-seated guilt over his mother's death.`,
    classification: { label: '✓ Verified', variant: 'verified' },
    archiveReliability: 'verified',
    collectionIds: ['the-seven', 'argo-ii-logs', 'camp-halfblood-records'],
    tags: ['demigod', 'hephaestus-cabin', 'the-seven', 'giant-war', 'camp-halfblood', 'engineering', 'fire', 'argo-ii-quest'],
    metadata: [
      { label: 'Classification', value: 'Demigod' },
      { label: 'Parentage', value: 'Hephaestus (father), Esperanza Valdez (mother)' },
      { label: 'Affiliation', value: ['Camp Half-Blood', 'The Seven', 'Bunker 9'] },
      { label: 'Known Creations', value: ['Argo II', 'Festus', 'Archimedes Sphere (destroyed)'] },
      { label: 'Status', value: 'Active' },
      { label: 'Related Collections', value: ['The Seven', 'Argo II Logs', 'Camp Half-Blood Records'] }
    ],
    relatedEntries: [
      { id: 'festus', type: 'record', label: 'Festus', href: '/records/festus' },
      { id: 'calypso', type: 'record', label: 'Calypso', href: '/records/calypso' },
      { id: 'piper-mclean', type: 'record', label: 'Piper McLean', href: '/records/piper-mclean' }
    ],
    leoNote: 'Yeah, this is me. If you\'re reading this, the archive is working. You\'re welcome.',
    createdAt: '2010-06-15T00:00:00Z',
    updatedAt: '2010-08-01T00:00:00Z',
    visibility: 'public'
  },
  {
    id: 'bob',
    slug: 'bob',
    title: 'Bob (Iapetus)',
    aliases: ['Iapetus', 'Bob the Titan'],
    type: 'Titan',
    excerpt: 'The Titan Iapetus, reformed and renamed Bob. Sacrificed himself to help Percy and Annabeth escape Tartarus.',
    content: `# Overview

Bob, formerly known as Iapetus, is a Titan who was defeated by Percy Jackson and thrown into the River Lethe, losing his memories. Percy befriended him and renamed him Bob. He later sacrificed himself to help Percy and Annabeth escape from Tartarus.

## Background

Originally one of the four Titan brothers who held down Ouranos during his castration. After losing his memories, Bob became gentle and kind, working as a janitor for Hades in the Underworld.

## Sacrifice in Tartarus

When Percy and Annabeth fell into Tartarus, Bob helped them survive and navigate the primordial pit. He ultimately stayed behind to hold off Tartarus himself, allowing the demigods to escape.

## Abilities

- Immense strength (Titan-level)
- Immortality
- Janitor's spear (his chosen weapon)
- Control over stars (original domain)`,
    classification: { label: '✓ Friendly', variant: 'friendly-mythic' },
    archiveReliability: 'verified',
    collectionIds: ['friendly-mythics', 'tartarus-survivors'],
    tags: ['friendly-mythic', 'titan', 'tartarus', 'sacrifice', 'underworld'],
    metadata: [
      { label: 'Classification', value: 'Friendly Mythic (Titan)' },
      { label: 'True Name', value: 'Iapetus' },
      { label: 'Affiliation', value: 'Independent (formerly Titans)' },
      { label: 'Last Known Location', value: 'Tartarus' },
      { label: 'Status', value: 'Unknown (presumed in Tartarus)' },
      { label: 'Related Collections', value: ['Friendly Mythics', 'Tartarus Survivors'] }
    ],
    relatedEntries: [
      { id: 'small-bob', type: 'record', label: 'Small Bob', href: '/records/small-bob' },
      { id: 'percy-jackson', type: 'record', label: 'Percy Jackson', href: '/records/percy-jackson' },
      { id: 'annabeth-chase', type: 'record', label: 'Annabeth Chase', href: '/records/annabeth-chase' }
    ],
    leoNote: 'Bob is proof that even Titans can change. He gave everything to save Percy and Annabeth. Hero doesn\'t even begin to cover it.',
    createdAt: '2009-08-15T00:00:00Z',
    updatedAt: '2010-07-15T00:00:00Z',
    visibility: 'public'
  },
  {
    id: 'nico-di-angelo',
    slug: 'nico-di-angelo',
    title: 'Nico di Angelo',
    aliases: ['Ghost King', 'Ambassador of Pluto'],
    type: 'Demigod',
    excerpt: 'Son of Hades, master of shadows and the dead. One of the most powerful demigods of his generation with unique abilities over the Underworld.',
    content: `# Overview

Nico di Angelo is a Greek demigod, son of Hades and Maria di Angelo. Born in the 1930s, he and his sister Bianca were hidden in the Lotus Hotel and Casino, emerging decades later with no memory of the passage of time.

## Abilities

- Necromancy (communication with and control of the dead)
- Shadow travel
- Geokinesis (limited earth manipulation)
- Umbrakinesis (shadow manipulation)
- Ability to sense death
- Stygian Iron sword proficiency

## Major Events

- Survived the Lotus Hotel with his sister Bianca
- Lost Bianca during the Titan's Curse quest
- Discovered his parentage
- Played crucial role in the Second Titan War
- Survived Tartarus (brief exposure)
- Helped close the Doors of Death
- Transported the Athena Parthenos to Camp Half-Blood

## Personality

Initially bitter and isolated after Bianca's death. Gradually learned to accept himself and his powers. Struggles with feeling like an outsider but is fiercely loyal to those he cares about.`,
    classification: { label: '✓ Verified', variant: 'verified' },
    archiveReliability: 'verified',
    collectionIds: ['camp-halfblood-records', 'underworld-records', 'children-of-the-big-three'],
    tags: ['demigod', 'underworld', 'camp-halfblood', 'the-seven', 'sacrifice'],
    metadata: [
      { label: 'Classification', value: 'Demigod' },
      { label: 'Parentage', value: 'Hades (father), Maria di Angelo (mother)' },
      { label: 'Affiliation', value: ['Camp Half-Blood', 'Underworld'] },
      { label: 'Known Weapons', value: 'Stygian Iron sword' },
      { label: 'Status', value: 'Active' }
    ],
    relatedEntries: [
      { id: 'will-solace', type: 'record', label: 'Will Solace', href: '/records/will-solace' },
      { id: 'hazel-levesque', type: 'record', label: 'Hazel Levesque', href: '/records/hazel-levesque' },
      { id: 'percy-jackson', type: 'record', label: 'Percy Jackson', href: '/records/percy-jackson' }
    ],
    leoNote: 'Nico can literally travel through shadows. That\'s both awesome and terrifying.',
    createdAt: '2007-12-21T00:00:00Z',
    updatedAt: '2010-08-01T00:00:00Z',
    visibility: 'public'
  },
  {
    id: 'will-solace',
    slug: 'will-solace',
    title: 'Will Solace',
    aliases: ['Head Counselor of Apollo Cabin'],
    type: 'Demigod',
    excerpt: 'Son of Apollo, skilled healer and head counselor of Cabin Seven. Known for his optimistic personality and exceptional medical abilities.',
    content: `# Overview

Will Solace is a Greek demigod, son of Apollo and Naomi Solace. He serves as head counselor of the Apollo cabin at Camp Half-Blood and is the camp's primary healer.

## Abilities

- Advanced healing abilities
- Photokinesis (limited light manipulation)
- Plague manipulation (can cause and cure diseases)
- Archery
- Musical talent

## Personality

Optimistic, caring, and dedicated to helping others. Serves as a grounding influence for Nico di Angelo. Takes his responsibilities as head counselor and camp medic seriously.`,
    classification: { label: '✓ Verified', variant: 'verified' },
    archiveReliability: 'verified',
    collectionIds: ['camp-halfblood-records'],
    tags: ['demigod', 'camp-halfblood'],
    metadata: [
      { label: 'Classification', value: 'Demigod' },
      { label: 'Parentage', value: 'Apollo (father), Naomi Solace (mother)' },
      { label: 'Affiliation', value: 'Camp Half-Blood' },
      { label: 'Status', value: 'Active' }
    ],
    relatedEntries: [
      { id: 'nico-di-angelo', type: 'record', label: 'Nico di Angelo', href: '/records/nico-di-angelo' }
    ],
    createdAt: '2009-08-18T00:00:00Z',
    updatedAt: '2010-08-01T00:00:00Z',
    visibility: 'public'
  },
  {
    id: 'hazel-levesque',
    slug: 'hazel-levesque',
    title: 'Hazel Levesque',
    aliases: [],
    type: 'Demigod',
    excerpt: 'Daughter of Pluto, one of the Seven. Brought back from the dead, she possesses unique abilities over precious metals and the Mist.',
    content: `# Overview

Hazel Levesque is a Roman demigod, daughter of Pluto and Marie Levesque. Born in the 1920s in New Orleans, she died preventing Gaea's rise but was brought back to life by her half-brother Nico.

## Abilities

- Geokinesis (control over precious metals and gems)
- Mist manipulation (extremely rare ability)
- Cavalry combat
- Spatha proficiency
- Curse: precious metals she summons bring misfortune

## Major Quests

- Prevented Gaea's premature rise (1940s)
- Member of the Seven
- Helped close the Doors of Death
- Survived the House of Hades

## Personality

Kind, brave, and adaptable despite her tragic past. Struggles with guilt over her mother's choices. Strong sense of duty and loyalty.`,
    classification: { label: '✓ Verified', variant: 'verified' },
    archiveReliability: 'verified',
    collectionIds: ['the-seven', 'camp-jupiter-records', 'underworld-records', 'children-of-the-big-three'],
    tags: ['demigod', 'the-seven', 'camp-jupiter', 'underworld', 'sacrifice'],
    metadata: [
      { label: 'Classification', value: 'Demigod' },
      { label: 'Parentage', value: 'Pluto (father), Marie Levesque (mother)' },
      { label: 'Affiliation', value: ['Camp Jupiter', 'The Seven'] },
      { label: 'Known Weapons', value: 'Spatha (cavalry sword)' },
      { label: 'Status', value: 'Active' }
    ],
    relatedEntries: [
      { id: 'nico-di-angelo', type: 'record', label: 'Nico di Angelo', href: '/records/nico-di-angelo' },
      { id: 'frank-zhang', type: 'record', label: 'Frank Zhang', href: '/records/frank-zhang' }
    ],
    createdAt: '2010-06-15T00:00:00Z',
    updatedAt: '2010-08-01T00:00:00Z',
    visibility: 'public'
  },
  {
    id: 'jason-grace',
    slug: 'jason-grace',
    title: 'Jason Grace',
    aliases: ['Praetor of Camp Jupiter'],
    type: 'Demigod',
    excerpt: 'Son of Jupiter, former praetor of Camp Jupiter, and one of the Seven. Brother of Thalia Grace.',
    content: `# Overview

Jason Grace is a Roman demigod, son of Jupiter and Beryl Grace. Raised by Lupa and trained at Camp Jupiter, he became praetor before joining the quest of the Seven.

## Abilities

- Electrokinesis (lightning and electricity control)
- Aerokinesis (wind and storm control)
- Flight
- Sword and javelin proficiency
- Natural leadership abilities

## Major Quests

- Multiple successful quests as praetor
- Member of the Seven
- Helped defeat the giants
- Sacrificed himself to stop Caligula

## Personality

Natural leader, dutiful, and honorable. Struggled with divided loyalties between Greek and Roman camps. Ultimately chose to bridge both worlds.`,
    classification: { label: '✓ Verified', variant: 'verified' },
    archiveReliability: 'verified',
    collectionIds: ['the-seven', 'camp-jupiter-records', 'children-of-the-big-three'],
    tags: ['demigod', 'the-seven', 'camp-jupiter', 'jupiter-cabin', 'sacrifice'],
    metadata: [
      { label: 'Classification', value: 'Demigod' },
      { label: 'Parentage', value: 'Jupiter (father), Beryl Grace (mother)' },
      { label: 'Affiliation', value: ['Camp Jupiter', 'The Seven'] },
      { label: 'Known Weapons', value: 'Imperial Gold gladius, javelin' },
      { label: 'Status', value: 'Deceased (heroic sacrifice)' }
    ],
    relatedEntries: [
      { id: 'piper-mclean', type: 'record', label: 'Piper McLean', href: '/records/piper-mclean' },
      { id: 'leo-valdez', type: 'record', label: 'Leo Valdez', href: '/records/leo-valdez' }
    ],
    createdAt: '2010-06-15T00:00:00Z',
    updatedAt: '2010-08-01T00:00:00Z',
    visibility: 'public'
  },
  {
    id: 'piper-mclean',
    slug: 'piper-mclean',
    title: 'Piper McLean',
    aliases: [],
    type: 'Demigod',
    excerpt: 'Daughter of Aphrodite, one of the Seven. Possesses powerful charmspeak abilities and unconventional approach to her mother\'s domain.',
    content: `# Overview

Piper McLean is a Greek demigod, daughter of Aphrodite and Tristan McLean (famous actor). She defies typical Aphrodite stereotypes with her practical nature and combat skills.

## Abilities

- Charmspeak (extremely powerful persuasion ability)
- Fluent in French (gift from Aphrodite)
- Skilled with Katoptris (dagger)
- Natural beauty (though she downplays it)

## Major Quests

- Member of the Seven
- Helped defeat the giants
- Crucial role in defeating Gaea

## Personality

Independent, practical, and loyal. Rejects shallow stereotypes associated with Aphrodite's children. Values inner beauty and genuine relationships over appearances.`,
    classification: { label: '✓ Verified', variant: 'verified' },
    archiveReliability: 'verified',
    collectionIds: ['the-seven', 'camp-halfblood-records'],
    tags: ['demigod', 'the-seven', 'camp-halfblood'],
    metadata: [
      { label: 'Classification', value: 'Demigod' },
      { label: 'Parentage', value: 'Aphrodite (mother), Tristan McLean (father)' },
      { label: 'Affiliation', value: ['Camp Half-Blood', 'The Seven'] },
      { label: 'Known Weapons', value: 'Katoptris (dagger)' },
      { label: 'Status', value: 'Active' }
    ],
    relatedEntries: [
      { id: 'jason-grace', type: 'record', label: 'Jason Grace', href: '/records/jason-grace' },
      { id: 'leo-valdez', type: 'record', label: 'Leo Valdez', href: '/records/leo-valdez' }
    ],
    createdAt: '2010-06-15T00:00:00Z',
    updatedAt: '2010-08-01T00:00:00Z',
    visibility: 'public'
  },
  {
    id: 'frank-zhang',
    slug: 'frank-zhang',
    title: 'Frank Zhang',
    aliases: ['Praetor of Camp Jupiter'],
    type: 'Demigod',
    excerpt: 'Son of Mars, one of the Seven, and current praetor of Camp Jupiter. Descendant of Poseidon with unique shapeshifting abilities.',
    content: `# Overview

Frank Zhang is a Roman demigod, son of Mars and Emily Zhang. He is also a legacy of Poseidon and possesses the rare gift of shapeshifting inherited from Periclymenus.

## Abilities

- Shapeshifting (can transform into any animal)
- Exceptional archery
- Natural combat skills
- Leadership abilities
- Life tied to a piece of firewood (curse/blessing)

## Major Quests

- Member of the Seven
- Helped free Thanatos
- Became praetor of Camp Jupiter
- Survived the quest to defeat Gaea

## Personality

Initially insecure about his appearance and abilities. Grew into a confident leader. Kind, loyal, and brave. Protective of those he loves.`,
    classification: { label: '✓ Verified', variant: 'verified' },
    archiveReliability: 'verified',
    collectionIds: ['the-seven', 'camp-jupiter-records'],
    tags: ['demigod', 'the-seven', 'camp-jupiter', 'twelfth-legion'],
    metadata: [
      { label: 'Classification', value: 'Demigod' },
      { label: 'Parentage', value: 'Mars (father), Emily Zhang (mother)' },
      { label: 'Affiliation', value: ['Camp Jupiter', 'The Seven', 'Twelfth Legion'] },
      { label: 'Known Weapons', value: 'Bow and arrows, spear' },
      { label: 'Status', value: 'Active' }
    ],
    relatedEntries: [
      { id: 'hazel-levesque', type: 'record', label: 'Hazel Levesque', href: '/records/hazel-levesque' },
      { id: 'leo-valdez', type: 'record', label: 'Leo Valdez', href: '/records/leo-valdez' }
    ],
    createdAt: '2010-06-15T00:00:00Z',
    updatedAt: '2010-08-01T00:00:00Z',
    visibility: 'public'
  },
  {
    id: 'reyna-ramirez-arellano',
    slug: 'reyna-ramirez-arellano',
    title: 'Reyna Ramírez-Arellano',
    aliases: ['Praetor Reyna'],
    type: 'Demigod',
    excerpt: 'Daughter of Bellona, former praetor of Camp Jupiter. One of the strongest leaders in recent Roman history.',
    content: `# Overview

Reyna Ramírez-Arellano is a Roman demigod, daughter of Bellona (goddess of war). She served as praetor of Camp Jupiter and played crucial roles in both the Second Giant War and subsequent conflicts.

## Abilities

- Enhanced combat skills (gift from Bellona)
- Ability to lend strength to allies
- Exceptional leadership
- Sword proficiency
- Empowerment of weapons

## Major Accomplishments

- Co-praetor of Camp Jupiter
- Transported the Athena Parthenos to Camp Half-Blood
- Joined the Hunters of Artemis

## Personality

Strong, independent, and fiercely protective of Camp Jupiter. Struggles with trust due to past betrayals. Natural leader who inspires loyalty and respect.`,
    classification: { label: '✓ Verified', variant: 'verified' },
    archiveReliability: 'verified',
    collectionIds: ['camp-jupiter-records', 'hunters-artemis'],
    tags: ['demigod', 'camp-jupiter', 'twelfth-legion', 'hunters-artemis'],
    metadata: [
      { label: 'Classification', value: 'Demigod' },
      { label: 'Parentage', value: 'Bellona (mother)' },
      { label: 'Affiliation', value: ['Camp Jupiter (former)', 'Hunters of Artemis'] },
      { label: 'Status', value: 'Active' }
    ],
    relatedEntries: [
      { id: 'nico-di-angelo', type: 'record', label: 'Nico di Angelo', href: '/records/nico-di-angelo' }
    ],
    createdAt: '2010-06-15T00:00:00Z',
    updatedAt: '2010-08-01T00:00:00Z',
    visibility: 'public'
  },
  {
    id: 'festus',
    slug: 'festus',
    title: 'Festus',
    aliases: ['Happy the Dragon'],
    type: 'Automaton',
    excerpt: 'Bronze dragon automaton created by Hephaestus cabin. Serves as the figurehead and power source of the Argo II.',
    content: `# Overview

Festus is a bronze dragon automaton originally discovered in the Camp Half-Blood woods. Built by the Hephaestus cabin in ancient times, he was reactivated and repaired by Leo Valdez.

## Capabilities

- Flight
- Fire breath
- Extreme durability
- Ability to sense emotions
- Integration with Argo II systems

## History

- Found deactivated in Camp Half-Blood woods
- Repaired by Leo Valdez
- Served as transportation during the quest to rescue Hera
- Destroyed but rebuilt as Argo II figurehead
- Continues to serve as ship's power source and navigation system

## Personality

Despite being an automaton, Festus displays loyalty and affection toward Leo. Communicates through clicks, whirs, and steam emissions.`,
    classification: { label: '✓ Verified', variant: 'verified' },
    archiveReliability: 'verified',
    collectionIds: ['friendly-mythics', 'argo-ii-logs', 'hephaestus-engineering'],
    tags: ['friendly-mythic', 'engineering', 'hephaestus-cabin', 'argo-ii-quest', 'fire'],
    metadata: [
      { label: 'Classification', value: 'Automaton (Friendly)' },
      { label: 'Creator', value: 'Hephaestus Cabin (ancient), restored by Leo Valdez' },
      { label: 'Current Function', value: 'Argo II figurehead and power source' },
      { label: 'Status', value: 'Active' }
    ],
    relatedEntries: [
      { id: 'leo-valdez', type: 'record', label: 'Leo Valdez', href: '/records/leo-valdez' },
      { id: 'argo-ii', type: 'record', label: 'Argo II', href: '/records/argo-ii' }
    ],
    leoNote: 'Festus is the best dragon ever built. Fight me.',
    createdAt: '2010-06-01T00:00:00Z',
    updatedAt: '2010-08-01T00:00:00Z',
    visibility: 'public'
  },
  {
    id: 'argo-ii',
    slug: 'argo-ii',
    title: 'The Argo II',
    aliases: [],
    type: 'Vessel',
    excerpt: 'Flying warship designed and built by Leo Valdez. Served as primary transportation for the Seven during their quest to stop Gaea.',
    content: `# Overview

The Argo II is a flying warship that combines ancient Greek trireme design with modern engineering and Hephaestus cabin innovations. Built by Leo Valdez over six months at Camp Half-Blood.

## Specifications

- Length: 200 feet
- Propulsion: Combination of Festus's power, wind, and mechanical systems
- Armament: Ballistae, catapults, Greek fire
- Crew capacity: 7-10 demigods
- Special features: Stables, medical bay, engine room, armory, mess hall

## Notable Features

- Powered by Festus (bronze dragon figurehead)
- Can fly, sail, and travel underwater
- Self-repairing (to an extent)
- Equipped with celestial bronze armor
- Advanced navigation systems

## History

- Constructed at Camp Half-Blood (6 months)
- Launched for the Prophecy of Seven quest
- Traveled from New York to Greece
- Survived multiple battles with giants and monsters
- Destroyed during the final battle with Gaea`,
    classification: { label: '✓ Verified', variant: 'verified' },
    archiveReliability: 'verified',
    collectionIds: ['argo-ii-logs', 'hephaestus-engineering'],
    tags: ['artifact', 'engineering', 'hephaestus-cabin', 'argo-ii-quest', 'the-seven'],
    metadata: [
      { label: 'Classification', value: 'Vessel (Flying Warship)' },
      { label: 'Creator', value: 'Leo Valdez' },
      { label: 'Construction Date', value: 'Summer 2010' },
      { label: 'Status', value: 'Destroyed (heroic sacrifice)' }
    ],
    relatedEntries: [
      { id: 'leo-valdez', type: 'record', label: 'Leo Valdez', href: '/records/leo-valdez' },
      { id: 'festus', type: 'record', label: 'Festus', href: '/records/festus' }
    ],
    leoNote: 'My masterpiece. She was beautiful, powerful, and she flew. What more could you want?',
    createdAt: '2010-07-01T00:00:00Z',
    updatedAt: '2010-08-01T00:00:00Z',
    visibility: 'public'
  },
  {
    id: 'camp-halfblood',
    slug: 'camp-halfblood',
    title: 'Camp Half-Blood',
    aliases: ['Camp'],
    type: 'Location',
    excerpt: 'Training facility for Greek demigods located on Long Island, New York. Protected by magical borders and supervised by Chiron and Mr. D.',
    content: `# Overview

Camp Half-Blood is a summer camp and year-round sanctuary for Greek demigods. Founded thousands of years ago, it provides training, protection, and community for children of the Olympian gods.

## Location

- Long Island, New York
- Hidden from mortals by the Mist
- Protected by magical borders (Golden Fleece, Thalia's Pine)

## Facilities

- 20 cabins (one for each Olympian plus Hades, Hestia, and minor gods)
- Training arena
- Climbing wall with lava
- Armory
- Forge (Bunker 9)
- Strawberry fields
- Beach and canoe lake
- Amphitheater
- Big House (administrative center)

## Leadership

- Camp Director: Dionysus (Mr. D)
- Activities Director: Chiron
- Cabin counselors lead their respective cabins

## Activities

- Capture the Flag
- Combat training
- Archery
- Pegasus riding
- Arts and crafts
- Strawberry farming`,
    classification: { label: '✓ Verified', variant: 'verified' },
    archiveReliability: 'verified',
    collectionIds: ['camp-halfblood-records'],
    tags: ['location', 'camp-halfblood', 'demigod'],
    metadata: [
      { label: 'Classification', value: 'Location (Demigod Sanctuary)' },
      { label: 'Type', value: 'Training Camp' },
      { label: 'Founded', value: 'Ancient Greece' },
      { label: 'Current Director', value: 'Dionysus' },
      { label: 'Status', value: 'Active' }
    ],
    relatedEntries: [
      { id: 'camp-jupiter', type: 'record', label: 'Camp Jupiter', href: '/records/camp-jupiter' }
    ],
    createdAt: '2005-06-01T00:00:00Z',
    updatedAt: '2010-08-01T00:00:00Z',
    visibility: 'public'
  },
  {
    id: 'camp-jupiter',
    slug: 'camp-jupiter',
    title: 'Camp Jupiter',
    aliases: ['The Camp', 'Twelfth Legion'],
    type: 'Location',
    excerpt: 'Roman demigod military camp and city located in California. Home to the Twelfth Legion Fulminata and New Rome.',
    content: `# Overview

Camp Jupiter is a military camp for Roman demigods, structured around the Twelfth Legion Fulminata. Unlike Camp Half-Blood, it operates year-round as both a training facility and a permanent city (New Rome).

## Location

- California (exact location classified)
- Hidden from mortals by the Mist
- Protected by Terminus and Little Tiber

## Structure

- Divided into cohorts (five total)
- New Rome (city for retired demigods)
- Temple Hill
- Field of Mars (training grounds)
- Coliseum
- Forum
- Senate House

## Leadership

- Two praetors (elected)
- Centurions for each cohort
- Senate for major decisions
- Augur for prophecies

## Military Focus

- Strict discipline and hierarchy
- Emphasis on tactics and formation fighting
- Quest system based on prophecies
- Retirement option in New Rome`,
    classification: { label: '✓ Verified', variant: 'verified' },
    archiveReliability: 'verified',
    collectionIds: ['camp-jupiter-records'],
    tags: ['location', 'camp-jupiter', 'new-rome', 'twelfth-legion', 'demigod'],
    metadata: [
      { label: 'Classification', value: 'Location (Demigod Military Camp)' },
      { label: 'Type', value: 'Legion Camp and City' },
      { label: 'Founded', value: 'Ancient Rome' },
      { label: 'Current Praetors', value: 'Frank Zhang, Reyna Ramírez-Arellano (former)' },
      { label: 'Status', value: 'Active' }
    ],
    relatedEntries: [
      { id: 'camp-halfblood', type: 'record', label: 'Camp Half-Blood', href: '/records/camp-halfblood' }
    ],
    createdAt: '2010-06-01T00:00:00Z',
    updatedAt: '2010-08-01T00:00:00Z',
    visibility: 'public'
  },
  {
    id: 'the-labyrinth',
    slug: 'the-labyrinth',
    title: 'The Labyrinth',
    aliases: ['Daedalus\'s Labyrinth'],
    type: 'Location',
    excerpt: 'Ever-changing underground maze created by Daedalus. Extends beneath most of the United States with entrances worldwide.',
    content: `# Overview

The Labyrinth is a massive underground maze created by the inventor Daedalus. It is alive in a sense, constantly shifting and changing its passages. The Labyrinth extends far beyond its original location in Crete.

## Characteristics

- Constantly changing layout
- Extends across North America and beyond
- Multiple entrances (often in unexpected places)
- Time moves differently inside
- Can lead to anywhere
- Responds to strong emotions

## Inhabitants

- Asterion (the Minotaur) - Guardian
- Various monsters
- Automatons
- Empousai
- Lost demigods and mortals

## History

- Created by Daedalus in ancient Greece
- Expanded over millennia
- Used by Luke's army during the Second Titan War
- Destroyed when Daedalus died and released his life force

## Current Status

The Labyrinth was destroyed when Daedalus chose to die and released his life force, causing the maze to collapse. Some sections may still exist in isolated pockets.`,
    classification: { label: '✓ Verified', variant: 'verified' },
    archiveReliability: 'verified',
    collectionIds: ['labyrinth-files'],
    tags: ['location', 'labyrinth', 'ancient-greece', 'underworld'],
    metadata: [
      { label: 'Classification', value: 'Location (Mythic Maze)' },
      { label: 'Creator', value: 'Daedalus' },
      { label: 'Status', value: 'Destroyed (remnants may exist)' },
      { label: 'Threat Level', value: 'Extreme (when active)' }
    ],
    relatedEntries: [
      { id: 'asterion', type: 'record', label: 'Asterion', href: '/records/asterion' }
    ],
    leoNote: 'A maze that\'s literally alive and changes constantly. Daedalus was either a genius or completely insane. Probably both.',
    createdAt: '2008-06-01T00:00:00Z',
    updatedAt: '2008-08-20T00:00:00Z',
    visibility: 'public'
  },
  {
    id: 'doors-of-death',
    slug: 'doors-of-death',
    title: 'The Doors of Death',
    aliases: ['Thanatos\'s Doors'],
    type: 'Location',
    excerpt: 'Magical elevator connecting the mortal world to Tartarus. When controlled by Gaea\'s forces, it allowed monsters to return from death instantly.',
    content: `# Overview

The Doors of Death are a two-way passage between the mortal world and Tartarus. Normally guarded by Thanatos (Death), they were captured by Gaea's forces and used to resurrect monsters instantly.

## Function

- Allows passage between Tartarus and the mortal world
- Normally one-way (down only)
- When compromised, enables instant monster resurrection
- Requires someone to operate from both sides

## The Quest

Percy and Annabeth fell into Tartarus and found the Doors from below. The rest of the Seven found them from above in the House of Hades. Bob the Titan sacrificed himself to help them escape.

## Resolution

The Doors were closed from both sides, restoring the natural order of death and preventing instant monster resurrection.`,
    classification: { label: '✓ Verified', variant: 'verified' },
    archiveReliability: 'verified',
    collectionIds: ['tartarus-survivors', 'underworld-records'],
    tags: ['location', 'tartarus', 'underworld', 'prophecy-seven', 'sacrifice'],
    metadata: [
      { label: 'Classification', value: 'Location (Mythic Passage)' },
      { label: 'Type', value: 'Portal between worlds' },
      { label: 'Guardian', value: 'Thanatos (Death)' },
      { label: 'Status', value: 'Closed and secured' }
    ],
    relatedEntries: [
      { id: 'percy-jackson', type: 'record', label: 'Percy Jackson', href: '/records/percy-jackson' },
      { id: 'annabeth-chase', type: 'record', label: 'Annabeth Chase', href: '/records/annabeth-chase' },
      { id: 'bob', type: 'record', label: 'Bob', href: '/records/bob' }
    ],
    createdAt: '2010-07-15T00:00:00Z',
    updatedAt: '2010-07-15T00:00:00Z',
    visibility: 'public'
  },
  {
    id: 'the-mist',
    slug: 'the-mist',
    title: 'The Mist',
    aliases: [],
    type: 'Phenomenon',
    excerpt: 'Magical veil that obscures the mythological world from mortal sight. Can be manipulated by those with the gift.',
    content: `# Overview

The Mist is a supernatural force that prevents most mortals from seeing the true nature of mythological beings, places, and events. It causes mortals to see mundane explanations for magical occurrences.

## Function

- Obscures mythological reality from mortals
- Creates plausible mortal explanations
- Protects demigods from widespread mortal panic
- Can be manipulated by skilled practitioners

## Mist Manipulation

Some individuals can control the Mist:
- Hecate's children (natural ability)
- Hazel Levesque (rare gift)
- Thalia Grace (limited ability)
- Some legacy demigods

## Clear-Sighted Mortals

A small percentage of mortals can see through the Mist:
- Rachel Elizabeth Dare (Oracle of Delphi)
- Sally Jackson (Percy's mother)
- May Castellan (Luke's mother, driven mad)
- Frederick Chase (Annabeth's father)

## Weaknesses

- Can fail during major mythological events
- Doesn't work on clear-sighted mortals
- Can be disrupted by powerful magic
- Cameras and recordings sometimes bypass it`,
    classification: { label: '✓ Verified', variant: 'verified' },
    archiveReliability: 'verified',
    collectionIds: [],
    tags: ['phenomenon', 'ancient-greece', 'modern-era'],
    metadata: [
      { label: 'Classification', value: 'Phenomenon (Magical Veil)' },
      { label: 'Type', value: 'Protective enchantment' },
      { label: 'Origin', value: 'Ancient (exact origin unknown)' },
      { label: 'Status', value: 'Active' }
    ],
    relatedEntries: [
      { id: 'hazel-levesque', type: 'record', label: 'Hazel Levesque', href: '/records/hazel-levesque' }
    ],
    leoNote: 'The Mist is why mortals think Festus is a helicopter. Which is honestly kind of insulting to Festus.',
    createdAt: '2005-06-01T00:00:00Z',
    updatedAt: '2010-08-01T00:00:00Z',
    visibility: 'public'
  }
]

// Helper functions
export function getRecordById(id: string): RecordEntry | undefined {
  return records.find(r => r.id === id)
}

export function getRecordBySlug(slug: string): RecordEntry | undefined {
  return records.find(r => r.slug === slug)
}

export function getRecordsByCollection(collectionId: string): RecordEntry[] {
  return records.filter(r => r.collectionIds?.includes(collectionId))
}

export function getRecordsByTag(tag: string): RecordEntry[] {
  return records.filter(r => r.tags.includes(tag))
}

export function getRecentRecords(count: number = 5): RecordEntry[] {
  return [...records]
    .sort((a, b) => new Date(b.updatedAt || 0).getTime() - new Date(a.updatedAt || 0).getTime())
    .slice(0, count)
}

export function searchRecordsByTitle(query: string): RecordEntry[] {
  const lowerQuery = query.toLowerCase()
  return records.filter(r => 
    r.title.toLowerCase().includes(lowerQuery) ||
    r.aliases?.some(alias => alias.toLowerCase().includes(lowerQuery))
  )
}
