/**
 * RadarWidget Component
 * 
 * Purpose: Compact dashboard radar widget (NOT full page)
 * Design: Small circular scanner, 3-5 markers max, subtle animation
 * Usage: Dashboard sidebar
 */

'use client'

import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card'
import { motion } from 'framer-motion'

export interface RadarMarker {
  type: 'friendly-mythic' | 'unknown-signature' | 'hostile-mythic' | 'divine-presence' | 'primordial'
  distance: number // 0-100 (percentage from center)
  angle: number // 0-360 degrees
}

export interface RadarWidgetProps {
  markers?: RadarMarker[]
  status?: string
}

const markerColors = {
  'friendly-mythic': '#76C7A0',
  'unknown-signature': '#C0A15A',
  'hostile-mythic': '#C76B63',
  'divine-presence': '#A98BD6',
  'primordial': '#6A4A5A',
}

const markerLabels = {
  'friendly-mythic': 'Friendly',
  'unknown-signature': 'Unknown',
  'hostile-mythic': 'Hostile',
  'divine-presence': 'Divine',
  'primordial': 'Primordial',
}

export function RadarWidget({ markers = [], status = 'Listening' }: RadarWidgetProps) {
  const summary = markers.reduce((acc, marker) => {
    acc[marker.type] = (acc[marker.type] || 0) + 1
    return acc
  }, {} as Record<string, number>)

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Mythic Radar</CardTitle>
      </CardHeader>
      <CardContent>
        {/* Radar Display */}
        <div className="relative w-48 h-48 mx-auto mb-4">
          {/* Radar Circles */}
          <div className="absolute inset-0 rounded-full border-2 border-archive-divider opacity-30"></div>
          <div className="absolute inset-[25%] rounded-full border border-archive-divider opacity-20"></div>
          <div className="absolute inset-[45%] rounded-full border border-archive-divider opacity-10"></div>

          {/* Center Dot */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-iris-blue"></div>

          {/* Sweep Line */}
          <motion.div
            className="absolute top-1/2 left-1/2 w-1 h-24 origin-bottom"
            style={{
              background: 'linear-gradient(to top, rgba(139, 190, 219, 0.6), transparent)',
              transformOrigin: 'bottom center',
            }}
            animate={{ rotate: 360 }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: 'linear',
            }}
          />

          {/* Markers */}
          {markers.slice(0, 5).map((marker, index) => {
            const radius = (marker.distance / 100) * 96 // Max radius 96px
            const angleRad = (marker.angle * Math.PI) / 180
            const x = Math.cos(angleRad) * radius
            const y = Math.sin(angleRad) * radius

            return (
              <motion.div
                key={index}
                className="absolute top-1/2 left-1/2 w-2 h-2 rounded-full"
                style={{
                  backgroundColor: markerColors[marker.type],
                  transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`,
                }}
                animate={{
                  opacity: [0.6, 1, 0.6],
                  scale: [1, 1.3, 1],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: index * 0.2,
                }}
              />
            )
          })}
        </div>

        {/* Status */}
        <div className="text-center mb-4">
          <p className="text-xs text-text-muted uppercase tracking-wider mb-1">Status</p>
          <p className="text-sm text-text-body font-medium">{status}</p>
        </div>

        {/* Summary */}
        {markers.length > 0 && (
          <div className="space-y-1 text-xs">
            <p className="text-text-muted uppercase tracking-wider mb-2">Nearby:</p>
            {Object.entries(summary).map(([type, count]) => (
              <div key={type} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: markerColors[type as keyof typeof markerColors] }}
                  ></div>
                  <span className="text-text-secondary">{markerLabels[type as keyof typeof markerLabels]}</span>
                </div>
                <span className="text-text-muted">{count}</span>
              </div>
            ))}
          </div>
        )}

        {markers.length === 0 && (
          <p className="text-xs text-text-muted text-center">No signatures detected</p>
        )}
      </CardContent>
    </Card>
  )
}

/**
 * Usage Example:
 * 
 * import { RadarWidget } from '@/components/widgets/RadarWidget'
 * 
 * <RadarWidget
 *   status="Listening"
 *   markers={[
 *     { type: 'friendly-mythic', distance: 40, angle: 45 },
 *     { type: 'unknown-signature', distance: 70, angle: 180 },
 *   ]}
 * />
 */
