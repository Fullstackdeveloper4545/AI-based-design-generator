#!/usr/bin/env node

import axios from 'axios';

const BASE_URL = process.env.API_URL || 'http://localhost:5000';

async function testAPI() {
  console.log('🧪 Testing UI Components API...\n');
  
  try {
    // Test health check
    console.log('1. Testing health check...');
    const healthResponse = await axios.get(`${BASE_URL}/api/health`);
    console.log('✅ Health check:', healthResponse.data);
    
    // Test fetch components
    console.log('\n2. Testing fetch components...');
    const fetchResponse = await axios.post(`${BASE_URL}/api/ui-components/fetch`);
    console.log('✅ Fetch response:', fetchResponse.data.summary);
    
    // Test get components
    console.log('\n3. Testing get components...');
    const componentsResponse = await axios.get(`${BASE_URL}/api/ui-components`);
    console.log(`✅ Found ${componentsResponse.data.components.length} components`);
    
    // Test get by library
    console.log('\n4. Testing get by library (shadcn)...');
    const shadcnResponse = await axios.get(`${BASE_URL}/api/ui-components/library/shadcn`);
    console.log(`✅ Found ${shadcnResponse.data.length} shadcn components`);
    
    // Test get by library (tamagui)
    console.log('\n5. Testing get by library (tamagui)...');
    const tamaguiResponse = await axios.get(`${BASE_URL}/api/ui-components/library/tamagui`);
    console.log(`✅ Found ${tamaguiResponse.data.length} tamagui components`);
    
    // Test categories
    console.log('\n6. Testing get categories...');
    const categoriesResponse = await axios.get(`${BASE_URL}/api/ui-components/categories`);
    console.log('✅ Categories:', categoriesResponse.data);
    
    // Test tags
    console.log('\n7. Testing get tags...');
    const tagsResponse = await axios.get(`${BASE_URL}/api/ui-components/tags`);
    console.log(`✅ Found ${tagsResponse.data.length} unique tags`);
    
    // Test search
    console.log('\n8. Testing search...');
    const searchResponse = await axios.get(`${BASE_URL}/api/ui-components?search=button`);
    console.log(`✅ Search for "button" found ${searchResponse.data.components.length} results`);
    
    console.log('\n🎉 All API tests passed!');
    
  } catch (error) {
    console.error('❌ API test failed:', error.response?.data || error.message);
    process.exit(1);
  }
}

// Run the test
testAPI();
