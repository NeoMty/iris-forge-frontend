/**
 * SystemStatus Component
 * 
 * Purpose: Clean system status list
 * Design: Includes one Leo-style joke line
 * Usage: Dashboard sidebar
 */

import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card'
import { CheckCircle2, AlertCircle, Activity } from 'lucide-react'

export interface StatusItem {
  label: string
  status: 'stable' | 'active' | 'moderate' | 'warning'
  value?: string
}

export interface SystemStatusProps {
  items?: StatusItem[]
  leoJoke?: string
}

const defaultItems: StatusItem[] = [
  { label: 'Iris Relay', status: 'stable', value: 'Stable' },
  { label: 'Tesserae Core', status: 'stable', value: 'Consecrated' },
  { label: 'Archive Forge', status: 'active', value: 'Indexed' },
  { label: 'Mythic Activity', status: 'moderate', value: 'Moderate' },
]

const statusIcons = {
  stable: CheckCircle2,
  active: Activity,
  moderate: Activity,
  warning: AlertCircle,
}

const statusColors = {
  stable: 'text-mythic-friendly',
  active: 'text-iris-blue',
  moderate: 'text-mythic-unknown',
  warning: 'text-mythic-hostile',
}

export function SystemStatus({ 
  items = defaultItems, 
  leoJoke = "Everything's fire-resistant. Literally tested it." 
}: SystemStatusProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">System Status</CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="space-y-3 mb-4">
          {items.map((item, index) => {
            const Icon = statusIcons[item.status]
            const colorClass = statusColors[item.status]

            return (
              <li key={index} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <Icon size={14} className={colorClass} />
                  <span className="text-text-secondary">{item.label}</span>
                </div>
                <span className="text-text-muted">{item.value}</span>
              </li>
            )
          })}
        </ul>

        {leoJoke && (
          <div className="pt-3 border-t border-archive-divider">
            <p className="text-xs font-handwritten text-bronze-muted italic">
              {leoJoke}
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

/**
 * Usage Example:
 * 
 * import { SystemStatus } from '@/components/widgets/SystemStatus'
 * 
 * <SystemStatus
 *   items={[
 *     { label: 'Iris Relay', status: 'stable', value: 'Stable' },
 *     { label: 'Archive Forge', status: 'active', value: 'Online' },
 *   ]}
 *   leoJoke="If it breaks, I definitely didn't touch it."
 * />
 */
