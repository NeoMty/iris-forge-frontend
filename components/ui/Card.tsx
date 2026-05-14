/**
 * Card Component
 * 
 * Purpose: Soft archive panel with subtle border and gentle hover
 * Design: Clean, minimal, supports interactive mode
 * Usage: Collections, records, metadata panels
 */

import { HTMLAttributes, forwardRef } from 'react'
import { cn } from '@/lib/utils'

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  interactive?: boolean
  elevated?: boolean
}

export const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ className, interactive = false, elevated = false, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          'rounded-archive border border-archive-divider',
          elevated ? 'bg-archive-panel' : 'bg-archive-charcoal',
          interactive && 'transition-all duration-200 hover:border-iris-blue cursor-pointer',
          className
        )}
        {...props}
      >
        {children}
      </div>
    )
  }
)

Card.displayName = 'Card'

export const CardHeader = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn('p-6 pb-4', className)}
      {...props}
    />
  )
)

CardHeader.displayName = 'CardHeader'

export const CardTitle = forwardRef<HTMLHeadingElement, HTMLAttributes<HTMLHeadingElement>>(
  ({ className, ...props }, ref) => (
    <h3
      ref={ref}
      className={cn('text-xl font-semibold text-text-primary', className)}
      {...props}
    />
  )
)

CardTitle.displayName = 'CardTitle'

export const CardDescription = forwardRef<HTMLParagraphElement, HTMLAttributes<HTMLParagraphElement>>(
  ({ className, ...props }, ref) => (
    <p
      ref={ref}
      className={cn('text-sm text-text-secondary mt-1', className)}
      {...props}
    />
  )
)

CardDescription.displayName = 'CardDescription'

export const CardContent = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn('p-6 pt-0', className)}
      {...props}
    />
  )
)

CardContent.displayName = 'CardContent'

export const CardFooter = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn('p-6 pt-0 flex items-center gap-4', className)}
      {...props}
    />
  )
)

CardFooter.displayName = 'CardFooter'

/**
 * Usage Example:
 * 
 * import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card'
 * 
 * <Card interactive>
 *   <CardHeader>
 *     <CardTitle>The Seven</CardTitle>
 *     <CardDescription>7 entries</CardDescription>
 *   </CardHeader>
 *   <CardContent>
 *     <p>The seven demigods of the Prophecy of Seven...</p>
 *   </CardContent>
 * </Card>
 */
