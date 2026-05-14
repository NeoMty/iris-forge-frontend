/**
 * Data Quality Dashboard
 * 
 * Monitor archive data quality and completeness
 */

'use client'

import { useMemo } from 'react'
import { Container } from '@/components/layout/Container'
import { Breadcrumb } from '@/components/archive/Breadcrumb'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { records } from '@/lib/data/records'
import { mythics } from '@/lib/data/mythics'
import { collections } from '@/lib/data/collections'
import { prophecies } from '@/lib/data/prophecies'
import { timelineEvents } from '@/lib/data/timeline'
import { validateEntry, checkDuplicateSlugs } from '@/lib/authoring/validateEntry'
import { Database, AlertCircle, CheckCircle, AlertTriangle } from 'lucide-react'

export default function DataQualityPage() {
  // Calculate statistics
  const stats = useMemo(() => {
    const totalRecords = records.length
    const totalMythics = mythics.length
    const totalCollections = collections.length
    const totalProphecies = prophecies.length
    const totalTimelineEvents = timelineEvents.length
    const totalEntries = totalRecords + totalMythics + totalCollections + totalProphecies + totalTimelineEvents

    // Validate all records
    const recordValidation = records.map(r => ({
      id: r.id,
      title: r.title,
      validation: validateEntry(r, 'record')
    }))

    // Validate all mythics
    const mythicValidation = mythics.map(m => ({
      id: m.id,
      title: m.name,
      validation: validateEntry(m, 'mythic')
    }))

    // Check for duplicate slugs
    const allEntries = [
      ...records.map(r => ({ slug: r.slug, title: r.title })),
      ...mythics.map(m => ({ slug: m.slug, title: m.name })),
      ...collections.map(c => ({ slug: c.slug, title: c.title }))
    ]
    const duplicateSlugs = checkDuplicateSlugs(allEntries)

    // Count issues
    const recordsWithErrors = recordValidation.filter(r => !r.validation.valid).length
    const recordsWithWarnings = recordValidation.filter(r => r.validation.warnings.length > 0).length
    const mythicsWithErrors = mythicValidation.filter(m => !m.validation.valid).length
    const mythicsWithWarnings = mythicValidation.filter(m => m.validation.warnings.length > 0).length

    // Tag coverage
    const recordsWithoutTags = records.filter(r => !r.tags || r.tags.length === 0).length
    const mythicsWithoutTags = mythics.filter(m => !m.tags || m.tags.length === 0).length

    // Relationship coverage
    const recordsWithoutRelations = records.filter(r => !r.relatedEntries || r.relatedEntries.length === 0).length

    // Archive reliability
    const recordsWithoutReliability = records.filter(r => !r.archiveReliability).length
    const mythicsWithoutReliability = mythics.filter(m => !m.archiveReliability).length

    return {
      totalEntries,
      totalRecords,
      totalMythics,
      totalCollections,
      totalProphecies,
      totalTimelineEvents,
      recordsWithErrors,
      recordsWithWarnings,
      mythicsWithErrors,
      mythicsWithWarnings,
      duplicateSlugs: duplicateSlugs.length,
      recordsWithoutTags,
      mythicsWithoutTags,
      recordsWithoutRelations,
      recordsWithoutReliability,
      mythicsWithoutReliability,
      recordValidation,
      mythicValidation
    }
  }, [])

  const getStatusColor = (count: number) => {
    if (count === 0) return 'text-mythic-friendly'
    if (count < 3) return 'text-iris-gold'
    return 'text-mythic-hostile'
  }

  const getStatusIcon = (count: number) => {
    if (count === 0) return <CheckCircle size={18} className="text-mythic-friendly" />
    if (count < 3) return <AlertTriangle size={18} className="text-iris-gold" />
    return <AlertCircle size={18} className="text-mythic-hostile" />
  }

  return (
    <div className="py-8">
      <Container>
        <Breadcrumb items={[
          { label: 'Archive', href: '/' },
          { label: "Leo's Lab", href: '/leos-lab' },
          { label: 'Data Quality' }
        ]} />

        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 rounded-lg bg-bronze-muted/20 flex items-center justify-center">
              <Database size={24} className="text-bronze-muted" />
            </div>
            <div>
              <h1 className="text-3xl font-bold">Data Quality Dashboard</h1>
              <p className="text-text-secondary">
                Archive health monitoring and validation status
              </p>
            </div>
          </div>
        </div>

        {/* Overview Stats */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
          <Card>
            <CardContent className="pt-6 text-center">
              <p className="text-3xl font-bold text-iris-blue">{stats.totalEntries}</p>
              <p className="text-sm text-text-muted mt-1">Total Entries</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6 text-center">
              <p className="text-3xl font-bold">{stats.totalRecords}</p>
              <p className="text-sm text-text-muted mt-1">Records</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6 text-center">
              <p className="text-3xl font-bold">{stats.totalMythics}</p>
              <p className="text-sm text-text-muted mt-1">Mythics</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6 text-center">
              <p className="text-3xl font-bold">{stats.totalCollections}</p>
              <p className="text-sm text-text-muted mt-1">Collections</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6 text-center">
              <p className="text-3xl font-bold">{stats.totalProphecies}</p>
              <p className="text-sm text-text-muted mt-1">Prophecies</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6 text-center">
              <p className="text-3xl font-bold">{stats.totalTimelineEvents}</p>
              <p className="text-sm text-text-muted mt-1">Timeline Events</p>
            </CardContent>
          </Card>
        </div>

        {/* Quality Metrics */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Validation Issues */}
          <Card>
            <CardHeader>
              <CardTitle>Validation Issues</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between p-3 rounded-md bg-archive-panel">
                <div className="flex items-center gap-3">
                  {getStatusIcon(stats.recordsWithErrors)}
                  <span className="text-sm">Records with errors</span>
                </div>
                <Badge variant={stats.recordsWithErrors === 0 ? 'verified' : 'warning'}>
                  {stats.recordsWithErrors}
                </Badge>
              </div>

              <div className="flex items-center justify-between p-3 rounded-md bg-archive-panel">
                <div className="flex items-center gap-3">
                  {getStatusIcon(stats.recordsWithWarnings)}
                  <span className="text-sm">Records with warnings</span>
                </div>
                <Badge variant={stats.recordsWithWarnings === 0 ? 'verified' : 'default'}>
                  {stats.recordsWithWarnings}
                </Badge>
              </div>

              <div className="flex items-center justify-between p-3 rounded-md bg-archive-panel">
                <div className="flex items-center gap-3">
                  {getStatusIcon(stats.mythicsWithErrors)}
                  <span className="text-sm">Mythics with errors</span>
                </div>
                <Badge variant={stats.mythicsWithErrors === 0 ? 'verified' : 'warning'}>
                  {stats.mythicsWithErrors}
                </Badge>
              </div>

              <div className="flex items-center justify-between p-3 rounded-md bg-archive-panel">
                <div className="flex items-center gap-3">
                  {getStatusIcon(stats.duplicateSlugs)}
                  <span className="text-sm">Duplicate slugs</span>
                </div>
                <Badge variant={stats.duplicateSlugs === 0 ? 'verified' : 'warning'}>
                  {stats.duplicateSlugs}
                </Badge>
              </div>
            </CardContent>
          </Card>

          {/* Completeness Metrics */}
          <Card>
            <CardHeader>
              <CardTitle>Completeness Metrics</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between p-3 rounded-md bg-archive-panel">
                <div className="flex items-center gap-3">
                  {getStatusIcon(stats.recordsWithoutTags)}
                  <span className="text-sm">Records without tags</span>
                </div>
                <Badge variant={stats.recordsWithoutTags === 0 ? 'verified' : 'default'}>
                  {stats.recordsWithoutTags}
                </Badge>
              </div>

              <div className="flex items-center justify-between p-3 rounded-md bg-archive-panel">
                <div className="flex items-center gap-3">
                  {getStatusIcon(stats.mythicsWithoutTags)}
                  <span className="text-sm">Mythics without tags</span>
                </div>
                <Badge variant={stats.mythicsWithoutTags === 0 ? 'verified' : 'default'}>
                  {stats.mythicsWithoutTags}
                </Badge>
              </div>

              <div className="flex items-center justify-between p-3 rounded-md bg-archive-panel">
                <div className="flex items-center gap-3">
                  {getStatusIcon(stats.recordsWithoutRelations)}
                  <span className="text-sm">Records without relationships</span>
                </div>
                <Badge variant={stats.recordsWithoutRelations === 0 ? 'verified' : 'default'}>
                  {stats.recordsWithoutRelations}
                </Badge>
              </div>

              <div className="flex items-center justify-between p-3 rounded-md bg-archive-panel">
                <div className="flex items-center gap-3">
                  {getStatusIcon(stats.recordsWithoutReliability + stats.mythicsWithoutReliability)}
                  <span className="text-sm">Entries without reliability</span>
                </div>
                <Badge variant={stats.recordsWithoutReliability + stats.mythicsWithoutReliability === 0 ? 'verified' : 'warning'}>
                  {stats.recordsWithoutReliability + stats.mythicsWithoutReliability}
                </Badge>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Overall Health */}
        <Card>
          <CardHeader>
            <CardTitle>Overall Archive Health</CardTitle>
          </CardHeader>
          <CardContent>
            {stats.recordsWithErrors === 0 && stats.mythicsWithErrors === 0 && stats.duplicateSlugs === 0 ? (
              <div className="flex items-center gap-3 text-mythic-friendly p-4 rounded-md bg-mythic-friendly/10 border border-mythic-friendly/20">
                <CheckCircle size={24} />
                <div>
                  <p className="font-semibold">Archive is healthy</p>
                  <p className="text-sm text-text-secondary">
                    No blocking errors detected. {stats.recordsWithWarnings + stats.mythicsWithWarnings > 0 && `${stats.recordsWithWarnings + stats.mythicsWithWarnings} warnings to review.`}
                  </p>
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-3 text-mythic-hostile p-4 rounded-md bg-mythic-hostile/10 border border-mythic-hostile/20">
                <AlertCircle size={24} />
                <div>
                  <p className="font-semibold">Issues detected</p>
                  <p className="text-sm text-text-secondary">
                    {stats.recordsWithErrors + stats.mythicsWithErrors} entries with errors, {stats.duplicateSlugs} duplicate slugs
                  </p>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Leo's Note */}
        <Card className="mt-8 bg-bronze-muted/5 border-bronze-muted/20">
          <CardContent className="pt-6">
            <p className="text-sm text-bronze-muted font-handwritten italic">
              &quot;Data quality matters. Clean data means the search works better, relationships make sense, and the whole archive is more useful. Plus, it makes my job easier when I'm trying to find something.&quot; — Leo
            </p>
          </CardContent>
        </Card>
      </Container>
    </div>
  )
}
