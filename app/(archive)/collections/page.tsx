/**
 * Collections Page
 * 
 * Browse all curated collections
 */

import { Container } from '@/components/layout/Container'
import { Grid } from '@/components/layout/Grid'
import { Breadcrumb } from '@/components/archive/Breadcrumb'
import { CollectionCard } from '@/components/cards/CollectionCard'
import { SearchBar } from '@/components/archive/SearchBar'
import { collections } from '@/lib/mock-data'

export default function CollectionsPage() {
  return (
    <div className="py-8">
      <Container>
        <Breadcrumb items={[
          { label: 'Archive', href: '/' },
          { label: 'Collections' }
        ]} />

        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-4">Collections</h1>
          <p className="text-text-secondary text-lg mb-6">
            Curated sets of related records organized by theme, event, or affiliation
          </p>

          <div className="max-w-2xl">
            <SearchBar placeholder="Search collections..." variant="compact" />
          </div>
        </div>

        <Grid cols={3} gap="lg">
          {collections.map((collection) => (
            <CollectionCard
              key={collection.slug}
              title={collection.title}
              description={collection.description}
              entryCount={collection.entryCount}
              spoilerLevel={collection.spoilerLevel}
              href={`/collections/${collection.slug}`}
              badge={collection.badge}
              leoNote={collection.leoNote}
            />
          ))}
        </Grid>
      </Container>
    </div>
  )
}
