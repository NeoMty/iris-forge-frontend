/**
 * Breadcrumb Component
 * 
 * Purpose: Clean breadcrumb navigation
 * Design: Muted text, soft cyan links, subtle separators
 * Usage: Page navigation context
 */

import { ArchiveLink } from '@/components/ui/ArchiveLink'
import { ChevronRight } from 'lucide-react'
import { Fragment } from 'react'

export interface BreadcrumbItem {
  label: string
  href?: string
}

export interface BreadcrumbProps {
  items: BreadcrumbItem[]
}

export function Breadcrumb({ items }: BreadcrumbProps) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <ol className="flex items-center gap-2 text-sm">
        {items.map((item, index) => {
          const isLast = index === items.length - 1

          return (
            <Fragment key={index}>
              <li className="flex items-center gap-2">
                {item.href && !isLast ? (
                  <ArchiveLink href={item.href} className="text-text-muted hover:text-iris-blue no-underline hover:underline">
                    {item.label}
                  </ArchiveLink>
                ) : (
                  <span className={isLast ? 'text-text-primary font-medium' : 'text-text-muted'}>
                    {item.label}
                  </span>
                )}
              </li>
              {!isLast && (
                <li aria-hidden="true">
                  <ChevronRight size={14} className="text-text-disabled" />
                </li>
              )}
            </Fragment>
          )
        })}
      </ol>
    </nav>
  )
}

/**
 * Usage Example:
 * 
 * import { Breadcrumb } from '@/components/archive/Breadcrumb'
 * 
 * <Breadcrumb 
 *   items={[
 *     { label: 'Archive', href: '/' },
 *     { label: 'Collections', href: '/collections' },
 *     { label: 'Tartarus Survivors' }
 *   ]} 
 * />
 */
