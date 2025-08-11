#!/usr/bin/env node

/**
 * CityBoost SEO Audit Script
 * Comprehensive SEO testing and validation for local business websites
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '..');

// Colors for console output
const colors = {
  green: '\x1b[32m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  magenta: '\x1b[35m',
  cyan: '\x1b[36m',
  reset: '\x1b[0m',
  bold: '\x1b[1m'
};

class SEOAuditor {
  constructor() {
    this.results = {
      passed: 0,
      failed: 0,
      warnings: 0,
      tests: []
    };
  }

  log(message, type = 'info') {
    const timestamp = new Date().toISOString().split('T')[1].split('.')[0];
    const colorMap = {
      success: colors.green,
      error: colors.red,
      warning: colors.yellow,
      info: colors.blue,
      test: colors.cyan
    };
    
    console.log(`${colors.bold}[${timestamp}]${colors.reset} ${colorMap[type] || ''}${message}${colors.reset}`);
  }

  test(name, testFn, description = '') {
    try {
      const result = testFn();
      if (result.passed) {
        this.results.passed++;
        this.log(`✅ ${name}`, 'success');
        if (result.message) this.log(`   ${result.message}`, 'info');
      } else {
        if (result.warning) {
          this.results.warnings++;
          this.log(`⚠️  ${name}`, 'warning');
        } else {
          this.results.failed++;
          this.log(`❌ ${name}`, 'error');
        }
        if (result.message) this.log(`   ${result.message}`, 'warning');
      }
      
      this.results.tests.push({
        name,
        description,
        passed: result.passed,
        warning: result.warning || false,
        message: result.message || '',
        category: result.category || 'general'
      });
    } catch (error) {
      this.results.failed++;
      this.log(`❌ ${name}: ${error.message}`, 'error');
      this.results.tests.push({
        name,
        description,
        passed: false,
        message: error.message,
        category: 'error'
      });
    }
  }

  // Test robots.txt exists and is valid
  testRobotsTxt() {
    const robotsPath = path.join(projectRoot, 'public', 'robots.txt');
    
    if (!fs.existsSync(robotsPath)) {
      return { passed: false, message: 'robots.txt not found in public directory' };
    }

    const content = fs.readFileSync(robotsPath, 'utf8');
    
    // Check for essential directives
    const hasUserAgent = content.includes('User-agent:');
    const hasSitemap = content.includes('Sitemap:');
    const hasAllowOrDisallow = content.includes('Allow:') || content.includes('Disallow:');
    
    if (!hasUserAgent) {
      return { passed: false, message: 'Missing User-agent directive' };
    }
    
    if (!hasSitemap) {
      return { passed: false, warning: true, message: 'Missing Sitemap directive (recommended)' };
    }
    
    if (!hasAllowOrDisallow) {
      return { passed: false, warning: true, message: 'No Allow/Disallow directives found' };
    }
    
    return { passed: true, message: `robots.txt is valid (${content.split('\n').length} lines)` };
  }

  // Test sitemap configuration in astro.config.mjs
  testSitemapConfig() {
    const configPath = path.join(projectRoot, 'astro.config.mjs');
    
    if (!fs.existsSync(configPath)) {
      return { passed: false, message: 'astro.config.mjs not found' };
    }

    const content = fs.readFileSync(configPath, 'utf8');
    
    const hasSitemapIntegration = content.includes('@astrojs/sitemap');
    const hasSitemapImport = content.includes("import sitemap from '@astrojs/sitemap'") || content.includes('sitemap');
    
    if (!hasSitemapIntegration || !hasSitemapImport) {
      return { passed: false, message: 'Sitemap integration not configured' };
    }
    
    // Check for custom sitemap configuration
    const hasCustomConfig = content.includes('serialize(item)');
    const hasPriority = content.includes('priority');
    const hasChangefreq = content.includes('changefreq');
    
    let configScore = 0;
    if (hasCustomConfig) configScore++;
    if (hasPriority) configScore++;
    if (hasChangefreq) configScore++;
    
    return { 
      passed: true, 
      message: `Sitemap configured with ${configScore}/3 optimization features` 
    };
  }

  // Test SEO schema files exist
  testSchemaFiles() {
    const schemaPath = path.join(projectRoot, 'src', 'utils', 'seo-schemas.ts');
    const configPath = path.join(projectRoot, 'src', 'utils', 'config.ts');
    
    if (!fs.existsSync(schemaPath)) {
      return { passed: false, message: 'SEO schemas file not found' };
    }
    
    const schemaContent = fs.readFileSync(schemaPath, 'utf8');
    
    // Check for essential schema functions
    const schemas = [
      'generateEnhancedLocalBusinessSchema',
      'generateOrganizationSchema',
      'generateServiceSchema',
      'generateFAQSchema',
      'generateReviewSchema',
      'generateBreadcrumbSchema',
      'generateArticleSchema'
    ];
    
    const missingSchemas = schemas.filter(schema => !schemaContent.includes(schema));
    
    if (missingSchemas.length > 0) {
      return { 
        passed: false, 
        message: `Missing schema functions: ${missingSchemas.join(', ')}` 
      };
    }
    
    return { 
      passed: true, 
      message: `All ${schemas.length} essential schema functions found` 
    };
  }

  // Test LQIP component exists
  testLQIPComponent() {
    const lqipPath = path.join(projectRoot, 'src', 'components', 'ui', 'LQIPImage.astro');
    
    if (!fs.existsSync(lqipPath)) {
      return { passed: false, message: 'LQIP component not found' };
    }
    
    const content = fs.readFileSync(lqipPath, 'utf8');
    
    // Check for essential LQIP features
    const hasBlurPlaceholder = content.includes('blur');
    const hasSkeletonLoader = content.includes('skeleton');
    const hasImageOnLoad = content.includes('onload');
    const hasTransitions = content.includes('transition');
    
    const features = [hasBlurPlaceholder, hasSkeletonLoader, hasImageOnLoad, hasTransitions];
    const featureCount = features.filter(Boolean).length;
    
    if (featureCount < 3) {
      return { 
        passed: false, 
        warning: true, 
        message: `LQIP component missing features (${featureCount}/4)` 
      };
    }
    
    return { 
      passed: true, 
      message: `LQIP component complete with ${featureCount}/4 features` 
    };
  }

  // Test SEO head component
  testSEOHeadComponent() {
    const seoHeadPath = path.join(projectRoot, 'src', 'components', 'seo', 'SEOHead.astro');
    
    if (!fs.existsSync(seoHeadPath)) {
      return { passed: false, message: 'SEOHead component not found' };
    }
    
    const content = fs.readFileSync(seoHeadPath, 'utf8');
    
    // Check for essential meta tags
    const metaTags = [
      'og:title',
      'og:description', 
      'og:image',
      'og:url',
      'twitter:card',
      'canonical',
      'viewport'
    ];
    
    const missingTags = metaTags.filter(tag => !content.includes(tag));
    
    if (missingTags.length > 0) {
      return { 
        passed: false, 
        message: `Missing meta tags: ${missingTags.join(', ')}` 
      };
    }
    
    // Check for structured data integration
    const hasStructuredData = content.includes('application/ld+json') || content.includes('schema');
    
    return { 
      passed: true, 
      message: `SEO meta tags complete${hasStructuredData ? ' with structured data' : ''}` 
    };
  }

  // Test page files for SEO implementation
  testPageSEOImplementation() {
    const pagesDir = path.join(projectRoot, 'src', 'pages');
    const pagesToTest = ['index.astro', 'contact.astro', 'blog.astro'];
    
    let implementedPages = 0;
    let totalPages = 0;
    
    for (const page of pagesToTest) {
      const pagePath = path.join(pagesDir, page);
      if (fs.existsSync(pagePath)) {
        totalPages++;
        const content = fs.readFileSync(pagePath, 'utf8');
        
        // Check for SEO implementation
        const hasSEOHead = content.includes('SEOHead') || content.includes('seo');
        const hasStructuredData = content.includes('application/ld+json') || content.includes('schema');
        const hasMetaDescription = content.includes('description');
        
        if (hasSEOHead && (hasStructuredData || hasMetaDescription)) {
          implementedPages++;
        }
      }
    }
    
    if (implementedPages === 0) {
      return { passed: false, message: 'No pages have SEO implementation' };
    }
    
    if (implementedPages < totalPages) {
      return { 
        passed: false, 
        warning: true, 
        message: `SEO implemented on ${implementedPages}/${totalPages} key pages` 
      };
    }
    
    return { 
      passed: true, 
      message: `SEO implemented on all ${implementedPages} key pages` 
    };
  }

  // Test image optimization configuration
  testImageOptimization() {
    const configPath = path.join(projectRoot, 'astro.config.mjs');
    
    if (!fs.existsSync(configPath)) {
      return { passed: false, message: 'astro.config.mjs not found' };
    }

    const content = fs.readFileSync(configPath, 'utf8');
    
    // Check for image configuration
    const hasImageConfig = content.includes('image:');
    const hasFormats = content.includes('formats:');
    const hasRemotePatterns = content.includes('remotePatterns');
    
    if (!hasImageConfig) {
      return { 
        passed: false, 
        warning: true, 
        message: 'Image optimization not configured' 
      };
    }
    
    const features = [hasFormats, hasRemotePatterns];
    const featureCount = features.filter(Boolean).length;
    
    return { 
      passed: true, 
      message: `Image optimization configured with ${featureCount}/2 features` 
    };
  }

  // Test performance configuration
  testPerformanceConfig() {
    const lighthousePath = path.join(projectRoot, 'lighthouserc.js');
    const configPath = path.join(projectRoot, 'astro.config.mjs');
    
    let performanceFeatures = 0;
    let totalFeatures = 4;
    
    // Check Lighthouse CI
    if (fs.existsSync(lighthousePath)) {
      const lighthouseContent = fs.readFileSync(lighthousePath, 'utf8');
      if (lighthouseContent.includes('performance')) {
        performanceFeatures++;
      }
    }
    
    // Check Astro config optimizations
    if (fs.existsSync(configPath)) {
      const configContent = fs.readFileSync(configPath, 'utf8');
      
      if (configContent.includes('compressHTML')) performanceFeatures++;
      if (configContent.includes('inlineStylesheets')) performanceFeatures++;
      if (configContent.includes('minify')) performanceFeatures++;
    }
    
    if (performanceFeatures < 2) {
      return { 
        passed: false, 
        warning: true, 
        message: `Performance optimizations: ${performanceFeatures}/${totalFeatures}` 
      };
    }
    
    return { 
      passed: true, 
      message: `Performance optimizations: ${performanceFeatures}/${totalFeatures}` 
    };
  }

  // Run all tests
  async runAudit() {
    this.log('🔍 Starting CityBoost SEO Audit...', 'test');
    this.log('', 'info');

    // Technical SEO Tests
    this.log('📋 Technical SEO Tests:', 'test');
    this.test('Robots.txt Configuration', () => this.testRobotsTxt());
    this.test('Sitemap Configuration', () => this.testSitemapConfig());
    this.test('Image Optimization Setup', () => this.testImageOptimization());
    this.test('Performance Configuration', () => this.testPerformanceConfig());
    
    this.log('', 'info');
    
    // Schema & Structured Data Tests
    this.log('🏗️  Schema & Structured Data Tests:', 'test');
    this.test('SEO Schema Functions', () => this.testSchemaFiles());
    this.test('SEO Head Component', () => this.testSEOHeadComponent());
    this.test('Page SEO Implementation', () => this.testPageSEOImplementation());
    
    this.log('', 'info');
    
    // Performance & UX Tests
    this.log('⚡ Performance & UX Tests:', 'test');
    this.test('LQIP Component', () => this.testLQIPComponent());
    
    this.log('', 'info');
    
    // Summary
    this.generateSummary();
  }

  generateSummary() {
    const total = this.results.passed + this.results.failed + this.results.warnings;
    const passRate = total > 0 ? Math.round((this.results.passed / total) * 100) : 0;
    
    this.log('📊 SEO Audit Summary:', 'test');
    this.log(`   Total Tests: ${total}`, 'info');
    this.log(`   ✅ Passed: ${this.results.passed}`, 'success');
    this.log(`   ❌ Failed: ${this.results.failed}`, 'error');
    this.log(`   ⚠️  Warnings: ${this.results.warnings}`, 'warning');
    this.log(`   📈 Pass Rate: ${passRate}%`, passRate >= 80 ? 'success' : 'warning');
    
    this.log('', 'info');
    
    if (this.results.failed === 0) {
      this.log('🎉 Excellent! Your SEO implementation is ready for production.', 'success');
    } else if (this.results.failed <= 2) {
      this.log('👍 Good progress! Address the failed tests to optimize your SEO.', 'warning');
    } else {
      this.log('🔧 More work needed. Focus on the failed tests to improve SEO performance.', 'error');
    }
    
    // Recommendations
    if (this.results.failed > 0 || this.results.warnings > 0) {
      this.log('', 'info');
      this.log('📝 Recommendations:', 'test');
      
      const failedTests = this.results.tests.filter(t => !t.passed && !t.warning);
      const warningTests = this.results.tests.filter(t => t.warning);
      
      failedTests.forEach(test => {
        this.log(`   🔴 Fix: ${test.name} - ${test.message}`, 'error');
      });
      
      warningTests.forEach(test => {
        this.log(`   🟡 Improve: ${test.name} - ${test.message}`, 'warning');
      });
    }
    
    // Generate detailed report
    this.generateDetailedReport();
  }

  generateDetailedReport() {
    const reportData = {
      timestamp: new Date().toISOString(),
      summary: {
        total: this.results.passed + this.results.failed + this.results.warnings,
        passed: this.results.passed,
        failed: this.results.failed,
        warnings: this.results.warnings,
        passRate: Math.round((this.results.passed / (this.results.passed + this.results.failed + this.results.warnings)) * 100) || 0
      },
      tests: this.results.tests,
      recommendations: this.results.tests
        .filter(t => !t.passed)
        .map(t => ({
          priority: t.warning ? 'medium' : 'high',
          test: t.name,
          issue: t.message,
          category: t.category
        }))
    };
    
    const reportsDir = path.join(projectRoot, 'reports');
    if (!fs.existsSync(reportsDir)) {
      fs.mkdirSync(reportsDir, { recursive: true });
    }
    
    const reportPath = path.join(reportsDir, `seo-audit-${Date.now()}.json`);
    fs.writeFileSync(reportPath, JSON.stringify(reportData, null, 2));
    
    this.log('', 'info');
    this.log(`📄 Detailed report saved: ${reportPath}`, 'info');
  }
}

// Run the audit
if (import.meta.url === `file://${process.argv[1]}`) {
  const auditor = new SEOAuditor();
  auditor.runAudit().catch(console.error);
}

export default SEOAuditor;