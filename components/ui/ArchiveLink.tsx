/**
 * ArchiveLink Component
 * 
 * Purpose: Soft cyan link with accessible focus states
 * Design: Blue links (NOT orange), underline on hover
 * Usage: All text links, navigation, related entries
 */

import Link from 'next/link'
import { AnchorHTMLAttributes, forwardRef, ReactNode } from 'react'
import { cn } from '@/lib/utils'

export interface ArchiveLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string
  icon?: ReactNode
  iconPosition?: 'left' | 'right'
  external?: boolean
}

export const ArchiveLink = forwardRef<HTMLAnchorElement, ArchiveLinkProps>(
  ({ 
    className, 
    href, 
    icon, 
    iconPosition = 'right',
    external = false,
    children, 
    ...props 
  }, ref) => {
    const linkClasses = cn(
      'inline-flex items-center gap-1.5 text-iris-blue hover:text-cyan-soft transition-colors duration-200',
      'underline-offset-4 hover:underline',
      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-iris-blue focus-visible:ring-offset-2 focus-visible:ring-offset-archive-black rounded-sm',
      className
    )

    const content = (
      <>
        {icon && iconPosition === 'left' && <span className="shrink-0">{icon}</span>}
        {children}
        {icon && iconPosition === 'right' && <span className="shrink-0">{icon}</span>}
      </>
    )

    if (external) {
      return (
        <a
          ref={ref}
          href={href}
          className={linkClasses}
          target="_blank"
          rel="noopener noreferrer"
          {...props}
        >
          {content}
        </a>
      )
    }

    return (
      <Link
        ref={ref}
        href={href}
        className={linkClasses}
        {...props}
      >
        {content}
      </Link>
    )
  }
)

ArchiveLink.displayName = 'ArchiveLink'

/**
 * Usage Example:
 * 
 * import { ArchiveLink } from '@/components/ui/ArchiveLink'
 * import { ArrowRight, ExternalLink } from 'lucide-react'
 * 
 * <ArchiveLink href="/records/asterion">
 *   View Asterion's Entry
 * </ArchiveLink>
 * 
 * <ArchiveLink 
 *   href="/collections/the-seven" 
 *   icon={<ArrowRight size={14} />}
 * >
 *   Explore Collection
 * </ArchiveLink>
 * 
 * <ArchiveLink 
 *   href="https://example.com" 
 *   external
 *   icon={<ExternalLink size={14} />}
 * >
 *   External Resource
 * </ArchiveLink>
 */
