# Vector Search System for UI Components

This system adds **vector embeddings** to your UI component library, enabling **semantic search** and **similarity matching** using OpenAI's embedding models.

## 🧠 What are Vector Embeddings?

Vector embeddings are numerical representations of text that capture semantic meaning. Components with similar functionality will have similar vector representations, allowing you to:

- **Find semantically similar components** even with different names
- **Search by description** rather than exact keywords
- **Discover related components** you might not have thought of
- **Build recommendation systems** based on component similarity

## 🚀 Features

### ✅ **Automatic Embedding Generation**
- Generates embeddings for all components during fetch
- Uses OpenAI's `text-embedding-3-small` model (cost-effective)
- 1536-dimensional vectors for high accuracy
- Batch processing for efficiency

### ✅ **Semantic Search**
- Search by natural language descriptions
- Find components even without exact keyword matches
- Adjustable similarity thresholds
- Library and category filtering

### ✅ **Similarity Matching**
- Find components similar to a given component
- Cosine similarity scoring
- Configurable similarity thresholds
- Real-time similarity calculations

### ✅ **Rich Metadata**
- Stores embedding text used for generation
- Tracks embedding model version
- Maintains compatibility for future updates

## 📊 Database Schema Updates

```javascript
{
  // ... existing component fields ...
  
  // Vector embeddings for semantic search
  embedding: [Number],           // 1536-dimensional vector
  embeddingText: String,         // Text used for embedding generation
  embeddingModel: String         // Model version for compatibility
}
```

## 🔧 API Endpoints

### **Semantic Search**
```http
POST /api/ui-components/semantic-search
```

**Request Body:**
```json
{
  "query": "button component for forms",
  "limit": 20,
  "threshold": 0.6,
  "library": "shadcn",
  "category": "Form",
  "page": 1
}
```

**Response:**
```json
{
  "query": "button component for forms",
  "components": [
    {
      "name": "Button",
      "library": "shadcn",
      "category": "Form",
      "similarity": 0.85,
      "score": 0.85,
      // ... other component fields
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 15,
    "pages": 1
  },
  "threshold": 0.6
}
```

### **Find Similar Components**
```http
POST /api/ui-components/similar
```

**Request Body:**
```json
{
  "query": "input field with validation",
  "limit": 10,
  "threshold": 0.7,
  "library": "tamagui"
}
```

### **Generate Embeddings**
```http
POST /api/ui-components/embed
```

**Request Body:**
```json
{
  "componentIds": ["id1", "id2"],  // Optional: specific components
  "force": false                   // Force re-embedding existing components
}
```

### **Embedding Statistics**
```http
GET /api/ui-components/embedding-stats
```

**Response:**
```json
{
  "total": 150,
  "withEmbeddings": 145,
  "withoutEmbeddings": 5,
  "percentage": 97,
  "byLibrary": [
    {
      "_id": "shadcn",
      "total": 100,
      "withEmbeddings": 98
    },
    {
      "_id": "tamagui",
      "total": 50,
      "withEmbeddings": 47
    }
  ]
}
```

## 🎯 Usage Examples

### **1. Find Form Components**
```javascript
const response = await fetch('/api/ui-components/semantic-search', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    query: 'form input controls and validation',
    category: 'Form',
    threshold: 0.7
  })
});

const data = await response.json();
console.log(`Found ${data.components.length} form components`);
```

### **2. Find Similar to Button**
```javascript
const response = await fetch('/api/ui-components/similar', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    query: 'Button',
    limit: 5,
    threshold: 0.8
  })
});

const data = await response.json();
data.similar.forEach(item => {
  console.log(`${item.component.name}: ${item.similarity}`);
});
```

### **3. Search by Description**
```javascript
const response = await fetch('/api/ui-components/semantic-search', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    query: 'modal dialog that appears on top of content',
    library: 'shadcn',
    threshold: 0.6
  })
});
```

## 🎨 Frontend Integration

### **Semantic Search in Component Library**
```tsx
const [searchMode, setSearchMode] = useState<'text' | 'semantic'>('semantic');
const [similarityThreshold, setSimilarityThreshold] = useState(0.6);

const performSemanticSearch = async (query: string) => {
  const response = await fetch('/api/ui-components/semantic-search', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      query,
      threshold: similarityThreshold,
      limit: 20
    })
  });
  
  const data = await response.json();
  setComponents(data.components);
};
```

