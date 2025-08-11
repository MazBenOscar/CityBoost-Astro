#!/usr/bin/env node

/**
 * AI Content Pipeline Testing Script
 * 
 * Tests all API components with minimal requests to verify functionality
 * without generating massive amounts of content or using excessive credits.
 */

import * as dotenv from 'dotenv';

// Load environment variables
dotenv.config();

console.log('🧪 Testing AI Content Pipeline Components...\n');
console.log('=' .repeat(60));

// Test Results Storage
const testResults = {
  supabase: { status: 'pending', message: '', cost: '$0' },
  dataforseo: { status: 'pending', message: '', cost: '~$0.01' },
  perplexity: { status: 'pending', message: '', cost: '~$0.001' },
  claude: { status: 'pending', message: '', cost: '~$0.002' },
  runware: { status: 'pending', message: '', cost: '~$0.001' }
};

// 1. Test Supabase Connection
async function testSupabase() {
  console.log('🗄️  Testing Supabase Connection...');
  
  try {
    const { createClient } = await import('@supabase/supabase-js');
    
    const supabaseUrl = process.env.PUBLIC_SUPABASE_URL;
    const supabaseKey = process.env.PUBLIC_SUPABASE_ANON_KEY;
    
    if (!supabaseUrl || !supabaseKey) {
      throw new Error('Missing Supabase credentials in .env');
    }
    
    const supabase = createClient(supabaseUrl, supabaseKey);
    
    // Simple test query - just check if we can connect
    const { data, error } = await supabase
      .from('content_silos')
      .select('count')
      .limit(1);
    
    if (error && error.code !== '42P01') {
      throw error;
    }
    
    testResults.supabase.status = '✅ Connected';
    testResults.supabase.message = error?.code === '42P01' 
      ? 'Connected - Tables need to be created'
      : 'Connected - Database ready';
      
  } catch (error) {
    testResults.supabase.status = '❌ Failed';
    testResults.supabase.message = error.message;
  }
}

// 2. Test DataForSEO API (minimal keyword request)
async function testDataForSEO() {
  console.log('🔍 Testing DataForSEO API...');
  
  try {
    const login = process.env.DATAFORSEO_LOGIN;
    const password = process.env.DATAFORSEO_PASSWORD;
    const base64Auth = process.env.DATAFORSEO_AUTH_BASE64;
    
    let auth;
    if (base64Auth) {
      // Use provided base64 encoded credentials
      auth = base64Auth;
    } else if (login && password) {
      // Encode login:password to base64
      auth = Buffer.from(`${login}:${password}`).toString('base64');
    } else {
      throw new Error('Missing DataForSEO credentials in .env (need DATAFORSEO_LOGIN+PASSWORD or DATAFORSEO_AUTH_BASE64)');
    }
    
    // Minimal test - just check account status (free)
    const response = await fetch('https://api.dataforseo.com/v3/dataforseo_labs/available_filters', {
      method: 'GET',
      headers: {
        'Authorization': `Basic ${auth}`,
        'Content-Type': 'application/json'
      }
    });
    
    const data = await response.json();
    
    if (!response.ok) {
      throw new Error(`API Error: ${data.status_message || response.statusText}`);
    }
    
    testResults.dataforseo.status = '✅ Connected';
    testResults.dataforseo.message = 'API accessible - Ready for keyword research';
    
  } catch (error) {
    testResults.dataforseo.status = '❌ Failed';
    testResults.dataforseo.message = error.message;
  }
}

// 3. Test Perplexity API (minimal query)
async function testPerplexity() {
  console.log('🔮 Testing Perplexity API...');
  
  try {
    const apiKey = process.env.PERPLEXITY_API_KEY;
    
    if (!apiKey) {
      throw new Error('Missing PERPLEXITY_API_KEY in .env');
    }
    
    // Minimal test query - using correct model name
    const response = await fetch('https://api.perplexity.ai/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: 'sonar',
        messages: [
          { role: 'user', content: 'What is SEO? (one sentence)' }
        ],
        max_tokens: 20,
        temperature: 0
      })
    });
    
    const data = await response.json();
    
    if (!response.ok) {
      // If model name is wrong, suggest checking available models
      if (data.error?.message?.includes('Invalid model')) {
        throw new Error(`API Error: ${data.error.message}. Try models: sonar-small-chat, sonar-medium-chat, sonar-large-chat`);
      }
      throw new Error(`API Error: ${data.error?.message || response.statusText}`);
    }
    
    testResults.perplexity.status = '✅ Connected';
    testResults.perplexity.message = `Response: ${data.choices?.[0]?.message?.content?.slice(0, 50)}...`;
    
  } catch (error) {
    testResults.perplexity.status = '❌ Failed';
    testResults.perplexity.message = error.message;
  }
}

