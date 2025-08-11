// Lighthouse CI Configuration
const config = {
  ci: {
    collect: {
      url: [
        'http://localhost:4321',
        'http://localhost:4321/services',
        'http://localhost:4321/locations',
        'http://localhost:4321/blog',
        'http://localhost:4321/contact'
      ],
      startServerCommand: 'npm run build && npm run preview',
      startServerReadyPattern: 'Local:'
    },
    assert: {
      assertions: {
        'categories:performance': ['warn', { minScore: 0.9 }],
        'categories:accessibility': ['error', { minScore: 0.9 }],
        'categories:best-practices': ['warn', { minScore: 0.9 }],
        'categories:seo': ['error', { minScore: 0.9 }],
        'largest-contentful-paint': ['warn', { maxNumericValue: 2000 }],
        'cumulative-layout-shift': ['warn', { maxNumericValue: 0.1 }],
        'total-blocking-time': ['warn', { maxNumericValue: 200 }]
      }
    },
    upload: {
      target: 'temporary-public-storage'
    }
  }
};

export default config;