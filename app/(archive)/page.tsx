/**
 * Dashboard Page
 * 
 * Main archive dashboard with featured content and quick navigation
 */

import { Container } from '@/components/layout/Container'
import { Grid } from '@/components/layout/Grid'
import { SearchBar } from '@/components/archive/SearchBar'
import { QuickNav } from '@/components/widgets/QuickNav'
import { CollectionCard } from '@/components/cards/CollectionCard'
import { RecordCard } from '@/components/cards/RecordCard'
import { RadarWidget } from '@/components/widgets/RadarWidget'
import { SystemStatus } from '@/components/widgets/SystemStatus'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card'
import { Divider } from '@/components/ui/Divider'
import { getFeaturedCollections, getRecentRecords } from '@/lib/data'

export default function DashboardPage() {
  const featuredCollections = getFeaturedCollections(3)
  const recentRecords = getRecentRecords(3)

  return (
    <div className="py-8">
      <Container>
        {/* Hero Section */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-iris-gold to-bronze-muted rounded-xl flex items-center justify-center">
            <span className="text-3xl font-bold text-archive-black">IF</span>
          </div>

          <h1 className="text-5xl font-bold mb-4">IRIS FORGE</h1>
          
          <p className="text-text-muted text-lg mb-2">Archive Forge</p>
          <p className="text-text-secondary text-sm mb-6">
            Hephaestus Cabin Engineering Division
          </p>

          <p className="font-handwritten text-bronze-muted text-xl mb-8">
            "Search the archive before the mythics search you."
          </p>

          {/* Search */}
          <div className="max-w-2xl mx-auto">
            <SearchBar />
          </div>
        </div>

        {/* Quick Navigation */}
        <div className="mb-12">
          <h2 className="text-2xl font-semibold mb-6">Quick Access</h2>
          <QuickNav columns={3} />
        </div>

        <Divider className="my-12" />

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Column */}
          <div className="lg:col-span-2 space-y-12">
            {/* Featured Collections */}
            <section>
              <h2 className="text-2xl font-semibold mb-6">Featured Collections</h2>
              <Grid cols={2} gap="lg">
                {featuredCollections.map((collection) => (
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
            </section>

            {/* Recent Records */}
            <section>
              <h2 className="text-2xl font-semibold mb-6">Recent Records</h2>
              <div className="space-y-4">
                {recentRecords.map((record) => (
                  <RecordCard
                    key={record.id}
                    title={record.title}
                    type={record.type}
                    excerpt={record.excerpt}
                    classification={record.classification}
                    href={`/records/${record.slug || record.id}`}
                  />
                ))}
              </div>
            </section>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <RadarWidget
              status="Listening"
              markers={[
                { type: 'friendly-mythic', distance: 40, angle: 45 },
                { type: 'unknown-signature', distance: 70, angle: 180 },
                { type: 'divine-presence', distance: 90, angle: 270 },
              ]}
            />

            <SystemStatus />

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Latest Field Report</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-text-secondary mb-2">
                  <span className="font-medium text-text-primary">Manhattan Patrol</span>
                </p>
                <p className="text-xs text-text-muted mb-3">
                  Unknown Empusa signature detected near Central Park. No engagement. Monitoring continues.
                </p>
                <p className="text-xs text-text-disabled">
                  Reported by: Clarisse La Rue
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </Container>
    </div>
  )
}
