/**
 * LeoNote Component
 * 
 * Purpose: Subtle handwritten Leo annotation
 * Design: Not visually louder than main content, collapsible
 * Usage: Entry pages for Leo's commentary
 */

'use client'

import { Card, CardContent } from '@/components/ui/Card'
import { ChevronDown, ChevronUp } from 'lucide-react'
import { useState } from 'react'
import { cn } from '@/lib/utils'

export interface LeoNoteProps {
  content: string
  defaultOpen?: boolean
}

export function LeoNote({ content, defaultOpen = true }: LeoNoteProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen)

  return (
    <Card className="bg-iris-gold/5 border-l-2 border-bronze-muted border-t-0 border-r-0 border-b-0">
      <CardContent className="p-4">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center justify-between w-full text-left mb-2 group"
          aria-expanded={isOpen}
        >
          <span className="text-sm font-handwritten text-bronze-muted font-semibold">
            Leo's Note
          </span>
          <span className="text-bronze-muted group-hover:text-iris-gold transition-colors">
            {isOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </span>
        </button>

        <div
          className={cn(
            'overflow-hidden transition-all duration-200',
            isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
          )}
        >
          <p className="text-sm text-text-body leading-relaxed">
            {content}
          </p>
        </div>
      </CardContent>
    </Card>
  )
}

/**
 * Usage Example:
 * 
 * import { LeoNote } from '@/components/entry/LeoNote'
 * 
 * <LeoNote
 *   content="Asterion is actually pretty chill once you get to know him. He helped us navigate the Labyrinth and didn't try to kill us even once. That's like, friendship material in the demigod world."
 *   defaultOpen={true}
 * />
 */
