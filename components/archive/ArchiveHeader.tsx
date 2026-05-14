/**
 * ArchiveHeader Component
 * 
 * Purpose: Clean archive header with wordmark, search, and status
 * Design: Minimal, Ishtar-inspired, not a fantasy game menu
 * Usage: Global header for all archive pages
 */

'use client'

import { Container } from '@/components/layout/Container'
import { SearchBar } from './SearchBar'
import Link from 'next/link'

export function ArchiveHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-archive-divider bg-archive-black/95 backdrop-blur-sm">
      <Container>
        <div className="flex items-center justify-between py-4">
          {/* Logo and Wordmark */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 bg-gradient-to-br from-iris-gold to-bronze-muted rounded-lg flex items-center justify-center transition-transform group-hover:scale-105">
              <span className="text-lg font-bold text-archive-black">IF</span>
            </div>
            <div className="hidden sm:block">
              <div className="text-lg font-bold text-text-primary tracking-tight">
                IRIS FORGE
              </div>
              <div className="text-xs text-text-muted">
                Archive Forge
              </div>
            </div>
          </Link>

          {/* Search */}
          <div className="flex-1 max-w-md mx-4 hidden md:block">
            <SearchBar variant="compact" />
          </div>

          {/* Status Indicator */}
          <div className="hidden lg:flex items-center gap-2 text-xs text-text-muted">
            <div className="w-2 h-2 rounded-full bg-mythic-friendly animate-pulse-gentle"></div>
            <span>Iris Relay Active</span>
          </div>
        </div>

        {/* Mobile Search */}
        <div className="pb-4 md:hidden">
          <SearchBar variant="compact" />
        </div>
      </Container>
    </header>
  )
}

/**
 * Usage Example:
 * 
 * import { ArchiveHeader } from '@/components/archive/ArchiveHeader'
 * 
 * <ArchiveHeader />
 */
