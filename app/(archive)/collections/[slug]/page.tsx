/**
 * Collection Detail Page
 * 
 * Display a specific collection and its records
 */

import { notFound } from 'next/navigation'
import { Container } from '@/components/layout/Container'
import { Breadcrumb } from '@/components/archive/Breadcrumb'
import { RecordCard } from '@/components/cards/RecordCard'
import { LeoNote } from '@/components/entry/LeoNote'
import { Badge } from '@/components/ui/Badge'
import { Chip } from '@/components/ui/Chip'
import { Divider } from '@/components/ui/Divider'
import { FileText } from 'lucide-react'
import { getCollectionBySlug, getRecordsByCollection } from '@/lib/mock-data'

export default function CollectionDetailPage({
  params,
}: {
  params: { slug: string }
}) {
  const collection = getCollectionBySlug(params.slug)

  if (!collection) {
    notFound()
  }

  const collectionRecords = getRecordsByCollection(params.slug)

  const spoilerLabels = {
    low: 'Spoiler: Low',
    medium: 'Spoiler: Medium',
    high: 'Spoiler: High',
  }

  return (
    <div className="py-8">
      <Container>
        <Breadcrumb items={[
          { label: 'Archive', href: '/' },
          { label: 'Collections', href: '/collections' },
          { label: collection.title }
        ]} />

        {/* Collection Header */}
        <div className="mb-8">
          <div className="flex flex-wrap items-start gap-3 mb-4">
            {collection.badge && (
              <Badge variant={collection.badge.variant}>
                {collection.badge.label}
              </Badge>
            )}
            <Chip variant="muted">{spoilerLabels[collection.spoilerLevel]}</Chip>
          </div>

          <h1 className="text-4xl font-bold mb-4">{collection.title}</h1>
          <p className="text-text-secondary text-lg mb-4">
            {collection.description}
          </p>

          <div className="flex items-center gap-2 text-text-muted">
            <FileText size={16} />
            <span className="text-sm">
              {collection.entryCount} {collection.entryCount === 1 ? 'entry' : 'entries'}
            </span>
          </div>
        </div>

        {collection.leoNote && (
          <div className="mb-8 max-w-3xl">
            <LeoNote content={collection.leoNote} />
          </div>
        )}

        <Divider className="my-8" />

        {/* Records List */}
        <div className="max-w-4xl">
          <h2 className="text-2xl font-semibold mb-6">Entries</h2>
          
          {collectionRecords.length > 0 ? (
            <div className="space-y-4">
              {collectionRecords.map((record) => (
                <RecordCard
                  key={record.id}
                  title={record.title}
                  type={record.type}
                  excerpt={record.excerpt}
                  classification={record.classification}
                  href={`/records/${record.id}`}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-12 text-text-muted">
              <p>No records found in this collection.</p>
              <p className="text-sm mt-2">Records are being catalogued.</p>
            </div>
          )}
        </div>
      </Container>
    </div>
  )
}
