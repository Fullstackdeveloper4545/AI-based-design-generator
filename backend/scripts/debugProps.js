#!/usr/bin/env node

import ComponentFetcher from '../services/componentFetcher.js';

async function debugProps() {
  console.log('🔍 Debugging props generation...\n');
  
  const fetcher = new ComponentFetcher();
  
  // Test Tamagui props generation
  console.log('1. Testing Tamagui props generation:');
  const tamaguiProps = fetcher.generateTamaguiProps('Button');
  console.log('Type:', typeof tamaguiProps);
  console.log('Is Array:', Array.isArray(tamaguiProps));
  console.log('Length:', tamaguiProps.length);
  console.log('First prop:', tamaguiProps[0]);
  console.log('JSON:', JSON.stringify(tamaguiProps, null, 2));
  
  // Test shadcn props generation
  console.log('\n2. Testing shadcn props generation:');
  const shadcnProps = fetcher.extractPropsFromCode(`
    interface ButtonProps {
      children?: React.ReactNode;
      variant?: 'default' | 'destructive';
      size?: 'sm' | 'lg';
    }
  `);
  console.log('Type:', typeof shadcnProps);
  console.log('Is Array:', Array.isArray(shadcnProps));
  console.log('Length:', shadcnProps.length);
  console.log('First prop:', shadcnProps[0]);
  console.log('JSON:', JSON.stringify(shadcnProps, null, 2));
  
  // Test component creation
  console.log('\n3. Testing component creation:');
  const testComponent = {
    name: 'TestButton',
    library: 'tamagui',
    category: 'Form',
    description: 'Test button component',
    code: '<Button>Test</Button>',
    props: tamaguiProps,
    examples: [{ title: 'Basic', code: '<Button>Test</Button>', description: 'Basic usage' }],
    dependencies: ['@tamagui/core'],
    tags: ['button', 'tamagui', 'form'],
    isActive: true,
    version: '1.0.0',
    documentation: {
      usage: 'https://tamagui.dev/docs/components/button',
      api: 'https://tamagui.dev/docs/components/button',
      examples: 'https://tamagui.dev/docs/components/button'
    },
    metadata: {
      size: 'small',
      complexity: 'simple',
      accessibility: true,
      responsive: true
    }
  };
  
  console.log('Component props type:', typeof testComponent.props);
  console.log('Component props is array:', Array.isArray(testComponent.props));
  console.log('Component props length:', testComponent.props.length);
  console.log('Component props JSON:', JSON.stringify(testComponent.props, null, 2));
}

debugProps().catch(console.error);
