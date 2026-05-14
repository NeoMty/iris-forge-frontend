/**
 * Authoring Sandbox Page
 * 
 * Experimental entry authoring interface
 */

'use client'

import { useState, useMemo } from 'react'
import { Container } from '@/components/layout/Container'
import { Breadcrumb } from '@/components/archive/Breadcrumb'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { EntryPreview } from '@/components/authoring/EntryPreview'
import { ValidationPanel } from '@/components/authoring/ValidationPanel'
import { TagSuggestionPanel } from '@/components/authoring/TagSuggestionPanel'
import { RelationshipSuggestionPanel } from '@/components/authoring/RelationshipSuggestionPanel'
import { getTemplateNames, getTemplate } from '@/lib/authoring/templates'
import { validateEntry } from '@/lib/authoring/validateEntry'
import { suggestTagsWithConfidence } from '@/lib/authoring/suggestTags'
import { suggestRelationshipsWithDetails } from '@/lib/authoring/suggestRelationships'
import { FileText, Sparkles } from 'lucide-react'

export default function AuthoringSandboxPage() {
  const [selectedTemplate, setSelectedTemplate] = useState<string>('')
  const [entryData, setEntryData] = useState<any>(null)
  const [entryType, setEntryType] = useState<'record' | 'mythic' | 'prophecy' | 'timeline-event'>('record')

  const templates = getTemplateNames()

  const handleTemplateSelect = (templateKey: string) => {
    setSelectedTemplate(templateKey)
    const template = getTemplate(templateKey)
    if (template) {
      setEntryData(template.template)
      // Determine entry type from template
      if (templateKey === 'mythic') setEntryType('mythic')
      else if (templateKey === 'prophecy') setEntryType('prophecy')
      else if (templateKey === 'timelineEvent') setEntryType('timeline-event')
      else setEntryType('record')
    }
  }

  // Validation
  const validation = useMemo(() => {
    if (!entryData) return { valid: true, errors: [], warnings: [] }
    return validateEntry(entryData, entryType)
  }, [entryData, entryType])

  // Tag suggestions
  const tagSuggestions = useMemo(() => {
    if (!entryData) return []
    return suggestTagsWithConfidence({
      title: entryData.title || entryData.name,
      excerpt: entryData.excerpt,
      content: entryData.content || entryData.text,
      type: entryData.type,
      classification: entryData.classification,
      location: entryData.location
    })
  }, [entryData])

  // Relationship suggestions
  const relationshipSuggestions = useMemo(() => {
    if (!entryData) return []
    return suggestRelationshipsWithDetails({
      id: entryData.id,
      title: entryData.title || entryData.name,
      tags: entryData.tags || [],
      collectionIds: entryData.collectionIds || [],
      content: entryData.content || entryData.text
    })
  }, [entryData])

  return (
    <div className="py-8">
      <Container>
        <Breadcrumb items={[
          { label: 'Archive', href: '/' },
          { label: "Leo's Lab", href: '/leos-lab' },
          { label: 'Authoring Sandbox' }
        ]} />

        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 rounded-lg bg-bronze-muted/20 flex items-center justify-center">
              <FileText size={24} className="text-bronze-muted" />
            </div>
            <div>
              <h1 className="text-3xl font-bold">Authoring Sandbox</h1>
              <p className="text-text-secondary">
                Experimental entry creation and validation tools
              </p>
            </div>
          </div>
        </div>

        {/* Warning */}
        <Card className="mb-8 bg-bronze-muted/5 border-bronze-muted/20">
          <CardContent className="pt-6">
            <p className="text-sm text-bronze-muted font-handwritten italic">
              &quot;This is a sandbox for testing entry templates and validation. Nothing you create here will be saved to the archive. Think of it as a workshop for experimenting with content structure.&quot; — Leo
            </p>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Template Selection & Preview */}
          <div className="lg:col-span-2 space-y-6">
            {/* Template Selection */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Sparkles size={18} />
                  Choose Entry Template
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {templates.map((template) => (
                    <button
                      key={template.value}
                      onClick={() => handleTemplateSelect(template.value)}
                      className={`p-4 rounded-md border text-left transition-colors ${
                        selectedTemplate === template.value
                          ? 'border-iris-blue bg-iris-blue/10'
                          : 'border-archive-divider bg-archive-panel hover:border-iris-blue/30'
                      }`}
                    >
                      <p className="font-medium text-sm mb-1">{template.label}</p>
                      <p className="text-xs text-text-muted">{template.description}</p>
                    </button>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Entry Preview */}
            {entryData && (
              <EntryPreview entry={entryData} type={entryType} />
            )}

            {!entryData && (
              <Card>
                <CardContent className="py-12 text-center">
                  <FileText size={48} className="mx-auto mb-4 text-text-disabled" />
                  <p className="text-text-muted">
                    Select a template above to get started
                  </p>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Right Column - Validation & Suggestions */}
          <div className="space-y-6">
            {/* Validation */}
            {entryData && <ValidationPanel validation={validation} />}

            {/* Tag Suggestions */}
            {entryData && (
              <TagSuggestionPanel 
                suggestions={tagSuggestions}
                onSelectTag={(tagId) => {
                  console.log('Selected tag:', tagId)
                  // In a real implementation, this would add the tag to the entry
                }}
              />
            )}

            {/* Relationship Suggestions */}
            {entryData && (
              <RelationshipSuggestionPanel 
                suggestions={relationshipSuggestions}
                onSelectRelationship={(entry) => {
                  console.log('Selected relationship:', entry)
                  // In a real implementation, this would add the relationship to the entry
                }}
              />
            )}
          </div>
        </div>

        {/* Actions */}
        {entryData && (
          <div className="mt-8 flex gap-4">
            <Button
              variant="primary"
              disabled={!validation.valid}
              onClick={() => {
                console.log('Entry would be saved:', entryData)
                alert('This is a sandbox - entries are not actually saved')
              }}
            >
              Save Entry (Sandbox Only)
            </Button>
            <Button
              variant="ghost"
              onClick={() => {
                setEntryData(null)
                setSelectedTemplate('')
              }}
            >
              Clear
            </Button>
          </div>
        )}
      </Container>
    </div>
  )
}
