/**
 * Timeline Page
 * 
 * Chronological view of major events
 */

import { Container } from '@/components/layout/Container'
import { Breadcrumb } from '@/components/archive/Breadcrumb'
import { TimelineCard } from '@/components/cards/TimelineCard'
import { timelineEvents } from '@/lib/mock-data'

export default function TimelinePage() {
  return (
    <div className="py-8">
      <Container>
        <Breadcrumb items={[
          { label: 'Archive', href: '/' },
          { label: 'Timeline' }
        ]} />

        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-4">Timeline</h1>
          <p className="text-text-secondary text-lg">
            Chronological record of major events, quests, and battles
          </p>
        </div>

        <div className="max-w-4xl">
          {timelineEvents.map((event) => (
            <TimelineCard
              key={event.id}
              date={event.date}
              title={event.title}
              description={event.description}
              reliability={event.reliability}
              relatedEntries={event.relatedEntries}
            />
          ))}
        </div>
      </Container>
    </div>
  )
}