### **Similarity-Based Recommendations**
```tsx
const findSimilarComponents = async (componentId: string) => {
  const response = await fetch('/api/ui-components/similar', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      query: componentId,
      limit: 5,
      threshold: 0.7
    })
  });
  
  const data = await response.json();
  return data.similar;
};
```

## ⚙️ Configuration

### **Environment Variables**
```env
OPENAI_API_KEY=your_openai_api_key_here
```

### **Embedding Model Settings**
```javascript
// In embeddingService.js
const embeddingModel = 'text-embedding-3-small';  // Cost-effective
const embeddingDimensions = 1536;                 // Vector size
```

### **Similarity Thresholds**
- **0.9+**: Very similar (almost identical)
- **0.7-0.9**: Similar (related functionality)
- **0.5-0.7**: Somewhat similar (loosely related)
- **0.3-0.5**: Barely similar (different but might be relevant)
- **<0.3**: Not similar (unrelated)

## 🚀 Quick Start

### **1. Install Dependencies**
```bash
cd backend
npm install
```

### **2. Set OpenAI API Key**
```bash
# Add to .env file
OPENAI_API_KEY=your_api_key_here
```

### **3. Start the Server**
```bash
npm run dev
```

### **4. Populate with Embeddings**
```bash
npm run populate-components
```

This will:
- Fetch all components from shadcn/ui and Tamagui
- Generate vector embeddings for each component
- Store everything in MongoDB

### **5. Test Vector Search**
```bash
npm run test-vector-search
```

## 📈 Performance Considerations

### **Embedding Generation**
- **Batch Processing**: Generates embeddings in batches for efficiency
- **Cost Optimization**: Uses `text-embedding-3-small` model
- **Error Handling**: Graceful fallback if embedding generation fails

### **Search Performance**
- **In-Memory Calculation**: Cosine similarity calculated in memory
- **Filtering**: Database filters applied before similarity calculation
- **Pagination**: Results paginated for large datasets

### **Storage**
- **Vector Size**: 1536 dimensions × 4 bytes = ~6KB per component
- **Indexing**: Consider adding vector indexes for large datasets
- **Compression**: Vectors can be compressed if storage is a concern

## 🔍 Search Strategies

### **1. Keyword + Semantic Hybrid**
```javascript
// Combine text search with semantic search
const textResults = await textSearch(query);
const semanticResults = await semanticSearch(query);
const combined = mergeResults(textResults, semanticResults);
```

### **2. Multi-Query Search**
```javascript
// Search with multiple related queries
const queries = [
  'button component',
  'clickable element',
  'form submit button'
];
const results = await Promise.all(
  queries.map(q => semanticSearch(q))
);
```

### **3. Progressive Filtering**
```javascript
// Start broad, then narrow down
const broadResults = await semanticSearch(query, { threshold: 0.5 });
const filteredResults = broadResults.filter(comp => 
  comp.category === 'Form' && comp.library === 'shadcn'
);
```

## 🛠️ Troubleshooting

### **Common Issues**

1. **No Embeddings Generated**
   - Check OpenAI API key
   - Verify API quota and billing
   - Check network connectivity

2. **Poor Search Results**
   - Lower similarity threshold
   - Try different query descriptions
   - Check embedding quality

3. **Slow Performance**
   - Reduce batch size for embedding generation
   - Implement caching for frequent queries
   - Consider database indexing

### **Debug Mode**
```javascript
// Enable detailed logging
process.env.NODE_ENV = 'development';
```

## 🔮 Future Enhancements

### **Planned Features**
- **Vector Database Integration**: Use specialized vector databases (Pinecone, Weaviate)
- **Hybrid Search**: Combine vector search with traditional text search
- **Real-time Embeddings**: Update embeddings when components change
- **Custom Models**: Fine-tuned embedding models for UI components
- **Caching**: Redis caching for frequent similarity calculations

### **Advanced Use Cases**
- **Component Recommendations**: "Users who used X also used Y"
- **Design System Consistency**: Find components that match design patterns
- **Accessibility Matching**: Find components with similar accessibility features
- **Performance Grouping**: Group components by performance characteristics

## 📚 Resources

- [OpenAI Embeddings Documentation](https://platform.openai.com/docs/guides/embeddings)
- [Vector Similarity Search](https://en.wikipedia.org/wiki/Cosine_similarity)
- [MongoDB Vector Search](https://www.mongodb.com/docs/atlas/atlas-vector-search/)
- [Semantic Search Best Practices](https://docs.pinecone.io/docs/semantic-search)

---

**Ready to get started?** Run `npm run populate-components` to fetch and embed all your UI components! 🚀
