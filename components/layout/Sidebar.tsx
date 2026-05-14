/**
 * Sidebar Component
 * 
 * Purpose: Sticky sidebar for metadata and navigation
 * Design: Sticky on desktop, stacks below content on mobile
 * Usage: Entry metadata, related links, widgets
 */

import { HTMLAttributes, forwardRef } from 'react'
import { cn } from '@/lib/utils'

export interface SidebarProps extends HTMLAttributes<HTMLDivElement> {
  position?: 'left' | 'right'
  sticky?: boolean
}

export const Sidebar = forwardRef<HTMLDivElement, SidebarProps>(
  ({ className, position = 'right', sticky = true, ...props }, ref) => {
    return (
      <aside
        ref={ref}
        className={cn(
          'w-full lg:w-80',
          sticky && 'lg:sticky lg:top-8 lg:self-start',
          position === 'left' && 'lg:order-first',
          className
        )}
        {...props}
      />
    )
  }
)

Sidebar.displayName = 'Sidebar'

/**
 * Usage Example:
 * 
 * import { Sidebar } from '@/components/layout/Sidebar'
 * import { ReadingColumn } from '@/components/layout/ReadingColumn'
 * 
 * <div className="flex flex-col lg:flex-row gap-8">
 *   <ReadingColumn>
 *     <h1>Entry Content</h1>
 *     <p>Main article text...</p>
 *   </ReadingColumn>
 *   
 *   <Sidebar>
 *     <Card>
 *       <CardHeader>
 *         <CardTitle>Metadata</CardTitle>
 *       </CardHeader>
 *       <CardContent>
 *         <p>Classification: Friendly Mythic</p>
 *       </CardContent>
 *     </Card>
 *   </Sidebar>
 * </div>
 */
