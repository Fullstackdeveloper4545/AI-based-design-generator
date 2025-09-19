#!/usr/bin/env node

import mongoose from 'mongoose';
import UIComponent from '../models/UIComponent.js';

async function testSimpleComponent() {
  console.log('🔍 Testing simple component storage...\n');
  
  try {
    // Use default MongoDB connection
    const mongoUri = process.env.MONGO_URI || 'mongodb://localhost:27017/artifex';
    await mongoose.connect(mongoUri);
    console.log('✅ Connected to database');
    
    // Simple test component
    const testComponent = {
      name: 'TestButton',
      library: 'tamagui',
      category: 'Form',
      description: 'A test button component',
      code: '<Button>Click me</Button>',
      props: [
        { name: 'children', type: 'ReactNode', required: false, defaultValue: '', description: 'Button content' }
      ],
      examples: [
        { title: 'Basic', code: '<Button>Click me</Button>', description: 'Basic usage' }
      ],
      dependencies: ['@tamagui/core'],
      tags: ['button', 'form'],
      isActive: true,
      version: '1.0.0',
      documentation: {
        usage: 'Basic button usage',
        api: 'Button API',
        examples: 'Button examples'
      },
      metadata: {
        size: 'small',
        complexity: 'simple',
        accessibility: true,
        responsive: true
      }
    };
    
    console.log('💾 Attempting to save test component...');
    console.log('📝 Props type:', typeof testComponent.props);
    console.log('📝 Props is array:', Array.isArray(testComponent.props));
    console.log('📝 Props length:', testComponent.props.length);
    console.log('📝 Props content:', JSON.stringify(testComponent.props, null, 2));
    
    const saved = await UIComponent.create(testComponent);
    console.log('✅ Component saved successfully with ID:', saved._id);
    console.log('📄 Saved props type:', typeof saved.props);
    console.log('📄 Saved props is array:', Array.isArray(saved.props));
    console.log('📄 Saved props length:', saved.props.length);
    
    // Clean up
    await UIComponent.findByIdAndDelete(saved._id);
    console.log('🗑️  Component cleaned up');
    
    console.log('\n🎉 Simple component test completed successfully');
    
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

testSimpleComponent();
