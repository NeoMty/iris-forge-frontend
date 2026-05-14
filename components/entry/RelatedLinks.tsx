/**
 * RelatedLinks Component
 * 
 * Purpose: Grouped related entry links
 * Design: Soft cyan links, compact list
 * Usage: Entry pages, sidebars
 */

import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card'
import { ArchiveLink } from '@/components/ui/ArchiveLink'
import { ArrowRight } from 'lucide-react'

export interface RelatedLink {
  label: string
  href: string
}

export interface RelatedLinksProps {
  title?: string
  links: RelatedLink[]
}

export function RelatedLinks({ title = 'Related Entries', links }: RelatedLinksProps) {
  if (links.length === 0) return null

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="space-y-2">
          {links.map((link, index) => (
            <li key={index}>
              <ArchiveLink 
                href={link.href}
                icon={<ArrowRight size={14} />}
                className="text-sm"
              >
                {link.label}
              </ArchiveLink>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  )
}

/**
 * Usage Example:
 * 
 * import { RelatedLinks } from '@/components/entry/RelatedLinks'
 * 
 * <RelatedLinks
 *   title="Related Mythics"
 *   links={[
 *     { label: 'Daedalus', href: '/records/daedalus' },
 *     { label: 'The Labyrinth', href: '/records/labyrinth' },
 *     { label: 'Theseus', href: '/records/theseus' },
 *   ]}
 * />
 */
