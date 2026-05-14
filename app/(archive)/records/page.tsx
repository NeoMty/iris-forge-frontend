/**
 * Records Page
 * 
 * Browse all archive records
 */

import { Container } from '@/components/layout/Container'
import { Breadcrumb } from '@/components/archive/Breadcrumb'
import { SearchBar } from '@/components/archive/SearchBar'
import { RecordCard } from '@/components/cards/RecordCard'
import { records } from '@/lib/mock-data'

export default function RecordsPage() {
  return (
    <div className="py-8">
      <Container>
        <Breadcrumb items={[
          { label: 'Archive', href: '/' },
          { label: 'Records' }
        ]} />

        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-4">Records</h1>
          <p className="text-text-secondary text-lg mb-6">
            All archived entries, reports, and documented entities
          </p>

          <div className="max-w-2xl">
            <SearchBar placeholder="Search records..." variant="compact" />
          </div>
        </div>

        <div className="max-w-4xl space-y-4">
          {records.map((record) => (
            <RecordCard
              key={record.id}
              title={record.title}
              type={record.type}
              excerpt={record.excerpt}
              classification={record.classification}
              collection={record.collectionSlug}
              href={`/records/${record.id}`}
            />
          ))}
        </div>
      </Container>
    </div>
  )
}
