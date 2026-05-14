/**
 * Divider Component
 * 
 * Purpose: Thin archive dividers for visual separation
 * Design: Subtle, uses archive-divider color
 * Usage: Section breaks, content separation
 */

import { HTMLAttributes, forwardRef } from 'react'
import { cn } from '@/lib/utils'

export interface DividerProps extends HTMLAttributes<HTMLHRElement> {
  orientation?: 'horizontal' | 'vertical'
  decorative?: boolean
}

export const Divider = forwardRef<HTMLHRElement, DividerProps>(
  ({ className, orientation = 'horizontal', decorative = true, ...props }, ref) => {
    return (
      <hr
        ref={ref}
        aria-orientation={orientation}
        role={decorative ? 'presentation' : 'separator'}
        className={cn(
          'border-archive-divider',
          orientation === 'horizontal' ? 'w-full border-t' : 'h-full border-l',
          className
        )}
        {...props}
      />
    )
  }
)

Divider.displayName = 'Divider'

/**
 * Usage Example:
 * 
 * import { Divider } from '@/components/ui/Divider'
 * 
 * <div>
 *   <h2>Section One</h2>
 *   <Divider className="my-6" />
 *   <h2>Section Two</h2>
 * </div>
 * 
 * <div className="flex gap-4">
 *   <div>Left content</div>
 *   <Divider orientation="vertical" />
 *   <div>Right content</div>
 * </div>
 */
