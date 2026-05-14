/**
 * Archive Layout
 * 
 * Shared layout for all archive pages
 * Includes header, navigation, and footer
 */

import { ArchiveHeader } from '@/components/archive/ArchiveHeader'
import { ArchiveNav } from '@/components/archive/ArchiveNav'
import { Footer } from '@/components/archive/Footer'

export default function ArchiveLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen flex flex-col">
      <ArchiveHeader />
      <ArchiveNav />
      <main className="flex-1">
        {children}
      </main>
      <Footer />
    </div>
  )
}
