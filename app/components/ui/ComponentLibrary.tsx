"use client";

import React, { useState, useEffect } from 'react';
import { Search, Filter, Download, Code, Eye, Star, Tag } from 'lucide-react';

interface UIComponent {
  _id: string;
  name: string;
  library: 'shadcn' | 'tamagui';
  category: string;
  description: string;
  code: string;
  imageUrl?: string;
  props: Array<{
    name: string;
    type: string;
    required: boolean;
    defaultValue: string;
    description: string;
  }>;
  examples: Array<{
    title: string;
    code: string;
    description: string;
  }>;
  dependencies: string[];
  tags: string[];
  documentation: {
    usage: string;
    api: string;
    examples: string;
  };
  metadata: {
    size: string;
    complexity: string;
    accessibility: boolean;
    responsive: boolean;
  };
}

interface ComponentLibraryProps {
  onComponentSelect?: (component: UIComponent) => void;
  showPreview?: boolean;
}

export default function ComponentLibrary({ 
  onComponentSelect, 
  showPreview = true 
}: ComponentLibraryProps) {
  const [components, setComponents] = useState<UIComponent[]>([]);
  const [filteredComponents, setFilteredComponents] = useState<UIComponent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  // Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLibrary, setSelectedLibrary] = useState<string>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [searchMode, setSearchMode] = useState<'text' | 'semantic'>('text');
  const [similarityThreshold, setSimilarityThreshold] = useState<number>(0.6);
  
  // UI state
  const [selectedComponent, setSelectedComponent] = useState<UIComponent | null>(null);
  const [showCode, setShowCode] = useState(false);
  const [categories, setCategories] = useState<string[]>([]);
  const [tags, setTags] = useState<string[]>([]);

  // Fetch components
  useEffect(() => {
    fetchComponents();
  }, []);

  // Filter components
  useEffect(() => {
    if (searchMode === 'semantic' && searchQuery.trim()) {
      performSemanticSearch();
    } else {
      performTextSearch();
    }
  }, [components, searchQuery, selectedLibrary, selectedCategory, selectedTags, searchMode, similarityThreshold]);

  const performTextSearch = () => {
    let filtered = components;

    // Search filter
    if (searchQuery) {
      filtered = filtered.filter(comp => 
        comp.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        comp.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        comp.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
      );
    }

    // Library filter
    if (selectedLibrary !== 'all') {
      filtered = filtered.filter(comp => comp.library === selectedLibrary);
    }

    // Category filter
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(comp => comp.category === selectedCategory);
    }

    // Tags filter
    if (selectedTags.length > 0) {
      filtered = filtered.filter(comp => 
        selectedTags.some(tag => comp.tags.includes(tag))
      );
    }

    setFilteredComponents(filtered);
  };

  const performSemanticSearch = async () => {
    if (!searchQuery.trim()) {
      performTextSearch();
      return;
    }

    try {
      setLoading(true);
      const response = await fetch('http://localhost:5000/api/ui-components/semantic-search', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          query: searchQuery,
          limit: 100,
          threshold: similarityThreshold,
          library: selectedLibrary !== 'all' ? selectedLibrary : undefined,
          category: selectedCategory !== 'all' ? selectedCategory : undefined,
        }),
      });

      const data = await response.json();
      
      if (response.ok) {
        // Apply additional filters to semantic search results
        let filtered = data.components || [];

        // Tags filter
        if (selectedTags.length > 0) {
          filtered = filtered.filter((comp: any) => 
            selectedTags.some(tag => comp.tags.includes(tag))
          );
        }

        setFilteredComponents(filtered);
      } else {
        console.error('Semantic search failed:', data.message);
        performTextSearch(); // Fallback to text search
      }
    } catch (error) {
      console.error('Error performing semantic search:', error);
      performTextSearch(); // Fallback to text search
    } finally {
      setLoading(false);
    }
  };

  const fetchComponents = async () => {
    try {
      setLoading(true);
      const response = await fetch('http://localhost:5000/api/ui-components?limit=500&page=1');
      const data = await response.json();
      
      if (response.ok) {
        setComponents(data.components || []);
        setFilteredComponents(data.components || []);
        
        // Extract categories and tags
        const uniqueCategories = [...new Set(data.components?.map((c: UIComponent) => c.category) || [])];
        const uniqueTags = [...new Set(data.components?.flatMap((c: UIComponent) => c.tags) || [])];
        
        setCategories(uniqueCategories);
        setTags(uniqueTags);
      } else {
        setError(data.message || 'Failed to fetch components');
      }
    } catch (err) {
      setError('Failed to fetch components');
    } finally {
      setLoading(false);
    }
  };

  const handleComponentClick = (component: UIComponent) => {
    setSelectedComponent(component);
    if (onComponentSelect) {
      onComponentSelect(component);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  // Try to extract an <img .../> tag from the code for preview when imageUrl is absent
  const extractImgTagFromCode = (code: string): string | null => {
    if (!code) return null;
    try {
      const match = code.match(/<img[^>]*>/i);
      return match ? match[0] : null;
    } catch {
      return null;
    }
  };

  const buildPlaceholderUrl = (name: string) => {
    const text = encodeURIComponent(name);
    // neutral light bg with darker text
    return `https://dummyimage.com/800x360/edf2f7/1f2937.png&text=${text}`;
  };

  const GeneratedPreview = ({ comp }: { comp: UIComponent }) => {
    const hashString = (s: string) => {
      let h = 0;
      for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
      return h;
    };
    const seed = hashString(`${comp.library}-${comp.name}`);
    const palettes = [
      ['#2563eb', '#dbeafe', '#1e40af'],
      ['#7c3aed', '#ede9fe', '#5b21b6'],
      ['#059669', '#d1fae5', '#065f46'],
      ['#ea580c', '#ffedd5', '#9a3412'],
      ['#b91c1c', '#fee2e2', '#7f1d1d']
    ];
    const palette = palettes[seed % palettes.length];
    const [accent, bgSoft, accentDark] = palette;
    const layout = seed % 4; // 4 distinct layouts
    const tagText = (comp.tags || []).slice(0, 3).join(' • ');

    return (
      <svg width="100%" height="144" viewBox="0 0 800 360" className="rounded-md border" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="800" height="360" fill={bgSoft} />
        {/* Header bar */}
        <rect x="24" y="24" width="752" height="56" rx="10" fill="#fff" stroke="#e5e7eb" />
        <circle cx="52" cy="52" r="10" fill={accent} />
        <rect x="72" y="40" width="200" height="12" rx="6" fill="#0f172a" opacity="0.85" />
        <rect x="72" y="58" width="140" height="10" rx="5" fill="#334155" opacity="0.55" />

        {/* Body, varies by layout */}
        {layout === 0 && (
          <>
            <rect x="24" y="96" width="420" height="220" rx="12" fill="#fff" stroke="#e5e7eb" />
            <rect x="456" y="96" width="320" height="104" rx="12" fill="#fff" stroke="#e5e7eb" />
            <rect x="456" y="212" width="320" height="104" rx="12" fill="#fff" stroke="#e5e7eb" />
          </>
        )}
        {layout === 1 && (
          <>
            <rect x="24" y="96" width="752" height="140" rx="12" fill="#fff" stroke="#e5e7eb" />
            <rect x="24" y="246" width="240" height="70" rx="10" fill="#fff" stroke="#e5e7eb" />
            <rect x="276" y="246" width="240" height="70" rx="10" fill="#fff" stroke="#e5e7eb" />
            <rect x="528" y="246" width="248" height="70" rx="10" fill="#fff" stroke="#e5e7eb" />
          </>
        )}
        {layout === 2 && (
          <>
            <rect x="24" y="96" width="240" height="220" rx="12" fill="#fff" stroke="#e5e7eb" />
            <rect x="276" y="96" width="500" height="60" rx="12" fill="#fff" stroke="#e5e7eb" />
            <rect x="276" y="168" width="500" height="60" rx="12" fill="#fff" stroke="#e5e7eb" />
            <rect x="276" y="240" width="500" height="76" rx="12" fill="#fff" stroke="#e5e7eb" />
          </>
        )}
        {layout === 3 && (
          <>
            <rect x="24" y="96" width="752" height="220" rx="12" fill="#fff" stroke="#e5e7eb" />
            <circle cx="84" cy="168" r="18" fill={accent} />
            <circle cx="132" cy="168" r="10" fill={accentDark} />
            <rect x="180" y="156" width="240" height="12" rx="6" fill={accent} opacity="0.6" />
            <rect x="180" y="178" width="160" height="10" rx="5" fill={accentDark} opacity="0.5" />
          </>
        )}

        {/* Footer labels */}
        <text x="32" y="332" fontFamily="ui-sans-serif,system-ui" fontSize="20" fontWeight="700" fill="#0f172a">{comp.name}</text>
        <text x="32" y="354" fontFamily="ui-sans-serif,system-ui" fontSize="14" fill="#475569">{comp.category}</text>
        <text x="566" y="180" fontFamily="ui-sans-serif,system-ui" fontSize="12" fill="#475569">{tagText}</text>
      </svg>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">UI Component Library</h1>
              <p className="mt-2 text-gray-600">
                Discover and explore UI components from shadcn/ui and Tamagui
              </p>
            </div>
            <div className="flex items-center space-x-4">
              <button
                onClick={fetchComponents}
                disabled={loading}
                className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50"
              >
                <Download className="h-4 w-4" />
                <span>Refresh Components</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar - Filters */}
        <div className="w-80 border-r bg-gray-50 p-4 overflow-y-auto">
          <div className="space-y-6">
            {/* Search */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Search Components
              </label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type="text"
                  placeholder={searchMode === 'semantic' ? "Describe what you're looking for..." : "Search components..."}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
              
              {/* Search Mode Toggle */}
              <div className="mt-2">
                <div className="flex bg-gray-100 rounded-lg p-1">
                  <button
                    onClick={() => setSearchMode('text')}
                    className={`px-3 py-1 rounded text-xs font-medium transition-colors ${
                      searchMode === 'text' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    Text Search
                  </button>
                  <button
                    onClick={() => setSearchMode('semantic')}
                    className={`px-3 py-1 rounded text-xs font-medium transition-colors ${
                      searchMode === 'semantic' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    Semantic Search
                  </button>
                </div>
              </div>

              {/* Similarity Threshold for Semantic Search */}
              {searchMode === 'semantic' && (
                <div className="mt-3">
                  <label className="block text-xs font-medium text-gray-600 mb-1">
                    Similarity Threshold: {Math.round(similarityThreshold * 100)}%
                  </label>
                  <input
                    type="range"
                    min="0.1"
                    max="1"
                    step="0.1"
                    value={similarityThreshold}
                    onChange={(e) => setSimilarityThreshold(parseFloat(e.target.value))}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                  />
                  <div className="flex justify-between text-xs text-gray-500 mt-1">
                    <span>Less Similar</span>
                    <span>More Similar</span>
                  </div>
                </div>
              )}
            </div>

            {/* Library Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Library
              </label>
              <div className="space-y-2">
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="library"
                    value="all"
                    checked={selectedLibrary === 'all'}
                    onChange={(e) => setSelectedLibrary(e.target.value)}
                    className="mr-2"
                  />
                  All Libraries
                </label>
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="library"
                    value="shadcn"
                    checked={selectedLibrary === 'shadcn'}
                    onChange={(e) => setSelectedLibrary(e.target.value)}
                    className="mr-2"
                  />
                  shadcn/ui
                </label>
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="library"
                    value="tamagui"
                    checked={selectedLibrary === 'tamagui'}
                    onChange={(e) => setSelectedLibrary(e.target.value)}
                    className="mr-2"
                  />
                  Tamagui
                </label>
              </div>
            </div>

            {/* Category Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Category
              </label>
              <div className="space-y-2 max-h-40 overflow-y-auto">
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="category"
                    value="all"
                    checked={selectedCategory === 'all'}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="mr-2"
                  />
                  All Categories
                </label>
                {categories.map(category => (
                  <label key={category} className="flex items-center">
                    <input
                      type="radio"
                      name="category"
                      value={category}
                      checked={selectedCategory === category}
                      onChange={(e) => setSelectedCategory(e.target.value)}
                      className="mr-2"
                    />
                    {category}
                  </label>
                ))}
              </div>
            </div>

            {/* Tags Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Tags
              </label>
              <div className="flex flex-wrap gap-2 max-h-32 overflow-y-auto">
                {tags.slice(0, 20).map(tag => (
                  <button
                    key={tag}
                    onClick={() => {
                      setSelectedTags(prev => 
                        prev.includes(tag) 
                          ? prev.filter(t => t !== tag)
                          : [...prev, tag]
                      );
                    }}
                    className={`px-2 py-1 text-xs rounded-full ${
                      selectedTags.includes(tag)
                        ? 'bg-blue-100 text-blue-800'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 overflow-y-auto">
          <div className="p-6">
            {/* Stats */}
            <div className="mb-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-semibold text-gray-900">
                    {filteredComponents.length} Components
                  </h2>
                  <p className="text-sm text-gray-600">
                    {selectedLibrary === 'all' ? 'All libraries' : selectedLibrary} • 
                    {selectedCategory === 'all' ? ' All categories' : selectedCategory}
                  </p>
                </div>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => setShowCode(!showCode)}
                    className="flex items-center space-x-1 px-3 py-1 text-sm bg-gray-100 rounded-md hover:bg-gray-200"
                  >
                    <Code className="h-4 w-4" />
                    <span>{showCode ? 'Hide' : 'Show'} Code</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Loading State */}
            {loading && (
              <div className="flex justify-center items-center h-64">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                <span className="ml-3 text-lg">Loading components...</span>
              </div>
            )}

            {/* Error State */}
            {error && (
              <div className="text-center text-red-500 text-lg mt-8">
                {error}
              </div>
            )}

            {/* Components Grid */}
            {!loading && !error && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredComponents.map((component) => (
                  <div
                    key={component._id}
                    onClick={() => handleComponentClick(component)}
                    className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 hover:shadow-md transition-shadow cursor-pointer"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="font-semibold text-gray-900">{component.name}</h3>
                        <p className="text-sm text-gray-600">{component.category}</p>
                      </div>
                      <span className={`px-2 py-1 text-xs rounded-full ${
                        component.library === 'shadcn' 
                          ? 'bg-blue-100 text-blue-800' 
                          : 'bg-purple-100 text-purple-800'
                      }`}>
                        {component.library}
                      </span>
                    </div>

                    {/* Image preview (imageUrl or first <img> tag from code) */}
                    <div className="mb-3">
                      {component.imageUrl ? (
                        <img
                          src={component.imageUrl}
                          alt={`${component.name} preview`}
                          className="w-full h-36 object-cover rounded-md border"
                          loading="lazy"
                          onError={(e) => {
                            (e.currentTarget as HTMLImageElement).style.display = 'none';
                          }}
                        />
                      ) : (
                        (() => {
                          const imgTag = extractImgTagFromCode(component.code);
                          return imgTag ? (
                            <div
                              className="w-full h-36 rounded-md border overflow-hidden flex items-center justify-center bg-white"
                              dangerouslySetInnerHTML={{ __html: imgTag.replace('<img', '<img style="max-width:100%;max-height:100%;object-fit:contain;"') }}
                            />
                          ) : (
                            <GeneratedPreview comp={component} />
                          );
                        })()
                      )}
                    </div>

                    <p className="text-sm text-gray-700 mb-3 line-clamp-2">
                      {component.description}
                    </p>

                    {showCode && (
                      <div className="mb-3">
                        <pre className="text-xs bg-gray-50 p-2 rounded overflow-x-auto">
                          {component.code.substring(0, 100)}...
                        </pre>
                      </div>
                    )}

                    <div className="flex flex-wrap gap-1 mb-3">
                      {component.tags.slice(0, 3).map(tag => (
                        <span
                          key={tag}
                          className="px-2 py-1 text-xs bg-gray-100 text-gray-700 rounded"
                        >
                          {tag}
                        </span>
                      ))}
                      {component.tags.length > 3 && (
                        <span className="px-2 py-1 text-xs bg-gray-100 text-gray-700 rounded">
                          +{component.tags.length - 3}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center justify-between text-xs text-gray-500">
                      <span>{component.metadata.complexity}</span>
                      <div className="flex items-center space-x-2">
                        {component.metadata.accessibility && (
                          <span className="text-green-600">♿</span>
                        )}
                        {component.metadata.responsive && (
                          <span className="text-blue-600">📱</span>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Empty State */}
            {!loading && !error && filteredComponents.length === 0 && (
              <div className="text-center py-12">
                <Search className="mx-auto h-12 w-12 text-gray-400" />
                <h3 className="mt-2 text-sm font-medium text-gray-900">No components found</h3>
                <p className="mt-1 text-sm text-gray-500">
                  Try adjusting your search or filter criteria.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Component Detail Modal */}
      {selectedComponent && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">{selectedComponent.name}</h2>
                  <p className="text-gray-600">{selectedComponent.description}</p>
                </div>
                <button
                  onClick={() => setSelectedComponent(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  ✕
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  {/* Large preview in modal */}
                  {selectedComponent.imageUrl ? (
                    <img
                      src={selectedComponent.imageUrl}
                      alt={`${selectedComponent.name} preview large`}
                      className="w-full h-48 object-cover rounded-md border mb-4"
                    />
                  ) : (
                    (() => {
                      const imgTag = extractImgTagFromCode(selectedComponent.code);
                      return imgTag ? (
                        <div
                          className="w-full h-48 rounded-md border mb-4 overflow-hidden flex items-center justify-center bg-white"
                          dangerouslySetInnerHTML={{ __html: imgTag.replace('<img', '<img style="max-width:100%;max-height:100%;object-fit:contain;"') }}
                        />
                      ) : (
                        <div className="mb-4">
                          <GeneratedPreview comp={selectedComponent} />
                        </div>
                      );
                    })()
                  )}
                  <h3 className="font-semibold mb-2">Code</h3>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <pre className="text-sm overflow-x-auto">
                      {selectedComponent.code}
                    </pre>
                    <button
                      onClick={() => copyToClipboard(selectedComponent.code)}
                      className="mt-2 text-xs text-blue-600 hover:text-blue-800"
                    >
                      Copy Code
                    </button>
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold mb-2">Props</h3>
                  <div className="space-y-2">
                    {selectedComponent.props.map((prop, index) => (
                      <div key={index} className="text-sm">
                        <span className="font-medium">{prop.name}</span>
                        <span className="text-gray-500">: {prop.type}</span>
                        {prop.required && <span className="text-red-500 ml-1">*</span>}
                        <p className="text-gray-600 text-xs">{prop.description}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-6">
                <h3 className="font-semibold mb-2">Examples</h3>
                <div className="space-y-4">
                  {selectedComponent.examples.map((example, index) => (
                    <div key={index} className="border rounded-lg p-4">
                      <h4 className="font-medium text-sm mb-2">{example.title}</h4>
                      <pre className="text-sm bg-gray-50 p-2 rounded overflow-x-auto">
                        {example.code}
                      </pre>
                      <p className="text-xs text-gray-600 mt-1">{example.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}