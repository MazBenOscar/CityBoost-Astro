# CityBoost-Astro

A production-grade Astro boilerplate for local SEO websites with integrated AI content pipeline. Built for modern businesses that need fast, SEO-optimized websites with automated content generation.

## 🚀 Features

### ⚡ Ultra-Fast Performance
- **SSG + Selective Hydration**: Static generation with minimal JavaScript
- **Lighthouse Score**: 95+ on all metrics (LCP ≤2.0s, CLS <0.1, TBT <200ms)
- **Optimized Images**: Automatic image optimization and lazy loading
- **Critical CSS**: Inline critical styles for faster initial render

### 🏗️ Complete Page Architecture
- **Home Page**: Hero, services, locations, testimonials, blog preview
- **Services**: Listing + dynamic service detail pages (`/services/[service]`)
- **Locations**: Listing + dynamic location pages (`/locations/[city]`)
- **Blog**: MDX support with dynamic routing (`/blog/[...slug]`)
- **Legal Pages**: Privacy, Terms, Contact with structured data

### 🤖 AI-Powered Content Pipeline
- **Blog Planning**: Silo structure generation with DataForSEO API
- **Research Phase**: Citation-rich content research via Perplexity Sonar
- **Content Generation**: 1200-1800 word posts via Claude API ≤90s
- **Image Generation**: Context-aware images via Runware API
- **SEO Optimization**: Automated meta tags, schema markup, keyword optimization

### 🗄️ Database Integration
- **Supabase Backend**: PostgreSQL with edge functions
- **Content Management**: Blog topics, posts, business data
- **Duplicate Prevention**: Smart tracking of generated content
- **Performance Analytics**: SEO scores, readability metrics

### 📈 Schema.org Implementation
- **LocalBusiness**: Complete business markup with locations
- **Service**: Individual service page schemas
- **Article**: Blog post structured data
- **Review/FAQ**: Testimonials and frequently asked questions
- **BreadcrumbList**: Navigation structure markup

### 🎨 Multi-Theme System
- **Professional Blue**: Clean, trustworthy theme for professional services
- **Local Green**: Fresh theme for local businesses and eco-friendly services
- **Modern Dark**: Sleek theme for tech and modern businesses
- **Warm Orange**: Energetic theme for creative and hospitality businesses

### 🚢 Multi-Deployment Ready
- **Netlify**: One-click deployment with edge functions
- **Vercel**: Optimized for Vercel platform
- **GitHub Pages**: Static site deployment
- **VPS Download**: Complete static build for self-hosting

## 📦 Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/your-username/CityBoost-Astro.git
   cd CityBoost-Astro
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Environment setup:**
   ```bash
   cp .env.example .env
   ```
   Fill in your API keys and configuration.

4. **Database setup (if using Supabase):**
   - Create a new Supabase project
   - Run the database migrations
   - Deploy the edge functions

5. **Start development server:**
   ```bash
   npm run dev
   ```

## 🛠️ Configuration

### Environment Variables

```env
# Supabase Configuration
PUBLIC_SUPABASE_URL=your_supabase_url_here
PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key_here
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key_here

# AI API Keys (for Edge Functions)
PERPLEXITY_API_KEY=your_perplexity_api_key_here
CLAUDE_API_KEY=your_claude_api_key_here
RUNWARE_API_KEY=your_runware_api_key_here

# DataForSEO API (for competitive analysis)
DATAFORSEO_LOGIN=your_dataforseo_login_here
DATAFORSEO_PASSWORD=your_dataforseo_password_here
```

### Business Configuration

Update `src/utils/config.ts` with your business information:

```typescript
export const DEFAULT_BUSINESS = {
  name: 'Your Business Name',
  businessType: 'Professional Services',
  description: 'Your business description',
  primaryLocation: 'Your City, State',
  phone: '(555) 123-4567',
  email: 'info@yourbusiness.com',
  theme: 'professional-blue'
};
```

## 🎨 Theme Customization

The boilerplate includes 4 pre-built themes. Switch themes by updating the `theme` property:

