import { NextRequest, NextResponse } from 'next/server'
import OpenAI from 'openai'
import { componentRegistry as registry, screenTemplates, validateComponentProps } from '../../../lib/ai/componentRegistry'

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || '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',
})

// Enhanced code conversion function for better compatibility
function convertCodeForPreview(code: string): string {
  // Remove all import statements except React
  code = code.replace(/import\s+.*?from\s+['"][^'"]*['"];?\s*/g, '')
  
  // Remove TypeScript interfaces and type annotations
  code = code.replace(/interface\s+\w+\s*\{[^}]*\}/g, '')
  code = code.replace(/:\s*React\.ReactNode/g, '')
  code = code.replace(/:\s*string/g, '')
  code = code.replace(/:\s*number/g, '')
  code = code.replace(/:\s*boolean/g, '')
  code = code.replace(/:\s*\([^)]*\)\s*=>\s*void/g, '')
  code = code.replace(/:\s*React\.ChangeEvent<HTMLInputElement>/g, '')
  code = code.replace(/:\s*React\.FormEvent<HTMLFormElement>/g, '')
  code = code.replace(/:\s*React\.FormEvent/g, '')
  
  // Remove ReactDOM.render calls
  code = code.replace(/ReactDOM\.render\([^)]+\);?\s*$/g, '')
  code = code.replace(/ReactDOM\.render\([^)]+\);?\s*$/gm, '')
  
  // Remove export statements
  code = code.replace(/export\s+default\s+\w+;?\s*$/g, '')
  
  // Remove existing React hook declarations to prevent duplicates
  code = code.replace(/const\s*\{\s*[^}]*useState[^}]*\}\s*=\s*React;?\s*/g, '')
  code = code.replace(/const\s*\{\s*[^}]*useEffect[^}]*\}\s*=\s*React;?\s*/g, '')
  code = code.replace(/const\s*\{\s*[^}]*useCallback[^}]*\}\s*=\s*React;?\s*/g, '')
  code = code.replace(/const\s*\{\s*[^}]*useMemo[^}]*\}\s*=\s*React;?\s*/g, '')
  code = code.replace(/const\s*\{\s*[^}]*useRef[^}]*\}\s*=\s*React;?\s*/g, '')
  
  // Add React hooks if used
  const hooksUsed = []
  if (code.includes('useState')) hooksUsed.push('useState')
  if (code.includes('useEffect')) hooksUsed.push('useEffect')
  if (code.includes('useCallback')) hooksUsed.push('useCallback')
  if (code.includes('useMemo')) hooksUsed.push('useMemo')
  if (code.includes('useRef')) hooksUsed.push('useRef')
  
  if (hooksUsed.length > 0) {
    code = `const { ${hooksUsed.join(', ')} } = React;\n` + code
  }
  
  // Fix template literals and className issues
  code = code.replace(/className=\{`\$\{([^}]*)\}([^`]*)`\}/g, (match, expr, classes) => {
    if (expr.includes('?')) {
      const [condition, trueClass, falseClass] = expr.split(/[?:]/).map((s: string) => s.trim())
      return `className={${condition} ? '${trueClass.replace(/['"]/g, '')} ${classes}' : '${falseClass.replace(/['"]/g, '')} ${classes}'}`
    }
    return `className="${classes}"`
  })
  
  // Fix icon name conflicts
  code = code.replace(/\bGrid\b(?=\s*size)/g, 'GridIcon')
  code = code.replace(/\bList\b(?=\s*size)/g, 'ListIcon')
  code = code.replace(/\bMap\b(?=\s*size)/g, 'MapIcon')
  code = code.replace(/\bTable\b(?=\s*size)/g, 'TableIcon')
  code = code.replace(/\bLink\b(?=\s*size)/g, 'LinkIcon')
  code = code.replace(/\bImage\b(?=\s*size)/g, 'ImageIcon')
  code = code.replace(/\bEye\b(?=\s*size)/g, 'EyeIcon')
  
  // Clean up extra whitespace
  code = code.replace(/\n\s*\n\s*\n/g, '\n\n').trim()
  
  return code
}