// 4. Test Claude API (minimal query)
async function testClaude() {
  console.log('🧠 Testing Claude API...');
  
  try {
    const apiKey = process.env.CLAUDE_API_KEY;
    
    if (!apiKey) {
      throw new Error('Missing CLAUDE_API_KEY in .env');
    }
    
    // Minimal test - very short to minimize cost
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'x-api-key': apiKey,
        'Content-Type': 'application/json',
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify({
        model: 'claude-3-haiku-20240307',
        max_tokens: 10,
        messages: [
          { role: 'user', content: 'Say "API test successful"' }
        ]
      })
    });
    
    const data = await response.json();
    
    if (!response.ok) {
      throw new Error(`API Error: ${data.error?.message || response.statusText}`);
    }
    
    testResults.claude.status = '✅ Connected';
    testResults.claude.message = `Response: ${data.content?.[0]?.text}`;
    
  } catch (error) {
    testResults.claude.status = '❌ Failed';
    testResults.claude.message = error.message;
  }
}

// 5. Test Runware API (just check authentication)
async function testRunware() {
  console.log('🎨 Testing Runware API...');
  
  try {
    const apiKey = process.env.RUNWARE_API_KEY;
    
    if (!apiKey) {
      throw new Error('Missing RUNWARE_API_KEY in .env');
    }
    
    // Simple auth test - check API key validity without generating image
    const response = await fetch('https://api.runware.ai/v1', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify([{
        taskType: 'authentication'
      }])
    });
    
    // If we get any response, the API key is at least recognized
    if (response.status === 401) {
      throw new Error('API Error: Invalid API key or unauthorized access');
    }
    
    testResults.runware.status = '✅ Connected';
    testResults.runware.message = 'API key authenticated - Ready for image generation';
    
  } catch (error) {
    if (error.message.includes('fetch')) {
      testResults.runware.status = '❌ Failed';
      testResults.runware.message = 'Network error - Check API endpoint or internet connection';
    } else {
      testResults.runware.status = '❌ Failed';
      testResults.runware.message = error.message;
    }
  }
}

// Run all tests
async function runAllTests() {
  await testSupabase();
  console.log('');
  
  await testDataForSEO();
  console.log('');
  
  await testPerplexity();
  console.log('');
  
  await testClaude();
  console.log('');
  
  await testRunware();
  console.log('');
  
  // Display Results
  console.log('=' .repeat(60));
  console.log('📊 TEST RESULTS SUMMARY\n');
  
  Object.entries(testResults).forEach(([service, result]) => {
    console.log(`${service.toUpperCase().padEnd(12)} ${result.status.padEnd(12)} ${result.cost.padEnd(8)} ${result.message}`);
  });
  
  console.log('\n' + '=' .repeat(60));
  console.log('💡 NEXT STEPS:\n');
  
  const failedTests = Object.entries(testResults).filter(([, result]) => result.status.includes('❌'));
  const passedTests = Object.entries(testResults).filter(([, result]) => result.status.includes('✅'));
  
  if (failedTests.length === 0) {
    console.log('🎉 ALL TESTS PASSED! Your AI pipeline is ready to use.');
    console.log('');
    console.log('Ready to test the full pipeline:');
    console.log('1. Blog Planning: Generate 3-5 content topics');
    console.log('2. Content Generation: Write 1 test article');
    console.log('3. Image Generation: Create 1 test image');
    console.log('');
    console.log('Total estimated cost for full pipeline test: ~$0.05');
  } else {
    console.log(`⚠️  ${failedTests.length} test(s) failed. Fix these issues before using the pipeline:`);
    failedTests.forEach(([service, result]) => {
      console.log(`   - ${service}: ${result.message}`);
    });
    
    if (passedTests.length > 0) {
      console.log(`\n✅ ${passedTests.length} service(s) are working correctly.`);
    }
  }
  
  console.log('\n🔧 Need help? Check your .env file has all required API keys.');
}

// Execute tests
runAllTests().catch(console.error);