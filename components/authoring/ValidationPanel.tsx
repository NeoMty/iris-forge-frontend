/**
 * Validation Panel Component
 * 
 * Display validation errors and warnings for entry authoring
 */

'use client'

import { ValidationResult } from '@/lib/authoring/validateEntry'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card'
import { AlertCircle, AlertTriangle, CheckCircle } from 'lucide-react'

interface ValidationPanelProps {
  validation: ValidationResult
}

export function ValidationPanel({ validation }: ValidationPanelProps) {
  if (validation.valid && validation.warnings.length === 0) {
    return (
      <Card className="border-mythic-friendly/30 bg-mythic-friendly/5">
        <CardContent className="pt-6">
          <div className="flex items-center gap-3 text-mythic-friendly">
            <CheckCircle size={20} />
            <p className="font-medium">Entry is valid with no issues</p>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Validation Results</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Errors */}
        {validation.errors.length > 0 && (
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-mythic-hostile">
              <AlertCircle size={18} />
              <h3 className="font-semibold">
                {validation.errors.length} {validation.errors.length === 1 ? 'Error' : 'Errors'}
              </h3>
            </div>
            <div className="space-y-2 pl-7">
              {validation.errors.map((error, index) => (
                <div
                  key={index}
                  className="p-3 rounded-md bg-mythic-hostile/10 border border-mythic-hostile/20"
                >
                  <p className="text-sm font-medium text-mythic-hostile mb-1">
                    {error.field}
                  </p>
                  <p className="text-sm text-text-secondary">{error.message}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Warnings */}
        {validation.warnings.length > 0 && (
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-iris-gold">
              <AlertTriangle size={18} />
              <h3 className="font-semibold">
                {validation.warnings.length} {validation.warnings.length === 1 ? 'Warning' : 'Warnings'}
              </h3>
            </div>
            <div className="space-y-2 pl-7">
              {validation.warnings.map((warning, index) => (
                <div
                  key={index}
                  className="p-3 rounded-md bg-iris-gold/10 border border-iris-gold/20"
                >
                  <p className="text-sm font-medium text-iris-gold mb-1">
                    {warning.field}
                  </p>
                  <p className="text-sm text-text-secondary">{warning.message}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Summary */}
        <div className="pt-2 border-t border-archive-divider">
          <p className="text-sm text-text-muted">
            {validation.valid ? (
              <span className="text-mythic-friendly">
                ✓ Entry can be saved (with warnings)
              </span>
            ) : (
              <span className="text-mythic-hostile">
                ✗ Fix errors before saving
              </span>
            )}
          </p>
        </div>
      </CardContent>
    </Card>
  )
}
