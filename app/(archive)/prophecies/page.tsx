/**
 * Prophecies Page
 * 
 * Browse oracular predictions and divine warnings
 */

import { Container } from '@/components/layout/Container'
import { Breadcrumb } from '@/components/archive/Breadcrumb'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { ArchiveLink } from '@/components/ui/ArchiveLink'
import { ArrowRight } from 'lucide-react'
import { prophecies } from '@/lib/mock-data'

export default function PropheciesPage() {
  const reliabilityVariants = {
    verified: 'verified' as const,
    probable: 'default' as const,
    uncertain: 'warning' as const,
  }

  const reliabilityLabels = {
    verified: '✓ Verified by Multiple Sources',
    probable: 'Probable (Corroborated)',
    uncertain: 'Uncertain (Single Source)',
  }

  return (
    <div className="py-8">
      <Container>
        <Breadcrumb items={[
          { label: 'Archive', href: '/' },
          { label: 'Prophecies' }
        ]} />

        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-4">Prophecies</h1>
          <p className="text-text-secondary text-lg mb-4">
            Oracular predictions and divine warnings documented by the archive
          </p>
          <div className="p-4 bg-mythic-hostile/10 border-l-2 border-mythic-hostile rounded-r max-w-3xl">
            <p className="text-sm text-text-secondary">
              <span className="font-semibold text-mythic-hostile">Warning:</span> Prophecies often contain spoilers for major events. Archive reliability labels indicate verification status, not accuracy of prediction.
            </p>
          </div>
        </div>

        <div className="max-w-4xl space-y-6">
          {prophecies.map((prophecy) => (
            <Card key={prophecy.id}>
              <CardHeader>
                <div className="flex items-start justify-between mb-2">
                  <CardTitle>{prophecy.title}</CardTitle>
                  <Badge variant={reliabilityVariants[prophecy.reliability]}>
                    {reliabilityLabels[prophecy.reliability]}
                  </Badge>
                </div>
                <p className="text-sm text-text-muted">Source: {prophecy.source}</p>
              </CardHeader>
              <CardContent>
                <div className="p-4 bg-archive-elevated border-l-2 border-iris-gold rounded-r mb-4">
                  <pre className="font-serif text-text-body whitespace-pre-wrap text-sm leading-relaxed">
                    {prophecy.text}
                  </pre>
                </div>

                {prophecy.relatedEntries && prophecy.relatedEntries.length > 0 && (
                  <div>
                    <p className="text-xs text-text-muted uppercase tracking-wider mb-2">
                      Related Entries:
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {prophecy.relatedEntries.map((entry, index) => (
                        <ArchiveLink
                          key={index}
                          href={entry.href}
                          icon={<ArrowRight size={12} />}
                          className="text-xs"
                        >
                          {entry.label}
                        </ArchiveLink>
                      ))}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </Container>
    </div>
  )
}
