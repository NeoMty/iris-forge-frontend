/**
 * Search API Route
 * 
 * Handles archive search requests
 * Currently uses mock data, ready for database integration
 */

import { NextRequest, NextResponse } from 'next/server'
import { searchArchive } from '@/lib/search/searchEngine'
import { SearchQuery } from '@/lib/types'

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const query = searchParams.get('q') || ''
    const type = searchParams.get('type')
    const tags = searchParams.get('tags')
    const classification = searchParams.get('classification')
    const reliability = searchParams.get('reliability')
    const sort = searchParams.get('sort') as SearchQuery['sort'] || 'relevance'
    const limit = parseInt(searchParams.get('limit') || '50')
    const offset = parseInt(searchParams.get('offset') || '0')
    
    if (!query) {
      return NextResponse.json(
        { error: 'Query parameter is required' },
        { status: 400 }
      )
    }
    
    // Build search query
    const searchQuery: SearchQuery = {
      query,
      filters: {
        type: type ? type.split(',') as any : undefined,
        tags: tags ? tags.split(',') : undefined,
        classification: classification ? classification.split(',') as any : undefined,
        reliability: reliability ? reliability.split(',') as any : undefined
      },
      sort,
      limit,
      offset
    }
    
    // Perform search
    const results = searchArchive(searchQuery)
    
    return NextResponse.json(results)
  } catch (error) {
    console.error('Search API error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

/**
 * Future Database Integration:
 * 
 * Replace searchArchive() with database queries:
 * 
 * 1. PostgreSQL with Prisma:
 *    const results = await prisma.record.findMany({
 *      where: {
 *        OR: [
 *          { title: { contains: query, mode: 'insensitive' } },
 *          { content: { contains: query, mode: 'insensitive' } }
 *        ]
 *      }
 *    })
 * 
 * 2. ElasticSearch/MeiliSearch:
 *    const results = await searchClient.search(query, {
 *      filters: filters,
 *      sort: [sort]
 *    })
 * 
 * 3. Supabase:
 *    const { data } = await supabase
 *      .from('records')
 *      .select('*')
 *      .textSearch('fts', query)
 */
