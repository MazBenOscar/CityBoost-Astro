#!/usr/bin/env node

/**
 * Environment Variables Debug Script
 * 
 * Checks if .env variables are being loaded correctly
 */

import * as dotenv from 'dotenv';
import { readFileSync } from 'fs';
import { join } from 'path';

console.log('🔍 Debugging Environment Variables...\n');

// Load environment variables
const result = dotenv.config();

if (result.error) {
  console.log('❌ Error loading .env file:', result.error.message);
  process.exit(1);
}

console.log('✅ .env file loaded successfully\n');

// Check if .env file exists and show its structure
try {
  const envPath = join(process.cwd(), '.env');
  const envContent = readFileSync(envPath, 'utf8');
  const lines = envContent.split('\n').filter(line => line.trim() && !line.startsWith('#'));
  
  console.log('📄 .env file structure:');
  console.log(`   Total lines: ${lines.length}`);
  console.log(`   Non-comment lines: ${lines.filter(line => !line.startsWith('#')).length}\n`);
  
  // Show variable names (without values for security)
  console.log('🔑 Variables found in .env:');
  lines.forEach((line, index) => {
    const [key] = line.split('=');
    if (key) {
      const value = process.env[key];
      const hasValue = value && value !== '';
      const status = hasValue ? '✅' : '❌';
      const preview = hasValue ? `${value.slice(0, 8)}...` : 'empty/undefined';
      console.log(`   ${status} ${key.padEnd(25)} = ${preview}`);
    }
  });
  
} catch (error) {
  console.log('❌ Could not read .env file:', error.message);
}

console.log('\n🧪 Testing specific API keys needed for pipeline:\n');

const requiredVars = [
  'PUBLIC_SUPABASE_URL',
  'PUBLIC_SUPABASE_ANON_KEY', 
  'DATAFORSEO_LOGIN',
  'DATAFORSEO_PASSWORD',
  'PERPLEXITY_API_KEY',
  'CLAUDE_API_KEY',
  'RUNWARE_API_KEY'
];

let allPresent = true;

requiredVars.forEach(varName => {
  const value = process.env[varName];
  const hasValue = value && value !== '';
  const status = hasValue ? '✅' : '❌';
  const preview = hasValue ? `${value.slice(0, 10)}...` : 'MISSING';
  
  console.log(`${status} ${varName.padEnd(30)} = ${preview}`);
  
  if (!hasValue) {
    allPresent = false;
  }
});

console.log('\n' + '='.repeat(60));

if (allPresent) {
  console.log('🎉 All required environment variables are present!');
  console.log('The test script should work correctly.');
} else {
  console.log('⚠️  Some environment variables are missing.');
  console.log('\n💡 Common .env file issues:');
  console.log('   - Extra spaces around = sign (should be KEY=value, not KEY = value)');
  console.log('   - Missing quotes around values with spaces');
  console.log('   - Wrong file encoding (should be UTF-8)');
  console.log('   - Trailing whitespace or hidden characters');
  console.log('   - .env file not in project root directory');
}

console.log('\n🔧 To fix .env issues:');
console.log('   1. Ensure .env is in the project root');
console.log('   2. Use format: KEY=value (no spaces around =)');
console.log('   3. Quote values with spaces: KEY="value with spaces"');
console.log('   4. No trailing spaces after values');
console.log('   5. Save file as UTF-8 encoding');