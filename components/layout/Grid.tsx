/**
 * Grid Component
 * 
 * Purpose: Responsive grid system for cards and content
 * Design: Auto-fit columns with sensible breakpoints
 * Usage: Collection cards, record lists, dashboard widgets
 */

import { HTMLAttributes, forwardRef } from 'react'
import { cn } from '@/lib/utils'

export interface GridProps extends HTMLAttributes<HTMLDivElement> {
  cols?: 1 | 2 | 3 | 4
  gap?: 'sm' | 'md' | 'lg'
}

export const Grid = forwardRef<HTMLDivElement, GridProps>(
  ({ className, cols = 3, gap = 'md', ...props }, ref) => {
    const colClasses = {
      1: 'grid-cols-1',
      2: 'grid-cols-1 md:grid-cols-2',
      3: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
      4: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4',
    }

    const gapClasses = {
      sm: 'gap-4',
      md: 'gap-6',
      lg: 'gap-8',
    }

    return (
      <div
        ref={ref}
        className={cn(
          'grid',
          colClasses[cols],
          gapClasses[gap],
          className
        )}
        {...props}
      />
    )
  }
)

Grid.displayName = 'Grid'

/**
 * Usage Example:
 * 
 * import { Grid } from '@/components/layout/Grid'
 * import { Card } from '@/components/ui/Card'
 * 
 * <Grid cols={3} gap="lg">
 *   <Card>Collection 1</Card>
 *   <Card>Collection 2</Card>
 *   <Card>Collection 3</Card>
 * </Grid>
 * 
 * <Grid cols={2} gap="md">
 *   <div>Left content</div>
 *   <div>Right content</div>
 * </Grid>
 */
