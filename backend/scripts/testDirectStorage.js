#!/usr/bin/env node

import mongoose from 'mongoose';
import UIComponent from '../models/UIComponent.js';

async function testDirectStorage() {
  console.log('🔍 Testing direct database storage...\n');
  
  try {
    // Use default MongoDB connection
    const mongoUri = process.env.MONGO_URI || 'mongodb://localhost:27017/artifex';
    await mongoose.connect(mongoUri);
    console.log('✅ Connected to database');
    
    // Test data with proper array structure
    const testComponent = {
      name: 'TestButton',
      library: 'tamagui',
      category: 'Form',
      description: 'Test button component',
      code: '<Button>Test</Button>',
      props: [
        { name: 'children', type: 'ReactNode', required: false, defaultValue: '', description: 'Child elements' },
        { name: 'variant', type: 'string', required: false, defaultValue: 'default', description: 'Button variant' }
      ],
      examples: [
        { title: 'Basic', code: '<Button>Test</Button>', description: 'Basic usage' }
      ],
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
    
    console.log('📝 Test component props type:', typeof testComponent.props);
    console.log('📝 Test component props is array:', Array.isArray(testComponent.props));
    console.log('📝 Test component props:', JSON.stringify(testComponent.props, null, 2));
    
    // Try to create the component
    console.log('\n💾 Attempting to save component...');
    const savedComponent = await UIComponent.create(testComponent);
    console.log('✅ Component saved successfully!');
    console.log('📄 Saved component ID:', savedComponent._id);
    console.log('📄 Saved component props type:', typeof savedComponent.props);
    console.log('📄 Saved component props is array:', Array.isArray(savedComponent.props));
    console.log('📄 Saved component props:', JSON.stringify(savedComponent.props, null, 2));
    
    // Clean up
    await UIComponent.findByIdAndDelete(savedComponent._id);
    console.log('🗑️  Test component cleaned up');
    
  } catch (error) {
    console.error('❌ Error:', error.message);
    if (error.errors) {
      console.error('📋 Validation errors:');
      Object.keys(error.errors).forEach(key => {
        console.error(`  - ${key}: ${error.errors[key].message}`);
      });
    }
  }
  
  process.exit(0);
}

testDirectStorage();
