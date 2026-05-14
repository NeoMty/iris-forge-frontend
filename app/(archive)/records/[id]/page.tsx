/**
 * Record Detail Page
 * 
 * Long-form reading experience for individual records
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
import { getRecordById } from '@/lib/mock-data'
import ReactMarkdown from 'react-markdown'

export default function RecordDetailPage({
  params,
}: {
  params: { id: string }
}) {
  const record = getRecordById(params.id)

  if (!record) {
    notFound()
  }

  return (
    <div className="py-8">
      <Container>
        <Breadcrumb items={[
          { label: 'Archive', href: '/' },
          { label: 'Records', href: '/records' },
          { label: record.title }
        ]} />

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Main Content */}
          <div className="flex-1 min-w-0">
            <EntryHeader
              title={record.title}
              subtitle={record.type}
              classification={record.classification}
              reliability="verified"
            />

            <Divider className="my-8" />

            <EntryContent>
              <ReactMarkdown>{record.content}</ReactMarkdown>
            </EntryContent>

            {record.leoNote && (
              <div className="mt-8 max-w-reading mx-auto">
                <LeoNote content={record.leoNote} />
              </div>
            )}

            {record.relatedRecords && record.relatedRecords.length > 0 && (
              <div className="mt-8 max-w-reading mx-auto">
                <RelatedLinks
                  title="Related Records"
                  links={record.relatedRecords}
                />
              </div>
            )}
          </div>

          {/* Sidebar */}
          <MetadataSidebar metadata={record.metadata} />
        </div>
      </Container>
    </div>
  )
}
