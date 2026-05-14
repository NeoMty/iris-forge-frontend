/**
 * Mythic Detail Page
 * 
 * Detailed view of a specific mythic entity
 */

import { notFound } from 'next/navigation'
import { Container } from '@/components/layout/Container'
import { Breadcrumb } from '@/components/archive/Breadcrumb'
import { EntryHeader } from '@/components/entry/EntryHeader'
import { EntryContent } from '@/components/entry/EntryContent'
import { MetadataSidebar } from '@/components/entry/MetadataSidebar'
import { RelatedLinks } from '@/components/entry/RelatedLinks'
import { LeoNote } from '@/components/entry/LeoNote'
import { Divider } from '@/components/ui/Divider'
import { getMythicBySlug } from '@/lib/mock-data'
import ReactMarkdown from 'react-markdown'

export default function MythicDetailPage({
  params,
}: {
  params: { slug: string }
}) {
  const mythic = getMythicBySlug(params.slug)

  if (!mythic) {
    notFound()
  }

  const classificationLabels = {
    'friendly-mythic': '✓ Friendly Mythic',
    'unknown-signature': '? Unknown Signature',
    'hostile-mythic': '⚠ Hostile Mythic',
    'divine-presence': '✦ Divine Presence',
  }

  return (
    <div className="py-8">
      <Container>
        <Breadcrumb items={[
          { label: 'Archive', href: '/' },
          { label: 'Mythics', href: '/mythics' },
          { label: mythic.name }
        ]} />

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Main Content */}
          <div className="flex-1 min-w-0">
            <EntryHeader
              title={mythic.name}
              subtitle={mythic.alignment}
              classification={{
                label: classificationLabels[mythic.classification],
                variant: mythic.classification
              }}
              reliability="verified"
            />

            <Divider className="my-8" />

            <EntryContent>
              <ReactMarkdown>{mythic.content}</ReactMarkdown>
            </EntryContent>

            {mythic.leoNote && (
              <div className="mt-8 max-w-reading mx-auto">
                <LeoNote content={mythic.leoNote} />
              </div>
            )}

            {mythic.relatedRecords && mythic.relatedRecords.length > 0 && (
              <div className="mt-8 max-w-reading mx-auto">
                <RelatedLinks
                  title="Related Records"
                  links={mythic.relatedRecords}
                />
              </div>
            )}
          </div>

          {/* Sidebar */}
          <MetadataSidebar metadata={mythic.metadata} />
        </div>
      </Container>
    </div>
  )
}
