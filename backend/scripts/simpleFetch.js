#!/usr/bin/env node

import mongoose from 'mongoose';
import UIComponent from '../models/UIComponent.js';

async function simpleFetch() {
  console.log('🔍 Testing simple component storage...\n');
  
  try {
    // Use default MongoDB connection
    const mongoUri = process.env.MONGO_URI || 'mongodb://localhost:27017/artifex';
    await mongoose.connect(mongoUri);
    console.log('✅ Connected to database');
    
    // Simple test components without complex props
    const testComponents = [
      {
        name: 'SimpleButton',
        library: 'tamagui',
        category: 'Form',
        description: 'A simple button component',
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
      },
      {
        name: 'SimpleInput',
        library: 'shadcn',
        category: 'Form',
        description: 'A simple input component',
        code: '<Input placeholder="Enter text" />',
        props: [
          { name: 'placeholder', type: 'string', required: false, defaultValue: '', description: 'Input placeholder' }
        ],
        examples: [
          { title: 'Basic', code: '<Input />', description: 'Basic input' }
        ],
        dependencies: ['react'],
        tags: ['input', 'form'],
        isActive: true,
        version: '1.0.0',
        documentation: {
          usage: 'Basic input usage',
          api: 'Input API',
          examples: 'Input examples'
        },
        metadata: {
          size: 'small',
          complexity: 'simple',
          accessibility: true,
          responsive: true
        }
      }
    ];
    
    console.log('💾 Attempting to save test components...');
    
    for (const comp of testComponents) {
      console.log(`\n📝 Saving ${comp.name}...`);
      console.log(`   Props type: ${typeof comp.props}`);
      console.log(`   Props is array: ${Array.isArray(comp.props)}`);
      console.log(`   Props length: ${comp.props.length}`);
      
      try {
        const saved = await UIComponent.create(comp);
        console.log(`✅ ${comp.name} saved successfully with ID: ${saved._id}`);
        
        // Clean up
        await UIComponent.findByIdAndDelete(saved._id);
        console.log(`🗑️  ${comp.name} cleaned up`);
        
      } catch (error) {
        console.error(`❌ Error saving ${comp.name}:`, error.message);
        if (error.errors) {
          Object.keys(error.errors).forEach(key => {
            console.error(`     ${key}: ${error.errors[key].message}`);
          });
        }
      }
    }
    
    console.log('\n🎉 Simple fetch test completed');
    
  } catch (error) {
    console.error('❌ Connection error:', error.message);
  }
  
  await mongoose.disconnect();
  process.exit(0);
}

simpleFetch();
