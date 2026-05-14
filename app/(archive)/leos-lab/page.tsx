/**
 * Leo's Lab Page
 * 
 * Experimental features and Leo's engineering notes
 */

import { Container } from '@/components/layout/Container'
import { Grid } from '@/components/layout/Grid'
import { Breadcrumb } from '@/components/archive/Breadcrumb'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { ArchiveLink } from '@/components/ui/ArchiveLink'
import { Wrench, Flame, Cog, AlertTriangle, Zap, Rocket, FileText, Database } from 'lucide-react'

const labEntries = [
  {
    title: 'Authoring Sandbox',
    description: 'Experimental entry creation and validation tools',
    icon: FileText,
    status: 'active',
    href: '/leos-lab/authoring'
  },
  {
    title: 'Data Quality Dashboard',
    description: 'Archive health monitoring and validation status',
    icon: Database,
    status: 'active',
    href: '/leos-lab/data-quality'
  },
  {
    title: 'Argo II Systems',
    description: 'Ship schematics, engine diagnostics, and maintenance logs',
    icon: Rocket,
    status: 'archived',
    href: '/records/argo-ii'
  },
  {
    title: 'Festus Diagnostics',
    description: 'Bronze dragon systems analysis and behavioral patterns',
    icon: Flame,
    status: 'active',
    href: '/records/festus'
  },
  {
    title: 'Bunker 9 Inventory',
    description: 'Catalogued weapons, tools, and experimental devices',
    icon: Wrench,
    status: 'in-progress',
    href: '/records/bunker-9'
  },
  {
    title: 'Archimedes Sphere',
    description: 'Notes on the sphere before its destruction',
    icon: Cog,
    status: 'archived',
    href: '/records/archimedes-sphere'
  }
]

export default function LeosLabPage() {
  const statusVariants = {
    active: 'verified' as const,
    'in-progress': 'default' as const,
    archived: 'default' as const,
    experimental: 'warning' as const,
  }

  const statusLabels = {
    active: 'Active',
    'in-progress': 'In Progress',
    archived: 'Archived',
    experimental: '⚠ Experimental',
  }

  return (
    <div className="py-8">
      <Container>
        <Breadcrumb items={[
          { label: 'Archive', href: '/' },
          { label: "Leo's Lab" }
        ]} />

        <div className="mb-8">
          <div className="flex items-start gap-4 mb-4">
            <div className="p-3 rounded-lg bg-iris-gold/20 text-iris-gold">
              <Wrench size={32} />
            </div>
            <div>
              <h1 className="text-4xl font-bold mb-2">Leo's Lab</h1>
              <p className="text-text-secondary text-lg">
                Experimental features, engineering notes, and invention logs
              </p>
            </div>
          </div>

          <div className="p-4 bg-iris-gold/5 border-l-2 border-bronze-muted rounded-r max-w-3xl">
            <p className="text-sm font-handwritten text-bronze-muted">
              "Welcome to my workshop. Everything here is either brilliant, dangerous, or both. Probably both. If something starts smoking, that's normal. If it starts glowing, run."
            </p>
            <p className="text-xs text-text-muted mt-2">— Leo Valdez, Supreme Commander of the Argo II</p>
          </div>
        </div>

        <Grid cols={3} gap="lg">
          {labEntries.map((entry) => {
            const Icon = entry.icon

            return (
              <Card key={entry.title} interactive>
                <CardHeader>
                  <div className="flex items-start gap-3 mb-2">
                    <div className="p-2 rounded-lg bg-bronze-muted/10 text-bronze-muted shrink-0">
                      <Icon size={20} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2 mb-1">
                        <CardTitle className="text-base">{entry.title}</CardTitle>
                        <Badge variant={statusVariants[entry.status as keyof typeof statusVariants]} className="shrink-0 text-xs">
                          {statusLabels[entry.status as keyof typeof statusLabels]}
                        </Badge>
                      </div>
                      <CardDescription className="text-sm">{entry.description}</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <ArchiveLink href={entry.href} className="text-sm">
                    View Details
                  </ArchiveLink>
                </CardContent>
              </Card>
            )
          })}
        </Grid>

        <div className="mt-12 p-6 bg-archive-panel border border-archive-divider rounded-archive max-w-3xl">
          <div className="flex items-start gap-3">
            <Zap size={20} className="text-iris-gold shrink-0 mt-1" />
            <div>
              <h3 className="font-semibold text-text-primary mb-2">Safety Notice</h3>
              <p className="text-sm text-text-secondary mb-2">
                Experimental devices and prototypes should only be handled by trained Hephaestus cabin members. Unauthorized use may result in:
              </p>
              <ul className="text-sm text-text-muted space-y-1 ml-4">
                <li>• Unexpected combustion</li>
                <li>• Temporal displacement</li>
                <li>• Accidental summoning of mechanical dragons</li>
                <li>• Spontaneous bronze transformation</li>
              </ul>
              <p className="text-xs text-text-disabled mt-3 font-handwritten">
                "I'm not responsible if you ignore this warning. I mean, I am responsible for building the thing, but not for you being dumb enough to touch it." — Leo
              </p>
            </div>
          </div>
        </div>
      </Container>
    </div>
  )
}