export async function POST(request: NextRequest) {
  try {
    const { prompt } = await request.json()

    if (!prompt) {
      return NextResponse.json({ error: 'Prompt is required' }, { status: 400 })
    }

    if (!process.env.OPENAI_API_KEY && !openai.apiKey) {
      return NextResponse.json({ error: 'OpenAI API key not configured' }, { status: 500 })
    }

    const systemPrompt = `You are an expert React developer. Generate complete, executable React components.

CRITICAL: Respond with ONLY a valid JSON object. No other text. The code must be COMPLETE and EXECUTABLE.

JSON format:
{
  "explanation": "Brief description of what you created",
  "tsxCode": "Complete React TSX component code with escaped newlines as \\n",
  "htmlCode": "Complete HTML/Bootstrap code with escaped newlines as \\n"
}

DUAL CODE GENERATION REQUIREMENTS:

**TSX VERSION (React Web):**
1. Use React hooks: useState, useEffect, useCallback
2. Use standard HTML elements: div, button, input, form, etc.
3. Use Tailwind CSS classes for styling
4. Use onClick for buttons
5. Use onChange for inputs
6. Create functional components with hooks
7. Make components interactive, modern, and beautiful
8. Use Lucide React icons when needed
9. Export the component as default

**HTML/Bootstrap VERSION (Web Preview):**
1. Use Bootstrap 5 CDN: https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css
2. Use Bootstrap 5 JavaScript: https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js
3. Use Bootstrap classes: container, row, col, btn, form-control, card, etc.
4. Use vanilla JavaScript for interactivity (no React)
5. Make it responsive with Bootstrap grid system
6. Include proper HTML structure and semantic elements
7. Add JavaScript event listeners for interactivity

**BOTH VERSIONS MUST:**
- Have identical visual appearance and functionality
- Be interactive and responsive
- Include proper error handling and validation
- Use modern patterns and best practices
- Be production-ready and efficient

Generate a complete, functional React component based on this request: "${prompt}"`

    // Use OpenAI with proper error handling
    const completion = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: prompt }
      ],
      max_completion_tokens: 8000,
      temperature: 0.2,
    })

    const response = completion.choices[0]?.message?.content || ''
    console.log('Raw response length:', response.length)
    console.log('Raw response preview:', response.substring(0, 200))

    // Enhanced JSON parsing with better error handling
    let explanation = ''
    let tsxCode = ''
    let htmlCode = ''
    
    try {
      // Clean the response
      let cleanResponse = response.trim()
      
      // Remove markdown code blocks
      if (cleanResponse.startsWith('```json')) {
        cleanResponse = cleanResponse.replace(/^```json\s*/, '').replace(/\s*```$/, '')
      } else if (cleanResponse.startsWith('```')) {
        cleanResponse = cleanResponse.replace(/^```\s*/, '').replace(/\s*```$/, '')
      }
      
      // Try to parse JSON
      const parsed = JSON.parse(cleanResponse)
      explanation = parsed.explanation || 'Generated UI component'
      tsxCode = parsed.tsxCode || parsed.code || '' // Fallback to 'code' for backward compatibility
      htmlCode = parsed.htmlCode || ''
      
      console.log('JSON parsing successful')
      console.log('Explanation length:', explanation.length)
      console.log('TSX Code length:', tsxCode.length)
      console.log('HTML Code length:', htmlCode.length)
      
    } catch (error) {
      console.log('JSON parse error:', error)
      
      // Enhanced manual extraction
      try {
        // Find explanation field
        const explanationMatch = response.match(/"explanation":\s*"([^"]*(?:\\.[^"]*)*)"/)
        if (explanationMatch) {
          explanation = explanationMatch[1].replace(/\\n/g, '\n').replace(/\\"/g, '"').replace(/\\\\/g, '\\')
        }
        
        // Find tsxCode field
        const tsxCodeMatch = response.match(/"tsxCode":\s*"([^"]*(?:\\.[^"]*)*)"/)
        if (tsxCodeMatch) {
          tsxCode = tsxCodeMatch[1].replace(/\\n/g, '\n').replace(/\\"/g, '"').replace(/\\\\/g, '\\')
        }
        
        // Find htmlCode field
        const htmlCodeMatch = response.match(/"htmlCode":\s*"([^"]*(?:\\.[^"]*)*)"/)
        if (htmlCodeMatch) {
          htmlCode = htmlCodeMatch[1].replace(/\\n/g, '\n').replace(/\\"/g, '"').replace(/\\\\/g, '\\')
        }
        
        // Fallback: Find code field - handle multiline strings better
        const codeMatch = response.match(/"code":\s*"([^"]*(?:\\.[^"]*)*)"/)
        if (codeMatch && !tsxCode) {
          tsxCode = codeMatch[1].replace(/\\n/g, '\n').replace(/\\"/g, '"').replace(/\\\\/g, '\\')
        }
        
        console.log('Manual extraction successful')
        console.log('Explanation:', explanation.substring(0, 100))
        console.log('TSX Code length:', tsxCode.length)
        console.log('HTML Code length:', htmlCode.length)
        
      } catch (extractError) {
        console.log('Manual extraction failed:', extractError)
        
        // Fallback: treat entire response as TSX code
        tsxCode = response
        explanation = 'Generated UI component using Tamagui and shadcn/ui'
      }
    }

    // Validate we have at least one code version
    if ((!tsxCode || tsxCode.trim().length === 0) && (!htmlCode || htmlCode.trim().length === 0)) {
      throw new Error('No code generated')
    }

    // Clean up the TSX code
    if (tsxCode) {
      tsxCode = tsxCode
        .replace(/import\s+['"][^'"]*\.css['"];?\s*/g, '')
        .replace(/import\s+['"][^'"]*\.scss['"];?\s*/g, '')
        .replace(/interface\s+\w+\s*\{[^}]*\}/g, '')
        .replace(/:\s*React\.ReactNode/g, '')
        .replace(/:\s*string/g, '')
        .replace(/:\s*number/g, '')
        .replace(/:\s*boolean/g, '')
        .replace(/:\s*\([^)]*\)\s*=>\s*void/g, '')
        .replace(/:\s*React\.ChangeEvent<HTMLInputElement>/g, '')
        .replace(/:\s*React\.FormEvent<HTMLFormElement>/g, '')
        .replace(/:\s*React\.FormEvent/g, '')
        .trim()

      // Ensure React hooks are available
      if (!tsxCode.includes('const { useState') && !tsxCode.includes('import React') && !tsxCode.includes('const React')) {
        if (tsxCode.includes('useState') || tsxCode.includes('useEffect')) {
          tsxCode = 'const { useState, useEffect } = React;\n' + tsxCode
        }
      }

      // Final code conversion for preview compatibility
      console.log('TSX Code before conversion length:', tsxCode.length)
      tsxCode = convertCodeForPreview(tsxCode)
      console.log('TSX Code after conversion length:', tsxCode.length)
    }

    // Clean up the HTML code
    if (htmlCode) {
      htmlCode = htmlCode.trim()
      console.log('HTML Code length:', htmlCode.length)
    }

    // Final validation
    if ((!tsxCode || tsxCode.trim().length === 0) && (!htmlCode || htmlCode.trim().length === 0)) {
      throw new Error('No code generated')
    }

    // Ensure we have valid code
    if (tsxCode && !tsxCode.includes('const ') && !tsxCode.includes('function ') && !tsxCode.includes('export')) {
      throw new Error('Generated TSX code is not a valid React component')
    }

    console.log('Successfully generated code:', {
      explanationLength: explanation.length,
      tsxCodeLength: tsxCode.length,
      htmlCodeLength: htmlCode.length,
      hasValidTsxCode: tsxCode.length > 0,
      hasValidHtmlCode: htmlCode.length > 0
    })

    return NextResponse.json({ 
      explanation: explanation || 'Generated component successfully',
      code: tsxCode, // Keep 'code' for backward compatibility
      tsxCode: tsxCode,
      htmlCode: htmlCode,
      success: true 
    })

  } catch (error) {
    console.error('Error generating code:', error)
    return NextResponse.json(
      { 
        error: 'Failed to generate code', 
        details: error instanceof Error ? error.message : 'Unknown error',
        success: false 
      }, 
      { status: 500 }
    )
  }
}
