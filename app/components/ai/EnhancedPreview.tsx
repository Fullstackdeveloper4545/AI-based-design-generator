'use client'

import React, { useState, useCallback } from 'react'
import { 
  Eye, 
  Code, 
  Zap, 
  Smartphone, 
  Tablet, 
  Monitor, 
  RefreshCw, 
  Copy, 
  Download 
} from 'lucide-react'
import { Button } from './ui/Button'
import { Card, CardContent } from './ui/Card'
import { Badge } from './ui/Badge'

interface EnhancedPreviewProps {
  generatedCode: string
  generatedHtmlCode: string
  isGenerating: boolean
}

const optimizedTransform = (code: string): string => {
  let transformed = code
    .replace(/import\s+.*?from\s+['"][^'"]*['"];?\s*/g, '')
    .replace(/export\s+(default\s+)?\w+;?\s*$/g, '')
    // Strip ESM export keywords so Babel can eval in non-module context
    .replace(/export\s+default\s+/g, '')
    .replace(/export\s+(const|function|class)\s+/g, '$1 ')
    .replace(/:\s*\w+(\[\])?\s*/g, ' ')
    .replace(/interface\s+\w+\s*\{[^}]*\}/g, '')
    .replace(/type\s+\w+\s*=\s*[^;]+;?/g, '')
    .replace(/(\w+)\s*(!==|===)\s*(\w+)(?=\s*[,}])/g, '$1: $2 === "!==" ? !$3 : $3')

  // Fix common syntax errors
  transformed = transformed
    .replace(/id\s+\.now\(\)/g, 'id: Date.now()')
    .replace(/\{\s*id\s+\.now\(\)\.toString\(\)/g, '{ id: Date.now().toString()')
    .replace(/\{\s*id\s*\.now\(\)/g, '{ id: Date.now()')
    .replace(/Date\.now\(\)\.toString\(\)\s*,\s*text\s*,/g, 'Date.now().toString(), text,')
    .replace(/Date\.now\(\)\.toString\(\)\s*,\s*(\w+)\s*,/g, 'Date.now().toString(), $1,')
    .replace(/,\s*text\s*,\s*sender/g, ', text, sender')
    .replace(/\{\s*(\w+)\s+(\w+)\s*:/g, '{ $1: $2,')

  const hasHooks = transformed.includes('useState') || transformed.includes('useEffect')
  const hasHookDeclaration = /const\s*\{\s*(useState|useEffect)[^}]*\}\s*=\s*React;/.test(transformed)
  
  if (hasHooks && !hasHookDeclaration) {
    const hooks = []
    if (transformed.includes('useState')) hooks.push('useState')
    if (transformed.includes('useEffect')) hooks.push('useEffect')
    transformed = `const { ${hooks.join(', ')} } = React;\n${transformed}`
  }

  // Find component name and make it globally available
  // Detect various component declarations and expose on window for rendering
  let componentName: string | null = null
  const matchConst = transformed.match(/const\s+([A-Z]\w*)\s*=\s*/)
  const matchExportFunc = transformed.match(/export\s+function\s+([A-Z]\w*)\s*\(/)
  const matchFunc = transformed.match(/function\s+([A-Z]\w*)\s*\(/)
  const matchExportDefaultConst = transformed.match(/export\s+default\s+function\s+([A-Z]\w*)?\s*\(/)
  if (matchExportFunc) componentName = matchExportFunc[1]
  else if (matchConst) componentName = matchConst[1]
  else if (matchFunc) componentName = matchFunc[1]
  else if (matchExportDefaultConst && matchExportDefaultConst[1]) componentName = matchExportDefaultConst[1]
  if (componentName) {
    transformed += `\n\n// Make component globally available\nwindow.${componentName} = ${componentName};`
  }

  return transformed
}

const generateOptimizedHTML = (code: string): string => {
  const transformedCode = optimizedTransform(code)
  
  return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Component Preview</title>
    <script src="https://unpkg.com/react@18/umd/react.development.js"></script>
    <script src="https://unpkg.com/react-dom@18/umd/react-dom.development.js"></script>
    <script src="https://unpkg.com/@babel/standalone/babel.min.js"></script>
    <script src="https://cdn.tailwindcss.com"></script>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: system-ui, -apple-system, sans-serif; background: #ffffff; }
        #root { width: 100%; min-height: 100vh; display: flex; align-items: center; justify-content: center; }
        .preview-container { width: 100%; max-width: 100%; overflow: hidden; }
    </style>
</head>
<body>
    <div id="root"></div>
    <script type="text/babel">
        try {
            // Lightweight shims for UI libs referenced in generated code
            const YStack = ({ children, className = '', style = {}, ...props }) => 
                React.createElement('div', {
                    className: \`flex flex-col \${className}\`,
                    style,
                    ...props
                }, children);

            const Card = ({ children, className = '', style = {}, ...props }) => 
                React.createElement('div', {
                    className: \`rounded-lg border bg-white shadow \${className}\`,
                    style,
                    ...props
                }, children);

            const ButtonShim = ({ children, className = '', style = {}, ...props }) => 
                React.createElement('button', {
                    className: \`inline-flex items-center justify-center rounded-md px-4 py-2 text-sm font-medium bg-blue-600 text-white hover:bg-blue-700 transition \${className}\`,
                    style,
                    ...props
                }, children);
            const Button = ButtonShim;

            const Input = ({ className = '', style = {}, ...props }) => 
                React.createElement('input', {
                    className: \`flex h-10 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 \${className}\`,
                    style,
                    ...props
                });

            // React Native to Web component mappings
            const View = ({ children, className = '', style = {}, ...props }) => 
                React.createElement('div', {
                    className,
                    style: { display: 'flex', flexDirection: 'column', ...style },
                    ...props
                }, children);

            const Text = ({ children, className = '', style = {}, ...props }) => 
                React.createElement('span', {
                    className,
                    style: { display: 'block', color: '#1f2937', ...style },
                    ...props
                }, children);

            const TouchableOpacity = ({ children, onPress, className = '', style = {}, ...props }) => 
                React.createElement('button', {
                    onClick: onPress,
                    className: \`cursor-pointer transition-all duration-200 hover:scale-105 active:scale-95 \${className}\`,
                    style,
                    ...props
                }, children);

            const TextInput = ({ onChangeText, className = '', style = {}, ...props }) => 
                React.createElement('input', {
                    onChange: (e) => onChangeText?.(e.target.value),
                    className: \`border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 \${className}\`,
                    style,
                    ...props
                });

            const Image = ({ source, className = '', style = {}, ...props }) => {
                const src = typeof source === 'string' ? source : source?.uri || source?.url || 'https://picsum.photos/150/150';
                return React.createElement('img', {
                    src,
                    className,
                    style: { maxWidth: '100%', height: 'auto', ...style },
                    ...props
                });
            };

            const ScrollView = ({ children, className = '', style = {}, ...props }) => 
                React.createElement('div', {
                    className: \`overflow-y-auto \${className}\`,
                    style: { maxHeight: '100%', ...style },
                    ...props
                }, children);

            const FlatList = ({ data, renderItem, keyExtractor, className = '', style = {}, ...props }) => 
                React.createElement('div', {
                    className,
                    style,
                    ...props
                }, data?.map((item, index) => 
                    React.createElement('div', { key: keyExtractor ? keyExtractor(item, index) : index },
                        renderItem({ item, index })
                    )
                ));

            const Alert = {
                alert: (title, message) => {
                    const modal = document.createElement('div');
                    modal.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50';
                    modal.innerHTML = \`
                        <div class="bg-white p-6 rounded-lg shadow-xl max-w-sm mx-4">
                            <h3 class="text-lg font-semibold mb-2">\${title}</h3>
                            <p class="text-gray-600 mb-4">\${message}</p>
                            <button onclick="this.closest('.fixed').remove()" 
                                class="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 w-full">
                                OK
                            </button>
                        </div>
                    \`;
                    document.body.appendChild(modal);
                }
            };

            // Generated component code
            ${transformedCode}

            // Auto-detect and render component
            console.log('🔍 Looking for components...');
            const codeForDebug = \`${transformedCode}\`;
            console.log('📝 Transformed code:', codeForDebug);
            console.log('🎯 Available window properties:', Object.keys(window).filter(k => /^[A-Z]/.test(k)));
            
            // Wait a moment for the code to be evaluated
            setTimeout(() => {
                try {
                    // Find component on window object
                    const componentNames = Object.keys(window).filter(key => 
                        typeof window[key] === 'function' && 
                        /^[A-Z]/.test(key) && 
                        key !== 'React' && key !== 'ReactDOM' &&
                        !['View', 'Text', 'TouchableOpacity', 'TextInput', 'Image', 'ScrollView', 'FlatList', 'Alert'].includes(key)
                    );
                    
                    console.log('🎯 Found components:', componentNames);
                    
                    const ComponentToRender = componentNames.length > 0 ? window[componentNames[0]] : null;
                    
                    if (ComponentToRender) {
                        console.log('✅ Rendering component:', componentNames[0]);
                        const root = ReactDOM.createRoot(document.getElementById('root'));
                        root.render(React.createElement('div', { className: 'preview-container' },
                            React.createElement(ComponentToRender)
                        ));
                    } else {
                        console.log('❌ No component found to render');
                        console.log('📝 Full code for debug:', codeForDebug);
                        document.getElementById('root').innerHTML = \`
                            <div class="p-8 text-center max-w-2xl mx-auto">
                                <div class="text-red-500 font-semibold mb-2 text-lg">⚠️ Component Not Found</div>
                                <div class="text-sm text-gray-600 mb-4">The generated component could not be rendered. This might be due to syntax errors.</div>
                                <div class="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-4">
                                    <div class="text-yellow-800 font-medium mb-2">🔧 Debug Information:</div>
                                    <div class="text-xs text-yellow-700">
                                        <div>• Available components: \${componentNames.join(', ') || 'None'}</div>
                                        <div>• Code length: \${codeForDebug.length} characters</div>
                                        <div>• Syntax check: \${codeForDebug.includes('const') ? '✅' : '❌'}</div>
                                    </div>
                                </div>
                                <details class="text-xs text-left">
                                    <summary class="cursor-pointer text-blue-600 hover:text-blue-800 font-medium">📋 Show Generated Code</summary>
                                    <pre class="mt-2 p-3 bg-gray-100 rounded text-xs overflow-auto max-h-60 border">\${codeForDebug}</pre>
                                </details>
                            </div>
                        \`;
                    }
                } catch (renderError) {
                    console.error('Render error:', renderError);
                    document.getElementById('root').innerHTML = \`
                        <div class="p-8 text-center">
                            <div class="text-red-500 font-semibold mb-2">❌ Render Error</div>
                            <div class="text-sm text-gray-600 mb-4">\${renderError.message}</div>
                            <details class="text-xs">
                                <summary class="cursor-pointer text-blue-600">Show Details</summary>
                                <pre class="mt-2 p-2 bg-gray-100 rounded">\${renderError.stack}</pre>
                            </details>
                        </div>
                    \`;
                }
            }, 100);
            

        } catch (error) {
            console.error('Preview error:', error);
            document.getElementById('root').innerHTML = \`
                <div class="p-8 bg-red-50 border border-red-200 rounded-lg m-4 max-w-md">
                    <div class="text-red-600 font-semibold mb-2">Preview Error</div>
                    <div class="text-red-500 text-sm">\${error.message}</div>
                </div>
            \`;
        }
    </script>
</body>
</html>`
}

export default function EnhancedPreview({ generatedCode, generatedHtmlCode, isGenerating }: EnhancedPreviewProps) {
  const [viewMode, setViewMode] = useState<'preview' | 'code'>('preview')
  const [deviceSize, setDeviceSize] = useState<'mobile' | 'tablet' | 'desktop'>('mobile')
  const [retryCount, setRetryCount] = useState(0)

  const handleRetry = useCallback(() => {
    setRetryCount(prev => prev + 1)
  }, [])

  const handleCopy = useCallback(() => {
    if (generatedCode) {
      navigator.clipboard.writeText(generatedCode)
    }
  }, [generatedCode])

  const handleDownload = useCallback(() => {
    if (generatedCode) {
      const blob = new Blob([generatedCode], { type: 'text/plain' })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = 'component.tsx'
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
      URL.revokeObjectURL(url)
    }
  }, [generatedCode])

  const deviceStyles = {
    mobile: { width: '375px', height: '667px' },
    tablet: { width: '768px', height: '1024px' },
    desktop: { width: '100%', height: '600px' }
  }

  // Use HTML code for preview if available, otherwise fallback to TSX transformation
  const previewHTML = generatedHtmlCode || (generatedCode ? generateOptimizedHTML(generatedCode) : '')

  return (
    <div className="h-full flex flex-col bg-gradient-to-br from-white via-blue-50/30 to-indigo-50/50">
      {/* Clean Preview Header */}
      <div className="bg-white border-b p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
              <Zap className="w-4 h-4 text-white" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-gray-900">Live Preview</h2>
              <p className="text-sm text-gray-600">Component rendering</p>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            {/* Device Controls */}
            <div className="flex bg-gray-100 rounded-lg p-1">
              <button
                onClick={() => setDeviceSize('mobile')}
                className={`px-3 py-1 rounded text-xs font-medium transition-colors ${
                  deviceSize === 'mobile' ? 'bg-blue-500 text-white' : 'text-gray-600 hover:bg-gray-200'
                }`}
              >
                Mobile
              </button>
              <button
                onClick={() => setDeviceSize('tablet')}
                className={`px-3 py-1 rounded text-xs font-medium transition-colors ${
                  deviceSize === 'tablet' ? 'bg-blue-500 text-white' : 'text-gray-600 hover:bg-gray-200'
                }`}
              >
                Tablet
              </button>
              <button
                onClick={() => setDeviceSize('desktop')}
                className={`px-3 py-1 rounded text-xs font-medium transition-colors ${
                  deviceSize === 'desktop' ? 'bg-blue-500 text-white' : 'text-gray-600 hover:bg-gray-200'
                }`}
              >
                Desktop
              </button>
            </div>

            {/* Action Buttons */}
            <button
              onClick={handleRetry}
              className="px-3 py-1 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded text-sm transition-colors"
            >
              Refresh
            </button>
          </div>
        </div>
      </div>

      {/* Enhanced Content Area */}
      <div className="flex-1 p-6 flex flex-col min-h-0">
        {/* Clean Tab Navigation */}
        <div className="mb-6">
          <div className="flex bg-white/80 backdrop-blur-sm rounded-xl p-1 shadow-md border border-gray-200 w-fit">
            <button
              onClick={() => setViewMode('preview')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all font-medium text-sm ${
                viewMode === 'preview'
                  ? 'bg-blue-500 text-white shadow-md'
                  : 'text-gray-600 hover:bg-blue-50 hover:text-blue-700'
              }`}
            >
              <Eye className="w-4 h-4" />
              Preview
            </button>
            <button
              onClick={() => setViewMode('code')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all font-medium text-sm ${
                viewMode === 'code'
                  ? 'bg-blue-500 text-white shadow-md'
                  : 'text-gray-600 hover:bg-blue-50 hover:text-blue-700'
              }`}
            >
              <Code className="w-4 h-4" />
              Code
            </button>
          </div>
        </div>

        {/* Enhanced Preview Content */}
        {viewMode === 'preview' && (
          <div className="flex-1 bg-gradient-to-br from-white to-gray-50 rounded-2xl shadow-xl border border-gray-200 overflow-hidden min-h-0">
            <div className="h-full flex items-center justify-center p-8 overflow-auto">
              {isGenerating ? (
                <div className="flex flex-col items-center gap-6">
                  <div className="relative">
                    <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" />
                    <div className="absolute inset-0 w-16 h-16 border-4 border-blue-200 rounded-full animate-pulse" />
                  </div>
                  <div className="text-center">
                    <h3 className="text-lg font-semibold text-gray-800 mb-2">Generating Component</h3>
                    <p className="text-gray-600">Creating your UI component...</p>
                  </div>
                </div>
                ) : !generatedCode.trim() && !generatedHtmlCode.trim() ? (
                <div className="flex flex-col items-center gap-6 text-center max-w-md">
                  <div className="w-24 h-24 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-full flex items-center justify-center shadow-lg">
                    <Eye className="w-12 h-12 text-blue-500" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-800 mb-2">Ready to Preview</h3>
                    <p className="text-gray-600 leading-relaxed">
                      Generate a component using the chat interface to see a live preview here.
                    </p>
                  </div>
                </div>
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <div 
                    className="bg-white rounded-xl shadow-2xl border border-gray-300 overflow-hidden transition-all duration-500 hover:shadow-3xl"
                    style={deviceStyles[deviceSize]}
                  >
                    <iframe
                      key={`${generatedCode.slice(0, 50)}-${retryCount}`}
                      srcDoc={previewHTML}
                      className="w-full h-full border-0"
                      sandbox="allow-scripts allow-same-origin"
                      title="Component Preview"
                    />
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Enhanced Code View */}
        {viewMode === 'code' && (
          <div className="flex-1 bg-gradient-to-br from-gray-50 to-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden min-h-0">
            <div className="h-full flex flex-col">
              <div className="flex items-center justify-between p-6 border-b border-gray-200 bg-white/50 backdrop-blur-sm">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-gradient-to-r from-green-500 to-emerald-600 rounded-lg flex items-center justify-center">
                    <Code className="w-4 h-4 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-800">Component Code</h3>
                  <Badge variant="outline" className="bg-green-100 text-green-800 border-green-200">
                    React Native
                  </Badge>
                </div>
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={handleCopy}
                  className="bg-white/80 backdrop-blur-sm border-gray-200 hover:bg-green-50 hover:border-green-300 transition-all shadow-sm"
                >
                  <Copy className="w-4 h-4 mr-2" />
                  Copy Code
                </Button>
              </div>
              <div className="flex-1 p-6 overflow-hidden">
                <div className="h-full bg-gray-900 rounded-xl shadow-inner border border-gray-300 flex flex-col">
                  <div className="flex items-center gap-2 px-4 py-3 bg-gray-800 border-b border-gray-700 flex-shrink-0">
                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                    <span className="ml-4 text-gray-400 text-sm font-mono">component.tsx</span>
                  </div>
                  <div className="flex-1 overflow-auto scrollbar-thin scrollbar-thumb-gray-600 scrollbar-track-gray-800">
                    <pre className="p-6 text-sm font-mono text-gray-300 leading-relaxed whitespace-pre-wrap">
                      <code className="language-typescript">
                        {generatedCode || (
                          <div className="flex flex-col items-center justify-center h-64 text-gray-500">
                            <Code className="w-16 h-16 mb-4 opacity-50" />
                            <p className="text-center">No code generated yet...</p>
                            <p className="text-xs text-center mt-2 opacity-70">Generate a component to see the code here</p>
                          </div>
                        )}
                      </code>
                    </pre>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  )
}
