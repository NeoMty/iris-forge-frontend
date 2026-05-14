/**
 * Container Component
 * 
 * Purpose: Max-width container for archive content
 * Design: 1400px max width, responsive padding
 * Usage: Wrapping page content, maintaining consistent layout
 */

import { HTMLAttributes, forwardRef } from 'react'
import { cn } from '@/lib/utils'

export interface ContainerProps extends HTMLAttributes<HTMLDivElement> {
  size?: 'default' | 'narrow' | 'wide'
}

export const Container = forwardRef<HTMLDivElement, ContainerProps>(
  ({ className, size = 'default', ...props }, ref) => {
    const sizes = {
      narrow: 'max-w-4xl',      // ~896px
      default: 'max-w-archive', // 1400px
      wide: 'max-w-screen-2xl', // 1536px
    }

    return (
      <div
        ref={ref}
        className={cn(
          'mx-auto w-full px-4 sm:px-6 lg:px-8',
          sizes[size],
          className
        )}
        {...props}
      />
    )
  }
)

Container.displayName = 'Container'

/**
 * Usage Example:
 * 
 * import { Container } from '@/components/layout/Container'
 * 
 * <Container>
 *   <h1>Archive Content</h1>
 *   <p>This content is centered with max-width 1400px</p>
 * </Container>
 * 
 * <Container size="narrow">
 *   <article>Narrower content for better reading</article>
 * </Container>
 */
