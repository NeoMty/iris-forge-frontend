/**
 * ReadingColumn Component
 * 
 * Purpose: Optimized column width for long-form reading
 * Design: Max 800px width, generous line height, comfortable spacing
 * Usage: Entry content, article text, lore descriptions
 */

import { HTMLAttributes, forwardRef } from 'react'
import { cn } from '@/lib/utils'

export interface ReadingColumnProps extends HTMLAttributes<HTMLDivElement> {
  prose?: boolean
}

export const ReadingColumn = forwardRef<HTMLDivElement, ReadingColumnProps>(
  ({ className, prose = true, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          'max-w-reading mx-auto',
          prose && [
            // Typography optimizations for reading
            'text-text-body text-base leading-relaxed',
            // Headings
            '[&_h1]:text-3xl [&_h1]:font-bold [&_h1]:text-text-primary [&_h1]:mb-4 [&_h1]:mt-8',
            '[&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:text-text-primary [&_h2]:mb-3 [&_h2]:mt-6',
            '[&_h3]:text-xl [&_h3]:font-semibold [&_h3]:text-text-primary [&_h3]:mb-2 [&_h3]:mt-4',
            // Paragraphs
            '[&_p]:mb-4 [&_p]:leading-relaxed',
            // Lists
            '[&_ul]:mb-4 [&_ul]:ml-6 [&_ul]:list-disc [&_ul]:space-y-2',
            '[&_ol]:mb-4 [&_ol]:ml-6 [&_ol]:list-decimal [&_ol]:space-y-2',
            '[&_li]:leading-relaxed',
            // Links
            '[&_a]:text-iris-blue [&_a]:hover:text-cyan-soft [&_a]:underline [&_a]:underline-offset-4',
            // Code
            '[&_code]:text-sm [&_code]:bg-archive-panel [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:rounded [&_code]:text-text-primary',
            // Blockquotes
            '[&_blockquote]:border-l-2 [&_blockquote]:border-iris-gold [&_blockquote]:pl-4 [&_blockquote]:italic [&_blockquote]:text-text-secondary [&_blockquote]:my-4',
          ],
          className
        )}
        {...props}
      />
    )
  }
)

ReadingColumn.displayName = 'ReadingColumn'

/**
 * Usage Example:
 * 
 * import { ReadingColumn } from '@/components/layout/ReadingColumn'
 * 
 * <ReadingColumn>
 *   <h1>The Minotaur (Asterion)</h1>
 *   <p>
 *     The Minotaur, also known as Asterion, is a mythological creature...
 *   </p>
 *   <h2>Abilities</h2>
 *   <ul>
 *     <li>Superhuman strength</li>
 *     <li>Enhanced durability</li>
 *   </ul>
 * </ReadingColumn>
 * 
 * <ReadingColumn prose={false}>
 *   <div>Custom content without prose styling</div>
 * </ReadingColumn>
 */
