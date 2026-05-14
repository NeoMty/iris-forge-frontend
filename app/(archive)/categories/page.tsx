/**
 * Categories Page
 * 
 * Browse archive by category
 */

import { Container } from '@/components/layout/Container'
import { Grid } from '@/components/layout/Grid'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card'
import { ArchiveLink } from '@/components/ui/ArchiveLink'
import { Breadcrumb } from '@/components/archive/Breadcrumb'
import { ArrowRight, Users, Scroll, MapPin, Swords, BookOpen, Zap } from 'lucide-react'

const categories = [
  {
    title: 'Demigods',
    description: 'Half-blood heroes and children of the gods',
    icon: Users,
    href: '/records?category=demigods',
    count: 24
  },
  {
    title: 'Mythics',
    description: 'Mythological entities and creatures',
    icon: Swords,
    href: '/mythics',
    count: 47
  },
  {
    title: 'Prophecies',
    description: 'Oracular predictions and divine warnings',
    icon: Scroll,
    href: '/prophecies',
    count: 8
  },
  {
    title: 'Locations',
    description: 'Camps, realms, and significant places',
    icon: MapPin,
    href: '/records?category=locations',
    count: 15
  },
  {
    title: 'Artifacts',
    description: 'Weapons, tools, and magical items',
    icon: Zap,
    href: '/records?category=artifacts',
    count: 31
  },
  {
    title: 'Lore',
    description: 'Myths, legends, and historical accounts',
    icon: BookOpen,
    href: '/records?category=lore',
    count: 19
  }
]

export default function CategoriesPage() {
  return (
    <div className="py-8">
      <Container>
        <Breadcrumb items={[
          { label: 'Archive', href: '/' },
          { label: 'Categories' }
        ]} />

        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-4">Categories</h1>
          <p className="text-text-secondary text-lg">
            Browse the archive by subject classification
          </p>
        </div>

        <Grid cols={3} gap="lg">
          {categories.map((category) => {
            const Icon = category.icon

            return (
              <Card key={category.title} interactive>
                <CardHeader>
                  <div className="flex items-start gap-4 mb-2">
                    <div className="p-3 rounded-lg bg-iris-blue/10 text-iris-blue shrink-0">
                      <Icon size={24} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <CardTitle>{category.title}</CardTitle>
                      <CardDescription>{category.description}</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-text-muted">
                      {category.count} {category.count === 1 ? 'entry' : 'entries'}
                    </span>
                    <ArchiveLink href={category.href} icon={<ArrowRight size={14} />}>
                      Browse
                    </ArchiveLink>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </Grid>
      </Container>
    </div>
  )
}
