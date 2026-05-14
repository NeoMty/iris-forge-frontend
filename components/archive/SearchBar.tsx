/**
 * SearchBar Component
 * 
 * Purpose: Prominent archive search with clean styling
 * Design: Magnifying glass icon, soft blue focus, accessible
 * Usage: Header search, dashboard search
 */

'use client'

import { Input } from '@/components/ui/Input'
import { Search } from 'lucide-react'
import { InputHTMLAttributes, forwardRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import { cn } from '@/lib/utils'

export interface SearchBarProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  variant?: 'default' | 'compact'
  onSearch?: (query: string) => void
}

export const SearchBar = forwardRef<HTMLInputElement, SearchBarProps>(
  ({ className, variant = 'default', onSearch, placeholder, ...props }, ref) => {
    const router = useRouter()
    const [query, setQuery] = useState('')

    const handleSearch = (searchQuery: string) => {
      const trimmedQuery = searchQuery.trim()
      if (!trimmedQuery) return
      
      if (onSearch) {
        onSearch(trimmedQuery)
      } else {
        // Navigate to search page
        router.push(`/search?q=${encodeURIComponent(trimmedQuery)}`)
      }
    }

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.key === 'Enter') {
        handleSearch(e.currentTarget.value)
      }
    }

    return (
      <div className={cn('w-full', className)}>
        <Input
          ref={ref}
          type="search"
          placeholder={placeholder || "Search records, mythics, prophecies..."}
          icon={<Search size={18} />}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          className={cn(
            variant === 'compact' && 'py-2'
          )}
          aria-label="Search archive"
          {...props}
        />
      </div>
    )
  }
)

SearchBar.displayName = 'SearchBar'

/**
 * Usage Example:
 * 
 * import { SearchBar } from '@/components/archive/SearchBar'
 * 
 * <SearchBar onSearch={(query) => console.log(query)} />
 * <SearchBar variant="compact" placeholder="Quick search..." />
 */
