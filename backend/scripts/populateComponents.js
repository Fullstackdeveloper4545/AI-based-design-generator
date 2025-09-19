#!/usr/bin/env node

import mongoose from 'mongoose';
import dotenv from 'dotenv';
import ComponentFetcher from '../services/componentFetcher.js';
import UIComponent from '../models/UIComponent.js';

// Load environment variables
dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/artifex';

async function connectDB() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Connected to MongoDB');
  } catch (error) {
    console.error('❌ MongoDB connection error:', error);
    process.exit(1);
  }
}

async function populateComponents() {
  try {
    console.log('🚀 Starting component population process...');
    
    // Connect to database
    await connectDB();
    
    // Initialize fetcher
    const fetcher = new ComponentFetcher();
    
    // Fetch all components
    console.log('📦 Fetching components from libraries...');
    const components = await fetcher.fetchAllComponents();
    
    if (components.length === 0) {
      console.log('❌ No components fetched. Exiting...');
      process.exit(1);
    }
    
    console.log(`📊 Fetched ${components.length} components total`);
    
    // Process and store components
    let created = 0;
    let updated = 0;
    let errors = 0;
    
    for (const component of components) {
      try {
        // Check if component already exists
        const existing = await UIComponent.findOne({ 
          name: component.name, 
          library: component.library 
        });
        
        if (existing) {
          // Update existing component
          await UIComponent.findByIdAndUpdate(
            existing._id,
            { ...component, updatedAt: new Date() },
            { new: true }
          );
          updated++;
          console.log(`🔄 Updated: ${component.name} (${component.library})`);
        } else {
          // Create new component
          await UIComponent.create(component);
          created++;
          console.log(`✅ Created: ${component.name} (${component.library})`);
        }
      } catch (error) {
        errors++;
        console.error(`❌ Error processing ${component.name}:`, error.message);
      }
    }
    
    // Summary
    console.log('\n🎉 Component population completed!');
    console.log(`📈 Summary:`);
    console.log(`   • Created: ${created} components`);
    console.log(`   • Updated: ${updated} components`);
    console.log(`   • Errors: ${errors} components`);
    console.log(`   • Total processed: ${created + updated} components`);
    
    // Show some statistics
    const stats = await UIComponent.aggregate([
      {
        $group: {
          _id: '$library',
          count: { $sum: 1 },
          categories: { $addToSet: '$category' }
        }
      }
    ]);
    
    console.log('\n📊 Library Statistics:');
    stats.forEach(stat => {
      console.log(`   • ${stat._id}: ${stat.count} components, ${stat.categories.length} categories`);
    });
    
    // Show categories
    const categories = await UIComponent.distinct('category');
    console.log(`\n🏷️  Categories: ${categories.join(', ')}`);
    
  } catch (error) {
    console.error('❌ Error during population:', error);
    process.exit(1);
  } finally {
    await mongoose.disconnect();
    console.log('👋 Disconnected from MongoDB');
  }
}

// Run the script
if (import.meta.url === `file://${process.argv[1]}`) {
  populateComponents();
}

export default populateComponents;
