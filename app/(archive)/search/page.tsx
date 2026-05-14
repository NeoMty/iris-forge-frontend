/**
 * Search Results Page
 * 
 * Display search results with filtering and sorting
 */

'use client'

import { useSearchParams } from 'next/navigation'
import { useMemo, useState } from 'react'
import { Container } from '@/components/layout/Container'
import { Breadcrumb } from '@/components/archive/Breadcrumb'
import { RecordCard } from '@/components/cards/RecordCard'
import { CollectionCard } from '@/components/cards/CollectionCard'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Divider } from '@/components/ui/Divider'
import { Search, Filter } from 'lucide-react'
import { searchArchive } from '@/lib/search/searchEngine'
import { SearchResult } from '@/lib/types'

export default function SearchPage() {
  const searchParams = useSearchParams()
  const query = searchParams.get('q') || ''
  const [selectedType, setSelectedType] = useState<string>('all')
  
  // Perform search
  const searchResults = useMemo(() => {
    if (!query) return { results: [], total: 0, query: '', executionTime: 0 }
    
    const typeFilter = selectedType !== 'all' ? [selectedType as SearchResult['type']] : undefined
    
    return searchArchive({
      query,
      filters: {
        type: typeFilter
      },
      limit: 100
    })
  }, [query, selectedType])
  
  // Group results by type
  const groupedResults = useMemo(() => {
    const groups: Record<string, SearchResult[]> = {
      record: [],
      mythic: [],
      collection: [],
      prophecy: [],
      'timeline-event': []
    }
    
    for (const result of searchResults.results) {
      groups[result.type].push(result)
    }
    
    return groups
  }, [searchResults.results])
  
  const typeLabels: Record<string, string> = {
    record: 'Records',
    mythic: 'Mythics',
    collection: 'Collections',
    prophecy: 'Prophecies',
    'timeline-event': 'Timeline Events'
  }
  
  const typeCounts = useMemo(() => {
    return Object.entries(groupedResults).reduce((acc, [type, results]) => {
      acc[type] = results.length
      return acc
    }, {} as Record<string, number>)
  }, [groupedResults])
  
  if (!query) {
    return (
      <div className="py-8">
        <Container>
          <Breadcrumb items={[
            { label: 'Archive', href: '/' },
            { label: 'Search' }
          ]} />
          
          <div className="text-center py-12">
            <Search size={48} className="mx-auto mb-4 text-text-disabled" />
            <h1 className="text-2xl font-semibold mb-2">Search the Archive</h1>
            <p className="text-text-secondary">
              Enter a search query to find records, mythics, collections, and more
            </p>
          </div>
        </Container>
      </div>
    )
  }
  
  return (
    <div className="py-8">
      <Container>
        <Breadcrumb items={[
          { label: 'Archive', href: '/' },
          { label: 'Search' },
          { label: query }
        ]} />
        
        {/* Search Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">
            Search Results for "{query}"
          </h1>
          <div className="flex items-center gap-4 text-sm text-text-muted">
            <span>{searchResults.total} {searchResults.total === 1 ? 'result' : 'results'} found</span>
            {searchResults.executionTime && (
              <span>({searchResults.executionTime.toFixed(2)}ms)</span>
            )}
          </div>
        </div>
        
        {/* Filters */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <Filter size={16} className="text-text-muted" />
            <span className="text-sm font-medium text-text-secondary">Filter by type:</span>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setSelectedType('all')}
              className={`px-3 py-1.5 rounded-md text-sm transition-colors ${
                selectedType === 'all'
                  ? 'bg-iris-blue text-white'
                  : 'bg-archive-panel text-text-secondary hover:bg-archive-elevated'
              }`}
            >
              All ({searchResults.total})
            </button>
            {Object.entries(typeLabels).map(([type, label]) => {
              const count = typeCounts[type] || 0
              if (count === 0) return null
              
              return (
                <button
                  key={type}
                  onClick={() => setSelectedType(type)}
                  className={`px-3 py-1.5 rounded-md text-sm transition-colors ${
                    selectedType === type
                      ? 'bg-iris-blue text-white'
                      : 'bg-archive-panel text-text-secondary hover:bg-archive-elevated'
                  }`}
                >
                  {label} ({count})
                </button>
              )
            })}
          </div>
        </div>
        
        {/* Results */}
        {searchResults.total === 0 ? (
          <div className="text-center py-12">
            <p className="text-text-secondary mb-2">No results found for "{query}"</p>
            <p className="text-sm text-text-muted">
              Try different keywords or check your spelling
            </p>
          </div>
        ) : (
          <div className="space-y-8">
            {/* Records */}
            {(selectedType === 'all' || selectedType === 'record') && groupedResults.record.length > 0 && (
              <section>
                <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                  Records
                  <Badge variant="default">{groupedResults.record.length}</Badge>
                </h2>
                <div className="space-y-4">
                  {groupedResults.record.map((result) => (
                    <RecordCard
                      key={result.id}
                      title={result.title}
                      type="Record"
                      excerpt={result.excerpt}
                      classification={result.classification}
                      href={result.href}
                    />
                  ))}
                </div>
              </section>
            )}
            
            {/* Mythics */}
            {(selectedType === 'all' || selectedType === 'mythic') && groupedResults.mythic.length > 0 && (
              <section>
                <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                  Mythics
                  <Badge variant="default">{groupedResults.mythic.length}</Badge>
                </h2>
                <div className="space-y-4">
                  {groupedResults.mythic.map((result) => (
                    <RecordCard
                      key={result.id}
                      title={result.title}
                      type="Mythic Entity"
                      excerpt={result.excerpt}
                      classification={result.classification}
                      href={result.href}
                    />
                  ))}
                </div>
              </section>
            )}
            
            {/* Collections */}
            {(selectedType === 'all' || selectedType === 'collection') && groupedResults.collection.length > 0 && (
              <section>
                <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                  Collections
                  <Badge variant="default">{groupedResults.collection.length}</Badge>
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {groupedResults.collection.map((result) => (
                    <Card key={result.id} interactive>
                      <CardHeader>
                        <CardTitle className="text-base">{result.title}</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-text-secondary mb-3">{result.excerpt}</p>
                        <a
                          href={result.href}
                          className="text-sm text-iris-blue hover:underline"
                        >
                          View Collection →
                        </a>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </section>
            )}
            
            {/* Prophecies */}
            {(selectedType === 'all' || selectedType === 'prophecy') && groupedResults.prophecy.length > 0 && (
              <section>
                <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                  Prophecies
                  <Badge variant="default">{groupedResults.prophecy.length}</Badge>
                </h2>
                <div className="space-y-4">
                  {groupedResults.prophecy.map((result) => (
                    <Card key={result.id}>
                      <CardHeader>
                        <CardTitle className="text-base">{result.title}</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-text-secondary font-serif italic">
                          {result.excerpt}
                        </p>
                        <a
                          href={result.href}
                          className="text-sm text-iris-blue hover:underline mt-3 inline-block"
                        >
                          View Full Prophecy →
                        </a>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </section>
            )}
            
            {/* Timeline Events */}
            {(selectedType === 'all' || selectedType === 'timeline-event') && groupedResults['timeline-event'].length > 0 && (
              <section>
                <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                  Timeline Events
                  <Badge variant="default">{groupedResults['timeline-event'].length}</Badge>
                </h2>
                <div className="space-y-4">
                  {groupedResults['timeline-event'].map((result) => (
                    <Card key={result.id}>
                      <CardHeader>
                        <CardTitle className="text-base">{result.title}</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-text-secondary">{result.excerpt}</p>
                        <a
                          href={result.href}
                          className="text-sm text-iris-blue hover:underline mt-3 inline-block"
                        >
                          View on Timeline →
                        </a>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </section>
            )}
          </div>
        )}
      </Container>
    </div>
  )
}
