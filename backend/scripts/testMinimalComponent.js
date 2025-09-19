#!/usr/bin/env node

import mongoose from 'mongoose';
import UIComponent from '../models/UIComponent.js';

async function testMinimalComponent() {
  console.log('🔍 Testing minimal component storage...\n');
  
  try {
    // Use default MongoDB connection
    const mongoUri = process.env.MONGO_URI || 'mongodb://localhost:27017/artifex';
    await mongoose.connect(mongoUri);
    console.log('✅ Connected to database');
    
    // Minimal test component with simple props
    const testComponent = {
      name: 'MinimalButton',
      library: 'tamagui',
      category: 'Form',
      description: 'A minimal button component',
      code: '<Button>Click me</Button>',
      props: [], // Empty array to test if the issue is with props structure
      examples: [],
      dependencies: [],
      tags: ['button'],
      isActive: true,
      version: '1.0.0',
      documentation: {
        usage: 'Basic usage',
        api: 'API',
        examples: 'Examples'
      },
      metadata: {
        size: 'small',
        complexity: 'simple',
        accessibility: true,
        responsive: true
      }
    };
    
    console.log('💾 Attempting to save minimal component...');
    console.log('📝 Props type:', typeof testComponent.props);
    console.log('📝 Props is array:', Array.isArray(testComponent.props));
    console.log('📝 Props length:', testComponent.props.length);
    
    const saved = await UIComponent.create(testComponent);
    console.log('✅ Component saved successfully with ID:', saved._id);
    
    // Clean up
    await UIComponent.findByIdAndDelete(saved._id);
    console.log('🗑️  Component cleaned up');
    
    // Now test with simple props
    console.log('\n🔧 Testing with simple props...');
    const testComponentWithProps = {
      ...testComponent,
      name: 'MinimalButtonWithProps',
      props: [
        { name: 'children', type: 'string', required: false, defaultValue: '', description: 'Button text' }
      ]
    };
    
    console.log('📝 Props type:', typeof testComponentWithProps.props);
    console.log('📝 Props is array:', Array.isArray(testComponentWithProps.props));
    console.log('📝 Props length:', testComponentWithProps.props.length);
    console.log('📝 Props content:', JSON.stringify(testComponentWithProps.props, null, 2));
    
    const saved2 = await UIComponent.create(testComponentWithProps);
    console.log('✅ Component with props saved successfully with ID:', saved2._id);
    
    // Clean up
    await UIComponent.findByIdAndDelete(saved2._id);
    console.log('🗑️  Component with props cleaned up');
    
    console.log('\n🎉 Minimal component test completed successfully');
    
  } catch (error) {
    console.error('❌ Error:', error.message);
    if (error.errors) {
      console.error('📋 Validation errors:');
      Object.keys(error.errors).forEach(key => {
        console.error(`  - ${key}: ${error.errors[key].message}`);
      });
    }
  }
  
  await mongoose.disconnect();
  process.exit(0);
}

testMinimalComponent();
