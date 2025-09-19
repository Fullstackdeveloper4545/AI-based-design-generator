'use client'

import React, { useState, useRef, useEffect, useCallback } from 'react'
import { Send, Sparkles, User, Bot, Loader2, Zap, Code2, Wand2, Plus, ArrowUp } from 'lucide-react'
import { Button } from './ui/Button'
import { Card, CardContent, CardHeader } from './ui/Card'
import { Input } from './ui/Input'
import { Badge } from './ui/Badge'
import { Separator } from './ui/Separator'
import { ScrollArea } from './ui/ScrollArea'

interface Message {
  id: string
  content: string
  role: 'user' | 'assistant'
  timestamp: Date
}

interface EnhancedChatProps {
  onGenerateCode: (prompt: string) => Promise<string>
  isGenerating: boolean
}

const quickPrompts = [
  { icon: '👤', text: 'Create a profile screen', prompt: 'Create a modern profile screen with user avatar, name, and settings' },
  { icon: '🔐', text: 'Login form', prompt: 'Create a beautiful login form with email and password fields' },
  { icon: '📱', text: 'Dashboard', prompt: 'Create a mobile dashboard with cards and navigation' },
  { icon: '💬', text: 'Chat interface', prompt: 'Create a chat interface with message bubbles' },
]

export default function EnhancedChat({ onGenerateCode, isGenerating }: EnhancedChatProps) {
  const [messages, setMessages] = useState<Message[]>([])
  const [inputValue, setInputValue] = useState('')
  const [isFocused, setIsFocused] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = useCallback(() => {
    if (messagesEndRef.current) {
      // Use requestAnimationFrame for smoother scrolling
      requestAnimationFrame(() => {
        messagesEndRef.current?.scrollIntoView({ 
          behavior: 'smooth',
          block: 'end',
          inline: 'nearest'
        })
      })
    }
  }, [])

  useEffect(() => {
    // Add a small delay to ensure DOM is updated
    const timeoutId = setTimeout(() => {
      scrollToBottom()
    }, 100)
    
    return () => clearTimeout(timeoutId)
  }, [messages, scrollToBottom])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!inputValue.trim() || isGenerating) return

    const userMessage: Message = {
      id: Date.now().toString(),
      content: inputValue,
      role: 'user',
      timestamp: new Date()
    }

    // Use requestAnimationFrame to prevent UI blocking
    requestAnimationFrame(() => {
      setMessages(prev => [...prev, userMessage])
    })
    
    const prompt = inputValue
    setInputValue('')

    try {
      const response = await onGenerateCode(prompt)
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: response,
        role: 'assistant',
        timestamp: new Date()
      }
      
      // Use requestAnimationFrame for smooth UI updates
      requestAnimationFrame(() => {
        setMessages(prev => [...prev, assistantMessage])
      })
    } catch (error) {
      console.error('Error generating code:', error)
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: 'Sorry, there was an error generating the code. Please try again.',
        role: 'assistant',
        timestamp: new Date()
      }
      
      // Use requestAnimationFrame for smooth UI updates
      requestAnimationFrame(() => {
        setMessages(prev => [...prev, errorMessage])
      })
    }
  }

  const handleQuickPrompt = (prompt: string) => {
    setInputValue(prompt)
    setTimeout(() => {
      const event = new Event('submit', { bubbles: true, cancelable: true })
      document.querySelector('form')?.dispatchEvent(event)
    }, 100)
  }

  return (
    <div className="h-full flex flex-col bg-gradient-to-br from-slate-50 via-white to-blue-50 relative">
      {/* Clean Header */}
      <div className="bg-blue-600 text-white p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
              <Wand2 className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-semibold">Artifex AI</h1>
              <p className="text-blue-100 text-sm">UI Component Generator</p>
            </div>
          </div>
          <div className="flex items-center gap-2 bg-green-500/20 px-3 py-1 rounded-full">
            <div className="w-2 h-2 bg-green-400 rounded-full" />
            <span className="text-sm">Online</span>
          </div>
        </div>
      </div>

      {/* Quick Actions - Simple */}
      {messages.length <= 1 && (
        <div className="border-b bg-gray-50 p-4">
          <h3 className="text-sm font-medium text-gray-700 mb-3">Quick Actions</h3>
          <div className="grid grid-cols-2 gap-2">
            {quickPrompts.map((prompt, index) => (
              <button
                key={index}
                onClick={() => handleQuickPrompt(prompt.prompt)}
                disabled={isGenerating}
                className="p-3 text-left bg-white border border-gray-200 rounded-lg hover:bg-blue-50 hover:border-blue-300 transition-colors disabled:opacity-50"
              >
                <div className="flex items-center gap-2">
                  <span className="text-lg">{prompt.icon}</span>
                  <span className="text-sm font-medium text-gray-700">{prompt.text}</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Messages Area - Clean and Simple */}
      <div className="flex-1 overflow-y-auto p-4 min-h-0">
        <div className="space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex gap-3 ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              {message.role === 'assistant' && (
                <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <Bot className="w-4 h-4 text-white" />
                </div>
              )}
              
              <div className={`max-w-[80%] ${message.role === 'user' ? 'order-last' : ''}`}>
                <div
                  className={`p-3 rounded-lg ${
                    message.role === 'user'
                      ? 'bg-blue-500 text-white'
                      : 'bg-gray-100 text-gray-800'
                  }`}
                >
                  <p className="text-sm leading-relaxed">
                    {message.content}
                  </p>
                </div>
                <div className={`text-xs text-gray-500 mt-1 ${
                  message.role === 'user' ? 'text-right' : 'text-left'
                }`}>
                  {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </div>
              </div>

              {message.role === 'user' && (
                <div className="w-8 h-8 bg-gray-400 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <User className="w-4 h-4 text-white" />
                </div>
              )}
            </div>
          ))}

          {isGenerating && (
            <div className="flex gap-3 justify-start">
              <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                <Bot className="w-4 h-4 text-white" />
              </div>
              <div className="bg-gray-100 p-3 rounded-lg">
                <div className="flex items-center gap-2 text-gray-600">
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span className="text-sm">Creating your component...</span>
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Input Section - Clean and Simple */}
      <div className="border-t bg-white p-4">
        <form onSubmit={handleSubmit} className="flex gap-3">
          <div className="flex-1">
            <Input
              ref={inputRef}
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Describe the UI component you want to create..."
              disabled={isGenerating}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
          <Button
            type="submit"
            disabled={!inputValue.trim() || isGenerating}
            className="px-6 py-3 bg-blue-500 hover:bg-blue-600 disabled:bg-gray-300 text-white rounded-lg"
          >
            {isGenerating ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <ArrowUp className="w-4 h-4" />
            )}
          </Button>
        </form>
      </div>
    </div>
  )
}
