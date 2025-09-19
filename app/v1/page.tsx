"use client"

import React, { useState, useCallback } from 'react'
import { TamaguiProvider } from '../components/ai/TamaguiProvider'
import EnhancedChat from '../components/ai/EnhancedChat'
import EnhancedPreview from '../components/ai/EnhancedPreview'
import { saveComponent } from '../lib/ai/componentStorage'
// Using Next.js route for immediate varied code (no DB write)

export default function Page() {
  const [generatedCode, setGeneratedCode] = useState('')
  const [generatedHtmlCode, setGeneratedHtmlCode] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)

  const handleGenerateCode = useCallback(async (prompt: string): Promise<string> => {
    setIsGenerating(true)
    setGeneratedCode('')
    setGeneratedHtmlCode('')

    try {
      const response = await fetch('/api/v1/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ prompt }),
      })

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      const data = await response.json()

      if (data.success) {
        const tsx = data.tsxCode || data.code || ''
        const html = data.htmlCode || ''
        setGeneratedCode(tsx)
        setGeneratedHtmlCode(html)
        
        // Save to backend with embedding so it becomes searchable
        try {
          const backendBase = process.env.NODE_ENV === 'development'
            ? 'http://localhost:5000/api'
            : 'https://artifex-backend-psi.vercel.app/api'
          await fetch(`${backendBase}/components/upsert`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              name: `Generated ${new Date().toLocaleTimeString()}`,
              description: prompt,
              code: tsx,
              language: 'tsx',
              source: 'chat'
            })
          })
        } catch {}
        
        // Save the component
        // Optional: persist locally if needed
        // if (tsx) saveComponent({ name: `Generated ${new Date().toLocaleTimeString()}`, code: tsx, htmlCode: html, description: data.explanation || prompt })

        return data.explanation || 'Component generated successfully!'
      } else {
        throw new Error(data.error || 'Failed to generate component')
      }
    } catch (error) {
      console.error('Error generating code:', error)
      const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred'
      throw new Error(`Failed to generate component: ${errorMessage}`)
    } finally {
      setIsGenerating(false)
    }
  }, [])

  return (
    <TamaguiProvider>
      <div className="min-h-screen flex flex-col bg-gray-100">
        <div className="flex flex-1">
          {/* Chat Panel */}
          <div className="w-1/2 border-r border-gray-300">
            <EnhancedChat 
              onGenerateCode={handleGenerateCode}
              isGenerating={isGenerating}
            />
          </div>
          {/* Preview Panel */}
          <div className="w-1/2">
            <EnhancedPreview
              generatedCode={generatedCode}
              generatedHtmlCode={generatedHtmlCode}
              isGenerating={isGenerating}
            />
          </div>
        </div>
      </div>
    </TamaguiProvider>
  )
}
