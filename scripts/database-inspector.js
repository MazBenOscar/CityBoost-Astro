import { createClient } from '@supabase/supabase-js';
import * as dotenv from 'dotenv';

// Load environment variables
dotenv.config();

const supabaseUrl = process.env.PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  console.error('❌ Missing Supabase environment variables');
  console.log('Please ensure your .env file has:');
  console.log('- PUBLIC_SUPABASE_URL');
  console.log('- PUBLIC_SUPABASE_ANON_KEY');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseAnonKey);

console.log('🔍 Inspecting Supabase Database...\n');
console.log(`📡 Connected to: ${supabaseUrl}\n`);

// Expected tables based on local schema
const expectedTables = [
  {
    name: 'content_silos',
    expectedColumns: ['id', 'name', 'slug', 'description', 'parent_silo_id', 'topics', 'level', 'created_at', 'updated_at']
  },
  {
    name: 'blog_topics', 
    expectedColumns: ['id', 'title', 'slug', 'status', 'silo_id', 'research_data', 'ai_prompt', 'priority', 'target_keywords', 'content_outline', 'created_at', 'updated_at']
  },
  {
    name: 'blog_articles',
    expectedColumns: ['id', 'title', 'slug', 'status', 'topic_id', 'silo_id', 'content', 'excerpt', 'meta_description', 'featured_image', 'author', 'publish_date', 'seo_data', 'performance_metrics', 'created_at', 'updated_at']
  }
];

async function inspectDatabase() {
  console.log('📊 TABLE ANALYSIS\n');
  console.log('='.repeat(50));
  
  for (const table of expectedTables) {
    console.log(`\n🔍 Checking table: ${table.name}`);
    
    try {
      // Try to get the table structure by querying with a limit of 0
      const { data, error, count } = await supabase
        .from(table.name)
        .select('*', { count: 'exact' })
        .limit(0);
      
      if (error) {
        if (error.code === '42P01') {
          console.log(`   ❌ Table '${table.name}' does NOT exist in remote database`);
        } else {
          console.log(`   ❌ Error accessing '${table.name}': ${error.message}`);
        }
        continue;
      }
      
      console.log(`   ✅ Table '${table.name}' exists`);
      console.log(`   📊 Row count: ${count || 0}`);
      
      // Try to get one row to inspect actual columns
      const { data: sampleData, error: sampleError } = await supabase
        .from(table.name)
        .select('*')
        .limit(1);
        
      if (sampleData && sampleData.length > 0) {
        const actualColumns = Object.keys(sampleData[0]);
        console.log(`   📋 Actual columns: ${actualColumns.join(', ')}`);
        
        // Check for missing expected columns
        const missingColumns = table.expectedColumns.filter(col => !actualColumns.includes(col));
        if (missingColumns.length > 0) {
          console.log(`   ⚠️  Missing expected columns: ${missingColumns.join(', ')}`);
        }
        
        // Check for extra columns
        const extraColumns = actualColumns.filter(col => !table.expectedColumns.includes(col));
        if (extraColumns.length > 0) {
          console.log(`   ℹ️  Extra columns: ${extraColumns.join(', ')}`);
        }
        
        if (missingColumns.length === 0 && extraColumns.length === 0) {
          console.log(`   ✅ Column structure matches expectations`);
        }
      } else if (count === 0) {
        console.log(`   ℹ️  Table is empty - cannot inspect column structure`);
        console.log(`   📋 Expected columns: ${table.expectedColumns.join(', ')}`);
      }
      
    } catch (err) {
      console.log(`   ❌ Unexpected error: ${err.message}`);
    }
  }
  
  console.log('\n' + '='.repeat(50));
  console.log('🔍 EDGE FUNCTIONS ANALYSIS\n');
  
  // List expected Edge Functions
  const expectedFunctions = [
    'blog-planner',
    'blog-planning', 
    'content-drafter',
    'content-generation',
    'content-optimizer', 
    'content-researcher',
    'image-generation',
    'image-generator'
  ];
  
  console.log('📋 Expected Edge Functions (from local files):');
  expectedFunctions.forEach(func => {
    console.log(`   - ${func}`);
  });
  
  console.log('\n💡 To check if these exist in your remote Supabase:');
  console.log('   1. Visit your Supabase Dashboard');
  console.log('   2. Go to Edge Functions');
  console.log('   3. Compare with the list above');
  
  console.log('\n' + '='.repeat(50));
  console.log('🎯 NEXT STEPS RECOMMENDATIONS\n');
  
  console.log('✅ SAFE: You can now fill your .env with Supabase credentials');
  console.log('✅ SAFE: Your app will only READ from existing tables');
  console.log('✅ SAFE: No data will be overwritten automatically');
  
  console.log('\n📝 If tables are missing, you have options:');
  console.log('   1. Create them manually in Supabase Dashboard');
  console.log('   2. Use Supabase CLI migrations (recommended)');
  console.log('   3. Run SQL scripts in Supabase SQL Editor');
  
  console.log('\n🚀 When ready to connect:');
  console.log('   1. Copy .env.example to .env');
  console.log('   2. Fill in your actual Supabase credentials');
  console.log('   3. Test with: npm run dev');
}

// Run the inspection
inspectDatabase().catch(console.error);
