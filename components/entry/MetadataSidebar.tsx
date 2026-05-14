/**
 * MetadataSidebar Component
 * 
 * Purpose: Sticky metadata card for entry pages
 * Design: Clean, organized, uses Sidebar layout
 * Usage: Entry page sidebar
 */

import { Sidebar } from '@/components/layout/Sidebar'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card'
import { Divider } from '@/components/ui/Divider'

export interface MetadataItem {
  label: string
  value: string | string[]
}

export interface MetadataSidebarProps {
  metadata: MetadataItem[]
}

export function MetadataSidebar({ metadata }: MetadataSidebarProps) {
  return (
    <Sidebar>
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Metadata</CardTitle>
        </CardHeader>
        <CardContent>
          <dl className="space-y-4">
            {metadata.map((item, index) => (
              <div key={index}>
                <dt className="text-xs font-semibold text-text-muted uppercase tracking-wider mb-1">
                  {item.label}
                </dt>
                <dd className="text-sm text-text-body">
                  {Array.isArray(item.value) ? (
                    <ul className="space-y-1">
                      {item.value.map((val, i) => (
                        <li key={i}>{val}</li>
                      ))}
                    </ul>
                  ) : (
                    item.value
                  )}
                </dd>
                {index < metadata.length - 1 && <Divider className="mt-4" />}
              </div>
            ))}
          </dl>
        </CardContent>
      </Card>
    </Sidebar>
  )
}

/**
 * Usage Example:
 * 
 * import { MetadataSidebar } from '@/components/entry/MetadataSidebar'
 * 
 * <MetadataSidebar
 *   metadata={[
 *     { label: 'Classification', value: 'Friendly Mythic' },
 *     { label: 'Affiliation', value: 'Independent' },
 *     { label: 'Location', value: 'Labyrinth (Various Entrances)' },
 *     { label: 'First Recorded', value: 'Ancient Greece' },
 *     { label: 'Related Collections', value: ['Friendly Mythics', 'Labyrinth Entities'] },
 *   ]}
 * />
 */
