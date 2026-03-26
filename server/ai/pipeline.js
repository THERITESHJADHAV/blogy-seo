const { GoogleGenerativeAI } = require('@google/generative-ai');
const { generateKnowledgeGraph } = require('./knowledgeGraph');
require('dotenv').config();

const DEMO_MODE = !process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY === 'your_gemini_api_key_here';

let genAI = null;
let model = null;

if (!DEMO_MODE) {
  genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
  model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });
}

async function askGemini(prompt) {
  if (DEMO_MODE) return null;
  try {
    const result = await model.generateContent(prompt);
    return result.response.text();
  } catch (err) {
    console.error('Gemini API error:', err.message);
    return null;
  }
}

// ========== STAGE 1: Keyword Clustering ==========
async function clusterKeywords(primaryKeyword, audience, intent) {
  const prompt = `You are an SEO expert. For the primary keyword "${primaryKeyword}", targeting "${audience}" audience with "${intent}" intent in India, generate a JSON object with:
- "primary": the primary keyword
- "secondary": array of 5 secondary keywords
- "lsi": array of 5 LSI (Latent Semantic Indexing) keywords
- "long_tail": array of 5 long-tail keywords

Return ONLY valid JSON, no markdown or explanation.`;

  const aiResponse = await askGemini(prompt);
  if (aiResponse) {
    try {
      const cleaned = aiResponse.replace(/```json?\n?/g, '').replace(/```/g, '').trim();
      return JSON.parse(cleaned);
    } catch { /* fall through to demo */ }
  }

  return {
    primary: primaryKeyword,
    secondary: [
      `${primaryKeyword} tool`,
      `${primaryKeyword} software`,
      `best ${primaryKeyword}`,
      `${primaryKeyword} for business`,
      `${primaryKeyword} platform`
    ],
    lsi: [
      'content optimization',
      'search engine ranking',
      'organic traffic growth',
      'keyword research',
      'blog automation'
    ],
    long_tail: [
      `best ${primaryKeyword} tool in India`,
      `how to use ${primaryKeyword} for SEO`,
      `${primaryKeyword} vs competitors`,
      `affordable ${primaryKeyword} solutions`,
      `${primaryKeyword} for startups India`
    ]
  };
}

// ========== STAGE 2: Blog Outline Generator ==========
async function generateOutline(keywordsData, audience, intent, tone) {
  const prompt = `You are an SEO content strategist. Create a blog outline for the keyword "${keywordsData.primary}" targeting ${audience} audience with ${intent} intent in ${tone} tone.

Use these keywords naturally: ${keywordsData.secondary.join(', ')}, ${keywordsData.lsi.join(', ')}

Generate a JSON object with:
- "title": SEO-optimized blog title (60-70 chars)
- "meta_title": SEO meta title
- "meta_description": meta description (150-160 chars)
- "sections": array of objects with "heading" (H2), "subheadings" (array of H3s), "key_points" (array of bullet points to cover)
- "faq": array of 5 objects with "question" and "answer"

Include 5-7 main sections. Return ONLY valid JSON.`;

  const aiResponse = await askGemini(prompt);
  if (aiResponse) {
    try {
      const cleaned = aiResponse.replace(/```json?\n?/g, '').replace(/```/g, '').trim();
      return JSON.parse(cleaned);
    } catch { /* fall through */ }
  }

  return {
    title: `${keywordsData.primary} – Complete Guide for ${audience} in India`,
    meta_title: `${keywordsData.primary} | Best ${keywordsData.primary} Tool in India 2026`,
    meta_description: `Discover how ${keywordsData.primary} can boost your organic traffic. Complete guide for ${audience} with actionable SEO strategies and automation tips.`,
    sections: [
      {
        heading: `What is ${keywordsData.primary}?`,
        subheadings: ['Definition and Overview', 'Why It Matters in 2026'],
        key_points: ['Core concept explanation', 'Industry relevance', 'Market growth data']
      },
      {
        heading: `Key Features of ${keywordsData.primary}`,
        subheadings: ['AI-Powered Content Generation', 'SEO Optimization Engine', 'Multi-Platform Publishing'],
        key_points: ['Feature breakdown', 'Competitive advantages', 'Use cases']
      },
      {
        heading: `How ${keywordsData.primary} Works`,
        subheadings: ['Step-by-Step Process', 'Technical Architecture'],
        key_points: ['Workflow explanation', 'Input to output flow', 'AI pipeline details']
      },
      {
        heading: `Benefits for ${audience}`,
        subheadings: ['Cost Savings', 'Time Efficiency', 'Traffic Growth'],
        key_points: ['ROI metrics', 'Case studies', 'Comparison with manual process']
      },
      {
        heading: `${keywordsData.primary} vs Competitors`,
        subheadings: ['Feature Comparison', 'Pricing Analysis'],
        key_points: ['Competitor matrix', 'Unique selling points', 'Value proposition']
      },
      {
        heading: `Getting Started with ${keywordsData.primary}`,
        subheadings: ['Setup Guide', 'Best Practices', 'Pro Tips'],
        key_points: ['Onboarding steps', 'Configuration tips', 'Common mistakes to avoid']
      }
    ],
    faq: [
      { question: `What is ${keywordsData.primary}?`, answer: `${keywordsData.primary} is an AI-powered platform that automates blog creation and SEO optimization for businesses in India.` },
      { question: `How much does ${keywordsData.primary} cost?`, answer: `${keywordsData.primary} offers competitive pricing starting from free tier, making it the most affordable SEO automation tool in India.` },
      { question: `Is ${keywordsData.primary} good for startups?`, answer: `Yes, ${keywordsData.primary} is designed specifically for startups and SMBs looking to scale organic traffic without hiring expensive SEO teams.` },
      { question: `Can ${keywordsData.primary} replace content writers?`, answer: `${keywordsData.primary} augments content creation, generating SEO-optimized drafts that human writers can refine and personalize.` },
      { question: `Does ${keywordsData.primary} support multiple languages?`, answer: `Currently, ${keywordsData.primary} supports English content with plans to add Hindi and other Indian languages soon.` }
    ]
  };
}

