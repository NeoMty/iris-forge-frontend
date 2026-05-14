/**
 * Mythics Page
 * 
 * Browse mythological entities by classification
 */

import { Container } from '@/components/layout/Container'
import { Grid } from '@/components/layout/Grid'
import { Breadcrumb } from '@/components/archive/Breadcrumb'
import { MythicCard } from '@/components/cards/MythicCard'
import { SearchBar } from '@/components/archive/SearchBar'
import { Divider } from '@/components/ui/Divider'
import { mythics } from '@/lib/mock-data'

export default function MythicsPage() {
  const friendlyMythics = mythics.filter(m => m.classification === 'friendly-mythic')
  const unknownSignatures = mythics.filter(m => m.classification === 'unknown-signature')
  const hostileMythics = mythics.filter(m => m.classification === 'hostile-mythic')

  return (
    <div className="py-8">
      <Container>
        <Breadcrumb items={[
          { label: 'Archive', href: '/' },
          { label: 'Mythics' }
        ]} />

        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-4">Mythic Entities</h1>
          <p className="text-text-secondary text-lg mb-4">
            Documented mythological beings, classified by observed behavior and threat assessment
          </p>
          <p className="text-sm text-text-muted mb-6">
            Classifications are based on field reports and verified encounters. Not all mythics are hostile.
          </p>

          <div className="max-w-2xl">
            <SearchBar placeholder="Search mythics..." variant="compact" />
          </div>
        </div>

        {/* Friendly Mythics */}
        {friendlyMythics.length > 0 && (
          <section className="mb-12">
            <h2 className="text-2xl font-semibold mb-6">Friendly Mythics</h2>
            <p className="text-text-secondary mb-6">
              Mythics verified as non-hostile or actively allied with demigods
            </p>
            <Grid cols={3} gap="lg">
              {friendlyMythics.map((mythic) => (
                <MythicCard
                  key={mythic.slug}
                  name={mythic.name}
                  classification={mythic.classification}
                  alignment={mythic.alignment}
                  location={mythic.location}
                  threatPotential={mythic.threatPotential}
                  href={`/mythics/${mythic.slug}`}
                />
              ))}
            </Grid>
          </section>
        )}

        <Divider className="my-12" />

        {/* Unknown Signatures */}
        {unknownSignatures.length > 0 && (
          <section className="mb-12">
            <h2 className="text-2xl font-semibold mb-6">Unknown Signatures</h2>
            <p className="text-text-secondary mb-6">
              Mythics with unconfirmed intentions or insufficient data
            </p>
            <Grid cols={3} gap="lg">
              {unknownSignatures.map((mythic) => (
                <MythicCard
                  key={mythic.slug}
                  name={mythic.name}
                  classification={mythic.classification}
                  alignment={mythic.alignment}
                  location={mythic.location}
                  threatPotential={mythic.threatPotential}
                  href={`/mythics/${mythic.slug}`}
                />
              ))}
            </Grid>
          </section>
        )}

        <Divider className="my-12" />

        {/* Hostile Mythics */}
        {hostileMythics.length > 0 && (
          <section>
            <h2 className="text-2xl font-semibold mb-6">Hostile Mythics</h2>
            <p className="text-text-secondary mb-6">
              Mythics confirmed as dangerous to demigods and mortals
            </p>
            <Grid cols={3} gap="lg">
              {hostileMythics.map((mythic) => (
                <MythicCard
                  key={mythic.slug}
                  name={mythic.name}
                  classification={mythic.classification}
                  alignment={mythic.alignment}
                  location={mythic.location}
                  threatPotential={mythic.threatPotential}
                  href={`/mythics/${mythic.slug}`}
                />
              ))}
            </Grid>
          </section>
        )}
      </Container>
    </div>
  )
}
