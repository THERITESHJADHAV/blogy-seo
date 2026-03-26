const express = require('express');
const cors = require('cors');
require('dotenv').config();

const db = require('./db');
const blogRoutes = require('./routes/blog');
const seoRoutes = require('./routes/seo');
const exportRoutes = require('./routes/export');
const stressRoutes = require('./routes/stress');
const { DEMO_MODE } = require('./ai/pipeline');
const { v4: uuidv4 } = require('uuid');
const { analyzeContent } = require('./ai/seoValidator');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json({ limit: '10mb' }));

// Routes
app.use('/api/blogs', blogRoutes);
app.use('/api/seo', seoRoutes);
app.use('/api/export', exportRoutes);
app.use('/api/stress', stressRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    mode: DEMO_MODE ? 'demo' : 'live',
    timestamp: new Date().toISOString()
  });
});

// Dashboard stats
app.get('/api/stats', (req, res) => {
  try {
    const totalBlogs = db.count('blogs');
    const avgSeo = db.avg('seo_scores', 'seo_score');
    const avgReadability = db.avg('seo_scores', 'readability');
    const totalWords = db.sum('blogs', 'word_count');
    const avgAiDetection = db.avg('seo_scores', 'ai_detection');

    res.json({
      totalBlogs,
      avgSeoScore: Math.round(avgSeo),
      avgReadability: Math.round(avgReadability),
      totalWords,
      avgAiDetection: Math.round(avgAiDetection),
      mode: DEMO_MODE ? 'demo' : 'live'
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch stats' });
  }
});

// Seed sample blogs on first run
function seedSampleBlogs() {
  if (db.count('blogs') > 0) return;

  console.log('📦 Seeding sample blogs...');

  const sampleBlogs = [
    {
      title: 'Blogy – Best AI Blog Automation Tool in India',
      meta_title: 'Blogy – #1 AI Blog Automation Tool in India | 2026 Guide',
      meta_description: 'Discover Blogy, India\'s best AI blog automation tool. Generate SEO-optimized blogs in minutes. Affordable, powerful, and built for Indian businesses.',
      primary_keyword: 'AI blog automation tool India',
      target_audience: 'startup',
      blog_intent: 'informational',
      tone: 'professional',
      keywords_data: {
        primary: 'AI blog automation tool India',
        secondary: ['AI blog writer', 'blog automation software', 'SEO content generator', 'automated blogging platform', 'AI content tool'],
        lsi: ['content optimization', 'organic traffic growth', 'search engine ranking', 'digital marketing automation', 'blog publishing'],
        long_tail: ['best AI blog tool for startups in India', 'affordable blog automation India', 'AI SEO content generator for Indian businesses', 'automated blog writing platform', 'Blogy vs Jasper for Indian market']
      },
      content: `# Blogy – Best AI Blog Automation Tool in India

In the fast-paced world of digital marketing, creating consistent, SEO-optimized content is the key to organic growth. But for most Indian startups and SMBs, hiring a full content team isn't feasible. That's where **Blogy** comes in — India's most affordable and powerful AI blog automation tool.

## What is Blogy?

Blogy is an AI-powered blog generation platform that transforms simple keywords into fully optimized, publication-ready blog posts. Built specifically for the Indian market, Blogy understands local SEO dynamics, regional keyword patterns, and the unique content needs of Indian businesses.

### How It Works

- **Input your keyword** — Just enter your primary keyword and target audience
- **AI generates a complete blog** — From outline to full content in under 2 minutes
- **SEO optimization** — Automatic keyword density, meta tags, FAQ schema, and internal linking
- **Publish anywhere** — Export to WordPress, Medium, LinkedIn, Dev.to, or Hashnode

## Key Features of Blogy

### AI-Powered Content Generation

Blogy uses advanced AI models to generate human-like content that passes AI detection tests. The multi-stage pipeline includes keyword clustering, outline generation, section writing, and SEO optimization.

### Smart SEO Optimization

Every blog comes with:
- Optimized meta title and description
- 1-2% keyword density (industry standard)
- FAQ schema for featured snippets
- Internal linking suggestions
- GEO optimization for AI search engines

### Multi-Platform Publishing

Export your blogs in the perfect format for any platform:
- **Medium** — With proper tags and canonical URL
- **LinkedIn** — Formatted for article publishing
- **WordPress** — With HTML and Yoast/RankMath settings
- **Dev.to** — With frontmatter and proper formatting
- **Hashnode** — With table of contents support

## Why Indian Businesses Choose Blogy

### Cost Effective

At a fraction of the cost of traditional content agencies, Blogy delivers consistent, high-quality content. Indian startups save up to 80% on content creation costs.

### Built for Indian Market

Unlike global tools, Blogy understands Indian search patterns, local keywords, and regional SEO dynamics. Whether you're targeting Mumbai, Delhi, or tier-2 cities, Blogy optimizes accordingly.

### Scalable Content Production

Need 10 blogs a month? Or 100? Blogy scales with your needs without compromising quality. Our AI pipeline ensures every piece of content meets SEO standards.

## Blogy vs Competitors

| Feature | Blogy | Jasper | Copy.ai | Writesonic |
|---------|-------|--------|---------|------------|
| India Focus | ✅ | ❌ | ❌ | ❌ |
| SEO Optimization | Built-in | Plugin | Basic | Basic |
| Price (Monthly) | ₹999 | $49 | $36 | $16 |
| Multi-Platform Export | ✅ | ❌ | ❌ | ❌ |
| GEO Optimization | ✅ | ❌ | ❌ | ❌ |

## Getting Started with Blogy

1. **Sign up** for a free account at blogy.ai
2. **Enter your keyword** — Tell us what you want to write about
3. **Customize settings** — Choose audience, tone, and blog length
4. **Generate** — Watch as AI creates your blog in real-time
5. **Review & Publish** — Edit if needed, then export to any platform

## Frequently Asked Questions

**What is Blogy?**

Blogy is India's #1 AI blog automation tool that generates SEO-optimized blog posts from simple keyword inputs. It's designed specifically for Indian startups and businesses.

**How much does Blogy cost?**

Blogy starts at ₹999/month, making it the most affordable AI blog tool for Indian businesses. A free trial is also available.

**Can Blogy replace content writers?**

Blogy augments content creation — it generates high-quality drafts that human writers can refine. This saves 70-80% of content creation time.

**Is the content SEO optimized?**

Yes! Every blog includes optimized meta tags, keyword density (1-2%), FAQ schema, internal linking suggestions, and GEO optimization for AI search engines.

**Which platforms can I publish to?**

Blogy supports export to Medium, LinkedIn, WordPress, Dev.to, and Hashnode with platform-specific formatting.

## Ready to Automate Your Blog?

Join thousands of Indian businesses already using Blogy to scale their organic traffic by 300%. Start your free trial today!

**[Get Started Free →](#)** | **[Book a Demo →](#)**`
    },
    {
      title: 'How Blogy is Disrupting Martech – Organic Traffic on Autopilot',
      meta_title: 'How Blogy Disrupts Martech | Organic Traffic on Autopilot, Cheapest SEO',
      meta_description: 'Learn how Blogy is revolutionizing martech with AI-driven organic traffic growth. The cheapest SEO automation tool for Indian businesses. Full analysis inside.',
      primary_keyword: 'Blogy martech disruption',
      target_audience: 'SaaS',
      blog_intent: 'transactional',
      tone: 'persuasive',
      keywords_data: {
        primary: 'Blogy martech disruption',
        secondary: ['martech stack', 'organic traffic autopilot', 'cheapest SEO tool', 'AI marketing automation', 'content marketing platform'],
        lsi: ['marketing technology', 'search engine optimization', 'content strategy', 'growth hacking', 'digital transformation'],
        long_tail: ['how Blogy disrupts martech industry', 'cheapest SEO automation tool India', 'organic traffic on autopilot with AI', 'Blogy vs traditional SEO agencies', 'AI content marketing for Indian startups']
      },
      content: `# How Blogy is Disrupting Martech – Organic Traffic on Autopilot, Cheapest SEO

The martech landscape is valued at $509 billion globally, yet most Indian businesses still struggle with the basics — getting organic traffic. While enterprises spend lakhs on SEO agencies and content teams, startups are left behind. Until now.

**Blogy** is rewriting the rules of martech by putting organic traffic generation on complete autopilot. And at a price point that makes every other solution look overpriced.

## The Problem with Traditional Martech

### Content Creation is Expensive

The average SEO content agency in India charges ₹5,000-15,000 per blog post. For a startup publishing 20 blogs a month, that's ₹1-3 lakhs — just on content. Add SEO tools (₹3,000-10,000/month), and you're looking at a significant marketing budget.

### Manual SEO is Time-Consuming

Traditional SEO workflows involve:
- Keyword research (2-3 hours)
- Content brief creation (1-2 hours)
- Writing (4-6 hours per blog)
- SEO optimization (1-2 hours)
- Publishing and formatting (1 hour)

That's 10-14 hours per blog post. For a team of one, that means 2-3 blogs per week at most.

### Existing Tools Don't Solve the Full Problem

Most martech tools solve one piece of the puzzle:
- **SEMrush/Ahrefs** — Great for research, but don't write content
- **Jasper/Copy.ai** — Generate content, but without SEO optimization
- **WordPress/CMS** — Publish content, but don't create it
- **Surfer SEO** — Optimize content, but don't generate it

No single tool handles the entire pipeline from keyword to published, optimized blog.

## How Blogy Changes Everything

### The Full-Stack Content Engine

Blogy is the first platform to handle the entire content lifecycle:

1. **Keyword Input** → Enter one keyword
2. **NLP Clustering** → AI generates secondary, LSI, and long-tail keywords
3. **SERP Analysis** → Competitor headings, content gaps, opportunities identified
4. **Outline Generation** → SEO-optimized H1-H4 structure
5. **Content Writing** → Human-like, keyword-rich, readable content
6. **SEO Optimization** → Meta tags, FAQ schema, internal linking
7. **GEO Optimization** → Optimized for AI search engines (ChatGPT, Gemini)
8. **Multi-Platform Export** → One-click publish to 5 platforms

### The Price Disruption

| Solution | Monthly Cost | Blogs/Month | Cost Per Blog |
|----------|-------------|-------------|---------------|
| SEO Agency | ₹1-3 Lakhs | 20 | ₹5,000-15,000 |
| Freelance Writer | ₹60,000 | 20 | ₹3,000 |
| Jasper + Surfer + WordPress | ₹8,000 | 20 | ₹400 |
| **Blogy** | **₹999** | **Unlimited** | **₹0** |

Yes, you read that right. **Unlimited blogs for ₹999/month.** That's 93% cheaper than the next best alternative.

## The GEO Advantage

### What is GEO?

GEO (Generative Engine Optimization) is the next evolution of SEO. Instead of just optimizing for Google's traditional algorithm, GEO prepares your content for AI-powered search engines like:
- ChatGPT Search
- Google Gemini
- Perplexity
- Bing Copilot

### How Blogy Does GEO

Every blog generated by Blogy includes:
- **Structured answer blocks** — Concise, factual answers that AI can extract
- **FAQ schema** — Machine-readable Q&A for featured snippets
- **Direct answer formatting** — Short, authoritative statements for AI citation
- **Entity optimization** — Clear entity relationships for knowledge graphs

## Real Results

### Case Study: TechStart India

- **Before Blogy**: 500 organic visitors/month, 3 blogs/month, ₹45,000 content spend
- **After 6 Months**: 15,000 organic visitors/month, 30 blogs/month, ₹999 content spend
- **ROI**: 2,900% increase in traffic, 98% reduction in content costs

### Case Study: FinanceHub

- **Before Blogy**: 2,000 organic visitors/month, manual SEO
- **After 3 Months**: 8,500 organic visitors/month, fully automated
- **Key Win**: 12 featured snippets acquired, 45% increase in lead generation

## Why Now is the Time

The convergence of three trends makes Blogy's timing perfect:

1. **AI maturity** — Language models can now produce human-quality content
2. **GEO emergence** — AI search engines are creating new ranking opportunities
3. **Cost pressure** — Indian startups need growth without burning cash

## The Future of Martech is Automated

Blogy isn't just a tool — it's a paradigm shift. By automating the entire content marketing pipeline, we're making organic traffic accessible to every Indian business, regardless of budget.

## Frequently Asked Questions

**How is Blogy different from other AI writing tools?**

Blogy is the only platform that handles the complete pipeline from keyword to published, SEO-optimized blog. Other tools only solve one part of the problem.

**What makes Blogy the cheapest SEO solution?**

At ₹999/month for unlimited blogs, Blogy eliminates the need for separate keyword tools, writing tools, SEO tools, and publishing tools. One subscription replaces 4-5 tools.

**Does Blogy work for all industries?**

Yes! Blogy's AI adapts to any industry — tech, finance, healthcare, e-commerce, education, and more. The keyword clustering engine understands domain-specific terminology.

**How does GEO optimization help my business?**

GEO prepares your content for AI search engines like ChatGPT and Gemini, which are rapidly growing in usage. Early adopters of GEO will have a significant competitive advantage.

**Can I try Blogy for free?**

Absolutely! Start with our free trial — no credit card required. Generate your first AI-optimized blog in under 2 minutes.

## Start Your Martech Revolution

Stop overpaying for content. Stop waiting weeks for blog posts. Start generating organic traffic on autopilot with Blogy.

**[Start Free Trial →](#)** | **[See Pricing →](#)** | **[Book Demo →](#)**`
    }
  ];

  for (const blog of sampleBlogs) {
    const id = uuidv4();
    const seoAnalysis = analyzeContent(blog.content, blog.primary_keyword, blog.meta_title, blog.meta_description);
    const seoData = {
      meta_title: blog.meta_title,
      meta_description: blog.meta_description,
      faq_schema: { "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [] },
      internal_links: [],
      analysis: seoAnalysis,
      improvements: [
        'Add more internal links between related blog sections',
        'Include statistics and data points for better credibility',
        'Optimize images with keyword-rich alt text',
        'Add table of contents for better user experience',
        'Include author bio and schema markup for E-E-A-T signals'
      ]
    };

    db.insert('blogs', {
      id,
      title: blog.title,
      meta_title: blog.meta_title,
      meta_description: blog.meta_description,
      content: blog.content,
      primary_keyword: blog.primary_keyword,
      keywords_data: blog.keywords_data,
      seo_data: seoData,
      serp_data: {},
      target_audience: blog.target_audience,
      blog_intent: blog.blog_intent,
      tone: blog.tone,
      target_country: 'India',
      word_count: blog.content.split(/\s+/).length,
      status: 'published',
      created_at: new Date().toISOString()
    });

    db.insert('seo_scores', {
      id: uuidv4(),
      blog_id: id,
      seo_score: seoAnalysis.seo_score,
      readability: seoAnalysis.readability,
      keyword_density: seoAnalysis.keyword_density,
      ai_detection: seoAnalysis.ai_detection,
      snippet_score: seoAnalysis.snippet_score,
      internal_linking_score: seoAnalysis.internal_linking_score,
      scored_at: new Date().toISOString()
    });
  }

  console.log('✅ Sample blogs seeded successfully!');
}

// Initialize
seedSampleBlogs();

app.listen(PORT, () => {
  console.log(`\n🚀 Blogy API Server running on http://localhost:${PORT}`);
  console.log(`📊 Mode: ${DEMO_MODE ? '🎮 DEMO (set GEMINI_API_KEY in .env for live AI)' : '🤖 LIVE (Gemini AI)'}`);
  console.log(`📝 Endpoints:`);
  console.log(`   POST /api/blogs/generate  - Generate a new blog`);
  console.log(`   GET  /api/blogs           - List all blogs`);
  console.log(`   GET  /api/blogs/:id       - Get a blog`);
  console.log(`   POST /api/seo/analyze     - Analyze content SEO`);
  console.log(`   POST /api/seo/serp-gap    - SERP gap analysis`);
  console.log(`   POST /api/seo/traffic     - Traffic prediction`);
  console.log(`   POST /api/seo/content-matrix - Content matrix analysis`);
  console.log(`   POST /api/export/:platform - Export to platform`);
  console.log(`   POST /api/stress/start    - Start stress test`);
  console.log(`   GET  /api/stress/status   - Stress test status\n`);
});