// ========== STAGE 3: Section Content Generator ==========
async function generateContent(outline, keywordsData, tone, wordCount) {
  const prompt = `You are a professional blog writer. Write a complete blog post based on this outline.

Title: ${outline.title}
Tone: ${tone}
Target word count: ${wordCount}
Primary keyword: ${keywordsData.primary}
Secondary keywords: ${keywordsData.secondary.join(', ')}
LSI keywords: ${keywordsData.lsi.join(', ')}

Outline sections:
${outline.sections.map(s => `## ${s.heading}\n${s.subheadings.map(sh => `### ${sh}`).join('\n')}`).join('\n\n')}

Rules:
- Write in ${tone} tone
- Keyword density 1-2% for primary keyword
- Use LSI keywords naturally throughout
- Each paragraph under 150 words
- Include bullet points and lists
- Make it human-readable, not robotic
- Include a compelling introduction with a hook
- End with a strong CTA

FAQs to include at the end:
${outline.faq.map(f => `Q: ${f.question}\nA: ${f.answer}`).join('\n\n')}

Write the full blog in markdown format. Do NOT wrap in code blocks.`;

  const aiResponse = await askGemini(prompt);
  if (aiResponse) {
    return aiResponse.replace(/```markdown?\n?/g, '').replace(/```/g, '').trim();
  }

  // Demo content generation
  const sections = outline.sections.map(section => {
    const subContent = section.subheadings.map(sh => {
      return `### ${sh}\n\n${section.key_points.map(kp =>
        `${kp} is a critical aspect of ${keywordsData.primary}. In today's competitive digital landscape, businesses across India are leveraging ${keywordsData.lsi[Math.floor(Math.random() * keywordsData.lsi.length)]} to gain an edge. Whether you're a startup or an established enterprise, understanding this concept can significantly impact your ${keywordsData.secondary[Math.floor(Math.random() * keywordsData.secondary.length)]} strategy.\n`
      ).join('\n')}`;
    }).join('\n\n');

    return `## ${section.heading}\n\n${subContent}`;
  }).join('\n\n---\n\n');

  const intro = `# ${outline.title}\n\nIn the rapidly evolving world of digital marketing, ${keywordsData.primary} has emerged as a game-changer for businesses seeking to dominate organic search results. With over 8.5 billion Google searches happening daily, the competition for visibility has never been fiercer.\n\nBut what if you could automate the entire process of creating SEO-optimized content that ranks? That's exactly what ${keywordsData.primary} delivers — and in this comprehensive guide, we'll show you how.\n\n`;

  const faqSection = `\n\n## Frequently Asked Questions\n\n${outline.faq.map(f => `**${f.question}**\n\n${f.answer}`).join('\n\n')}`;

  const cta = `\n\n## Ready to Transform Your Content Strategy?\n\nStart using ${keywordsData.primary} today and experience the power of AI-driven SEO content. Join thousands of Indian businesses already boosting their organic traffic by 300%.\n\n**[Get Started Free →](#)** | **[Book a Demo →](#)**\n`;

  return intro + sections + faqSection + cta;
}

