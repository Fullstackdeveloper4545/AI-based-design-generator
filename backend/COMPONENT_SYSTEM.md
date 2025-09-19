# UI Component System

This system automatically fetches, stores, and manages UI components from **shadcn/ui** and **Tamagui** libraries.

## Features

- 🔍 **Automatic Component Discovery**: Fetches all available components from both libraries
- 📦 **MongoDB Storage**: Stores components with metadata, props, examples, and documentation
- 🔎 **Advanced Search**: Search by name, description, tags, library, or category
- 🏷️ **Smart Categorization**: Automatically categorizes components by type
- 📚 **Rich Metadata**: Includes props, examples, dependencies, and usage information
- 🎨 **Live Preview**: Browse and preview components before using them

## Quick Start

### 1. Install Dependencies

```bash
cd backend
npm install
```

### 2. Set Environment Variables

Create a `.env` file in the backend directory:

```env
MONGODB_URI=mongodb://localhost:27017/artifex
PORT=5000
```

### 3. Start the Server

```bash
npm run dev
```

### 4. Populate the Database

```bash
npm run populate-components
```

This will:
- Fetch all components from shadcn/ui and Tamagui
- Store them in MongoDB with rich metadata
- Create indexes for fast searching

### 5. Test the API

```bash
npm run test-api
```

## API Endpoints

### Get All Components
```http
GET /api/ui-components
```

Query Parameters:
- `library`: Filter by library (shadcn, tamagui)
- `category`: Filter by category (Form, Layout, etc.)
- `search`: Search by name, description, or tags
- `tags`: Filter by specific tags
- `page`: Page number for pagination
- `limit`: Number of components per page
- `sortBy`: Sort field (name, category, etc.)
- `sortOrder`: Sort order (asc, desc)

### Get Single Component
```http
GET /api/ui-components/:id
```

### Fetch Components from Libraries
```http
POST /api/ui-components/fetch
```

### Get Components by Library
```http
GET /api/ui-components/library/:library
```

### Get Categories
```http
GET /api/ui-components/categories
```

### Get Tags
```http
GET /api/ui-components/tags
```

### Search Suggestions
```http
GET /api/ui-components/search/suggestions?q=button
```

## Component Schema

```javascript
{
  name: String,           // Component name (e.g., "Button")
  library: String,        // "shadcn" or "tamagui"
  category: String,       // "Form", "Layout", "Navigation", etc.
  description: String,    // Component description
  code: String,          // Component source code
  props: [{              // Component properties
    name: String,
    type: String,
    required: Boolean,
    defaultValue: String,
    description: String
  }],
  examples: [{           // Usage examples
    title: String,
    code: String,
    description: String
  }],
  dependencies: [String], // Required dependencies
  tags: [String],        // Search tags
  documentation: {       // Documentation links
    usage: String,
    api: String,
    examples: String
  },
  metadata: {            // Additional metadata
    size: String,        // "small", "medium", "large"
    complexity: String,  // "simple", "medium", "complex"
    accessibility: Boolean,
    responsive: Boolean
  }
}
```

## Frontend Integration

### Component Library Browser

```tsx
import ComponentLibrary from '@/components/ui/ComponentLibrary';

function MyPage() {
  const handleComponentSelect = (component) => {
    console.log('Selected component:', component);
    // Add to project, show details, etc.
  };

  return (
    <ComponentLibrary 
      onComponentSelect={handleComponentSelect}
      showPreview={true}
    />
  );
}
```

### Search Components

```tsx
// Search for button components
const response = await fetch('/api/ui-components?search=button&library=shadcn');
const data = await response.json();
console.log(data.components);
```

## Categories

Components are automatically categorized:

- **Form**: Input, Button, Select, Checkbox, etc.
- **Layout**: Card, Sheet, Grid, Stack, etc.
- **Navigation**: Tabs, Menu, Breadcrumb, etc.
- **Overlay**: Modal, Popover, Tooltip, etc.
- **Feedback**: Toast, Alert, Badge, etc.
- **Media**: Image, Avatar, etc.
- **Typography**: Text, Heading, Paragraph, etc.
- **Utility**: Theme, Portal, etc.

## Libraries Supported

### shadcn/ui
- Modern React components built with Radix UI
- Tailwind CSS styling
- TypeScript support
- Accessibility-first design

### Tamagui
- Universal React Native/Web components
- Optimized for performance
- Theme system
- Cross-platform compatibility

## Development

### Adding New Libraries

1. Extend the `ComponentFetcher` class
2. Add library-specific fetching logic
3. Update the component schema if needed
4. Add library to the enum in the model

### Custom Components

You can also add custom components:

```javascript
const customComponent = {
  name: "MyButton",
  library: "custom",
  category: "Form",
  description: "My custom button component",
  code: "// Your component code here",
  // ... other fields
};

await fetch('/api/ui-components', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(customComponent)
});
```

## Performance

- **Indexed Queries**: MongoDB indexes for fast searching
- **Pagination**: Efficient pagination for large datasets
- **Caching**: Consider adding Redis for frequently accessed components
- **Lazy Loading**: Components loaded on demand

## Monitoring

The system provides detailed logging:
- Component fetch progress
- Database operations
- Error handling
- Performance metrics

Check the console output when running `npm run populate-components` for detailed information.

## Troubleshooting

### Common Issues

1. **No components fetched**: Check internet connection and library availability
2. **Database errors**: Verify MongoDB connection and permissions
3. **API errors**: Check server logs and endpoint availability

### Debug Mode

Set `NODE_ENV=development` for detailed logging and error messages.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Add your improvements
4. Test thoroughly
5. Submit a pull request

## License

This component system is part of the Artifex project and follows the same license terms.
