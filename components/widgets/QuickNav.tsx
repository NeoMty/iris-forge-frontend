/**
 * QuickNav Component
 * 
 * Purpose: Dashboard navigation blocks
 * Design: Clean card/grid layout
 * Usage: Dashboard main content
 */

import { Card, CardContent } from '@/components/ui/Card'
import Link from 'next/link'
import { LucideIcon, FolderTree, BookOpen, FileText, Users, Scroll, Clock, Wrench } from 'lucide-react'
import { cn } from '@/lib/utils'

export interface QuickNavItem {
  label: string
  href: string
  icon: LucideIcon
  description?: string
}

const defaultNavItems: QuickNavItem[] = [
  { 
    label: 'Categories', 
    href: '/categories', 
    icon: FolderTree,
    description: 'Browse by subject'
  },
  { 
    label: 'Collections', 
    href: '/collections', 
    icon: BookOpen,
    description: 'Curated record sets'
  },
  { 
    label: 'Records', 
    href: '/records', 
    icon: FileText,
    description: 'All archive entries'
  },
  { 
    label: 'Mythics', 
    href: '/mythics', 
    icon: Users,
    description: 'Mythological entities'
  },
  { 
    label: 'Prophecies', 
    href: '/prophecies', 
    icon: Scroll,
    description: 'Oracular records'
  },
  { 
    label: 'Timeline', 
    href: '/timeline', 
    icon: Clock,
    description: 'Chronological events'
  },
  { 
    label: "Leo's Lab", 
    href: '/leos-lab', 
    icon: Wrench,
    description: 'Experimental features'
  },
]

export interface QuickNavProps {
  items?: QuickNavItem[]
  columns?: 2 | 3 | 4
}

export function QuickNav({ items = defaultNavItems, columns = 3 }: QuickNavProps) {
  const gridCols = {
    2: 'grid-cols-1 md:grid-cols-2',
    3: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4',
  }

  return (
    <div className={cn('grid gap-4', gridCols[columns])}>
      {items.map((item) => {
        const Icon = item.icon

        return (
          <Link key={item.href} href={item.href}>
            <Card 
              interactive
              className="h-full transition-all duration-200 hover:scale-[1.02]"
            >
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="p-2 rounded-lg bg-iris-blue/10 text-iris-blue shrink-0">
                    <Icon size={20} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-text-primary mb-1">
                      {item.label}
                    </h3>
                    {item.description && (
                      <p className="text-sm text-text-muted">
                        {item.description}
                      </p>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          </Link>
        )
      })}
    </div>
  )
}

/**
 * Usage Example:
 * 
 * import { QuickNav } from '@/components/widgets/QuickNav'
 * 
 * <QuickNav columns={3} />
 * 
 * // Custom items
 * <QuickNav
 *   columns={2}
 *   items={[
 *     { label: 'Search', href: '/search', icon: Search },
 *     { label: 'Help', href: '/help', icon: HelpCircle },
 *   ]}
 * />
 */