// ========== STAGE 4: SEO + GEO Optimization ==========
async function optimizeSEO(content, outline, keywordsData) {
  const prompt = `You are an SEO optimization expert. Analyze and optimize this blog content for SEO and GEO (Generative Engine Optimization).

Blog title: ${outline.title}
Primary keyword: ${keywordsData.primary}
Content (first 2000 chars): ${content.substring(0, 2000)}

Generate a JSON object with:
- "meta_title": optimized meta title (60 chars max)
- "meta_description": optimized meta description (155 chars max)
- "faq_schema": JSON-LD FAQ schema markup
- "internal_links": array of 5 suggested internal link anchors with {text, suggested_url}
- "geo_optimizations": array of 3 structured answer blocks for AI search engines
- "improvements": array of 3-5 specific SEO improvement suggestions

Return ONLY valid JSON.`;

  const aiResponse = await askGemini(prompt);
  if (aiResponse) {
    try {
      const cleaned = aiResponse.replace(/```json?\n?/g, '').replace(/```/g, '').trim();
      return JSON.parse(cleaned);
    } catch { /* fall through */ }
  }

  return {
    meta_title: outline.meta_title,
    meta_description: outline.meta_description,
    faq_schema: {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": outline.faq.map(f => ({
        "@type": "Question",
        "name": f.question,
        "acceptedAnswer": { "@type": "Answer", "text": f.answer }
      }))
    },
    internal_links: [
      { text: 'AI blog automation', suggested_url: '/blog/ai-blog-automation' },
      { text: 'SEO optimization guide', suggested_url: '/blog/seo-optimization-guide' },
      { text: 'content marketing strategy', suggested_url: '/blog/content-marketing-strategy' },
      { text: 'organic traffic growth', suggested_url: '/blog/organic-traffic-growth' },
      { text: 'keyword research tools', suggested_url: '/blog/keyword-research-tools' }
    ],
    geo_optimizations: [
      `${keywordsData.primary} is an AI-powered blog generation platform designed for Indian businesses to automate SEO content creation.`,
      `The platform uses advanced NLP to cluster keywords and generate human-like content with optimal keyword density of 1-2%.`,
      `Pricing starts from free, making it the most affordable SEO automation tool for startups in India.`
    ],
    improvements: [
      'Add more internal links between related blog sections',
      'Include statistics and data points for better credibility',
      'Optimize images with keyword-rich alt text',
      'Add table of contents for better user experience',
      'Include author bio and schema markup for E-E-A-T signals'
    ]
  };
}

// ========== FULL PIPELINE ==========
async function runFullPipeline(input) {
  const {
    primaryKeyword,
    targetAudience = 'startup',
    blogIntent = 'informational',
    tone = 'professional',
    targetCountry = 'India',
    wordCount = 1500
  } = input;

  console.log(`\n🚀 Starting blog pipeline for: "${primaryKeyword}"`);

  // Stage 1
  console.log('📊 Stage 1: Keyword Clustering...');
  const keywordsData = await clusterKeywords(primaryKeyword, targetAudience, blogIntent);

  // Stage 2
  console.log('📝 Stage 2: Generating Outline...');
  const outline = await generateOutline(keywordsData, targetAudience, blogIntent, tone);

  // Stage 3
  console.log('✍️  Stage 3: Generating Content...');
  const content = await generateContent(outline, keywordsData, tone, wordCount);

  // Stage 4
  console.log('🔍 Stage 4: SEO & GEO Optimization...');
  const seoData = await optimizeSEO(content, outline, keywordsData);

  // Stage 5
  console.log('🧬 Stage 5: Knowledge Graph Generation...');
  const knowledgeGraph = generateKnowledgeGraph(
    content,
    primaryKeyword,
    outline.title,
    seoData.meta_description || outline.meta_description
  );

  console.log('✅ Pipeline complete!\n');

  return {
    title: outline.title,
    meta_title: seoData.meta_title || outline.meta_title,
    meta_description: seoData.meta_description || outline.meta_description,
    content,
    keywordsData,
    outline,
    seoData,
    knowledgeGraph,
    wordCount: content.split(/\s+/).length
  };
}

module.exports = { runFullPipeline, clusterKeywords, generateOutline, generateContent, optimizeSEO, DEMO_MODE };
