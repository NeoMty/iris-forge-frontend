/**
 * EntryContent Component
 * 
 * Purpose: Optimized long-form reading content wrapper
 * Design: Uses ReadingColumn for typography
 * Usage: Main content area of entry pages
 */

import { ReadingColumn } from '@/components/layout/ReadingColumn'
import { ReactNode } from 'react'

export interface EntryContentProps {
  children: ReactNode
}

export function EntryContent({ children }: EntryContentProps) {
  return (
    <ReadingColumn>
      {children}
    </ReadingColumn>
  )
}

/**
 * Usage Example:
 * 
 * import { EntryContent } from '@/components/entry/EntryContent'
 * 
 * <EntryContent>
 *   <h2>Overview</h2>
 *   <p>The Minotaur, also known as Asterion...</p>
 *   
 *   <h2>Abilities</h2>
 *   <ul>
 *     <li>Superhuman strength</li>
 *     <li>Enhanced durability</li>
 *   </ul>
 * </EntryContent>
 */