- `professional-blue`: Clean, trustworthy blue theme
- `local-green`: Fresh green theme for local businesses
- `modern-dark`: Sleek dark theme for tech companies
- `warm-orange`: Energetic orange theme for creative businesses

### Custom Colors

Add your brand colors in `tailwind.config.mjs`:

```javascript
colors: {
  'brand': {
    50: '#your-color-50',
    100: '#your-color-100',
    // ... continue with your brand colors
    900: '#your-color-900',
  }
}
```

## 🤖 AI Content Pipeline

### 1. Blog Planning

Generate content silos and topic clusters:

```javascript
const { data } = await supabase.functions.invoke('blog-planning', {
  body: {
    businessId: 'your-business-id',
    serviceType: 'SEO Services',
    location: 'New York',
    keywordSeed: 'local SEO'
  }
});
```

### 2. Content Generation

Generate full blog posts with AI:

```javascript
const { data } = await supabase.functions.invoke('content-generation', {
  body: {
    topicId: 'topic-uuid',
    businessId: 'business-uuid',
    title: 'Complete Guide to Local SEO',
    keywords: ['local SEO', 'Google My Business'],
    wordCount: 1500
  }
});
```

### 3. Image Generation

Generate contextual images for blog posts:

```javascript
const { data } = await supabase.functions.invoke('image-generation', {
  body: {
    articleContent: 'Your article content...',
    title: 'Your article title',
    targetKeywords: ['keyword1', 'keyword2']
  }
});
```

## 📊 Performance Monitoring

### Lighthouse CI

The project includes Lighthouse CI for performance monitoring:

```bash
npm run lighthouse
```

Performance budgets are configured in `lighthouserc.js`:
- Performance: >90
- Accessibility: >90
- Best Practices: >90
- SEO: >90

## 🚀 Deployment

### Netlify

1. Connect your GitHub repository to Netlify
2. Set environment variables in Netlify dashboard
3. Deploy automatically on push to main branch

### Vercel

```bash
npx vercel --prod
```

### Static Build (VPS/CDN)

```bash
npm run build
# Upload the 'dist' folder to your server
```

## 📁 Project Structure

```
CityBoost-Astro/
├── src/
│   ├── components/          # Reusable components
│   │   ├── sections/       # Page sections (Hero, Services, etc.)
│   │   └── ui/            # UI components
│   ├── layouts/           # Page layouts
│   ├── pages/             # Route pages
│   │   ├── services/      # Dynamic service pages
│   │   ├── locations/     # Dynamic location pages
│   │   └── blog/          # Blog pages
│   ├── styles/            # Global styles
│   └── utils/             # Utilities and helpers
├── supabase/
│   └── functions/         # Edge functions
├── public/                # Static assets
└── docs/                  # Documentation
```

## 🔧 API Integration Details

### DataForSEO API
- **Purpose**: Competitive analysis, keyword research, silo structure generation
- **Endpoints**: Labs API for competitor analysis and keyword suggestions
- **Rate Limits**: Based on your subscription plan
- **Cost**: ~$0.01 per task + $0.0001 per item

### Perplexity Sonar API
- **Purpose**: Citation-rich content research
- **Models**: `sonar` (standard), `sonar-pro` (advanced citations)
- **Rate Limits**: Based on your subscription
- **Cost**: ~$1/1M tokens

### Claude API
- **Purpose**: Blog content generation and optimization
- **Models**: `claude-3-sonnet-20240229` (recommended for blog content)
- **Rate Limits**: Automatically increasing based on usage
- **Cost**: Token-based pricing

### Runware API
- **Purpose**: Context-aware image generation
- **Models**: FLUX, SDXL, SD1.5
- **Performance**: 0.6-4.0 seconds generation time
- **Cost**: ~$1 per 1000+ images

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push to branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

- **Documentation**: Check the `/docs` folder for detailed guides
- **Issues**: Report bugs via GitHub Issues
- **Discussions**: Use GitHub Discussions for questions

## 🔮 Roadmap

- [ ] Multi-language support
- [ ] Advanced A/B testing framework
- [ ] E-commerce integration
- [ ] Advanced analytics dashboard
- [ ] White-label customization options

---

**Built with ❤️ using Astro, TypeScript, TailwindCSS, and AI**