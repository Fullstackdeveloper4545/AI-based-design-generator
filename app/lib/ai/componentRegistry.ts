import { z } from 'zod'

// Component prop schemas
const buttonPropsSchema = z.object({
  variant: z.enum(['default', 'destructive', 'outline', 'secondary', 'ghost', 'link']).optional(),
  size: z.enum(['default', 'sm', 'lg', 'icon']).optional(),
  disabled: z.boolean().optional(),
  children: z.string(),
})

const cardPropsSchema = z.object({
  title: z.string().optional(),
  description: z.string().optional(),
  children: z.string(),
})

const inputPropsSchema = z.object({
  type: z.enum(['text', 'email', 'password', 'number']).optional(),
  placeholder: z.string().optional(),
  value: z.string().optional(),
  disabled: z.boolean().optional(),
})

// Component registry for TSX/Expo generation
export const componentRegistry = {
  Button: {
    description: 'A customizable button component with variants',
    props: buttonPropsSchema,
    example: 'Button with primary variant and medium size',
  },
  Card: {
    description: 'A container component for grouping related content',
    props: cardPropsSchema,
    example: 'Card with title and description',
  },
  Input: {
    description: 'A form input component for text entry',
    props: inputPropsSchema,
    example: 'Text input with placeholder',
  },
  Badge: {
    description: 'A small badge component for displaying status or labels',
    props: z.object({
      variant: z.enum(['default', 'secondary', 'destructive', 'outline']).optional(),
      children: z.string(),
    }),
    example: 'Badge with default variant',
  },
  ScrollArea: {
    description: 'A scrollable container component',
    props: z.object({
      children: z.string(),
    }),
    example: 'Scrollable area with content',
  },
  Separator: {
    description: 'A visual separator component',
    props: z.object({
      orientation: z.enum(['horizontal', 'vertical']).optional(),
    }),
    example: 'Horizontal separator line',
  },
  Tabs: {
    description: 'A tabs component for organizing content',
    props: z.object({
      defaultValue: z.string().optional(),
      children: z.string(),
    }),
    example: 'Tabs with multiple panels',
  },
}

// Screen templates for common UI patterns
export const screenTemplates = {
  profile: {
    name: 'Profile Screen',
    description: 'A user profile screen with avatar, name, and settings',
    components: ['Card', 'Button', 'Input', 'Badge'],
  },
  login: {
    name: 'Login Form',
    description: 'A login form with email and password fields',
    components: ['Card', 'Input', 'Button'],
  },
  dashboard: {
    name: 'Dashboard',
    description: 'A dashboard with cards and navigation',
    components: ['Card', 'Button', 'Badge', 'ScrollArea'],
  },
  chat: {
    name: 'Chat Interface',
    description: 'A chat interface with message bubbles',
    components: ['Card', 'ScrollArea', 'Input', 'Button'],
  },
}

// Validation function for component props
export function validateComponentProps(componentName: string, props: Record<string, unknown>) {
  const component = componentRegistry[componentName as keyof typeof componentRegistry]
  if (!component) {
    throw new Error(`Component ${componentName} not found in registry`)
  }
  
  try {
    return component.props.parse(props)
  } catch (error) {
    throw new Error(`Invalid props for ${componentName}: ${error}`)
  }
}
