/**
 * ArchiveNav Component
 * 
 * Purpose: Clean uppercase navigation bar
 * Design: Muted inactive, subtle underline active, soft cyan hover
 * Usage: Main navigation below header
 */

'use client'

import { Container } from '@/components/layout/Container'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'

const navItems = [
  { label: 'CATEGORIES', href: '/categories' },
  { label: 'COLLECTIONS', href: '/collections' },
  { label: 'RECORDS', href: '/records' },
  { label: 'MYTHICS', href: '/mythics' },
  { label: 'PROPHECIES', href: '/prophecies' },
  { label: 'TIMELINE', href: '/timeline' },
  { label: "LEO'S LAB", href: '/leos-lab' },
]

export function ArchiveNav() {
  const pathname = usePathname()

  return (
    <nav className="border-b border-archive-divider bg-archive-charcoal" aria-label="Main navigation">
      <Container>
        <ul className="flex items-center gap-8 overflow-x-auto py-4 text-sm font-semibold tracking-wide">
          {navItems.map((item) => {
            const isActive = pathname?.startsWith(item.href)
            
            return (
              <li key={item.href} className="shrink-0">
                <Link
                  href={item.href}
                  className={cn(
                    'inline-block pb-1 transition-colors duration-200',
                    'hover:text-iris-blue',
                    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-iris-blue focus-visible:ring-offset-2 focus-visible:ring-offset-archive-charcoal rounded-sm',
                    isActive 
                      ? 'text-text-primary border-b-2 border-iris-gold' 
                      : 'text-text-muted border-b-2 border-transparent'
                  )}
                >
                  {item.label}
                </Link>
              </li>
            )
          })}
        </ul>
      </Container>
    </nav>
  )
}

/**
 * Usage Example:
 * 
 * import { ArchiveNav } from '@/components/archive/ArchiveNav'
 * 
 * <ArchiveNav />
 */
