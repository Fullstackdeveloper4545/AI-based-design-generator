// Component storage utilities for saving and retrieving generated components

export interface SavedComponent {
  id: string
  name: string
  code: string
  htmlCode?: string
  timestamp: Date
  description?: string
}

const STORAGE_KEY = 'artifex_ai_components'

export function saveComponent(component: Omit<SavedComponent, 'id' | 'timestamp'>): SavedComponent {
  const savedComponent: SavedComponent = {
    ...component,
    id: Date.now().toString(),
    timestamp: new Date(),
  }

  const existingComponents = getSavedComponents()
  existingComponents.push(savedComponent)
  
  localStorage.setItem(STORAGE_KEY, JSON.stringify(existingComponents))
  return savedComponent
}

export function getSavedComponents(): SavedComponent[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (!stored) return []
    
    const components = JSON.parse(stored)
    return components.map((comp: Record<string, unknown>) => ({
      ...comp,
      timestamp: new Date(comp.timestamp)
    }))
  } catch (error) {
    console.error('Error loading saved components:', error)
    return []
  }
}

export function deleteComponent(id: string): boolean {
  try {
    const components = getSavedComponents()
    const filtered = components.filter(comp => comp.id !== id)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered))
    return true
  } catch (error) {
    console.error('Error deleting component:', error)
    return false
  }
}

export function clearAllComponents(): boolean {
  try {
    localStorage.removeItem(STORAGE_KEY)
    return true
  } catch (error) {
    console.error('Error clearing components:', error)
    return false
  }
}

export function getComponentById(id: string): SavedComponent | null {
  const components = getSavedComponents()
  return components.find(comp => comp.id === id) || null
}
