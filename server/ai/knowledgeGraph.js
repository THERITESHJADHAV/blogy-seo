/**
 * Knowledge Graph Schema Generator (JSON-LD)
 * Extracts entities from blog content and generates structured data
 * for Generative Engine Optimization (GEO)
 */

const ENTITY_PATTERNS = {
  Organization: [
    'Blogy', 'Google', 'Microsoft', 'OpenAI', 'LinkedIn', 'Medium', 'WordPress',
    'HubSpot', 'SEMrush', 'Ahrefs', 'Jasper', 'Writesonic', 'Copy.ai', 'Surfer SEO',
    'Dev.to', 'Hashnode', 'Perplexity', 'ChatGPT', 'Bing', 'Yahoo'
  ],
  Technology: [
    'AI', 'NLP', 'Machine Learning', 'Deep Learning', 'GPT', 'Gemini', 'LLM',
    'SEO', 'GEO', 'Natural Language Processing', 'TF-IDF', 'BERT', 'API',
    'React', 'Node.js', 'Express', 'JavaScript', 'Python', 'HTML', 'CSS',
    'JSON-LD', 'Schema Markup', 'REST API', 'Markdown', 'Vite', 'Tailwind'
  ],
  Concept: [
    'keyword density', 'readability', 'content optimization', 'organic traffic',
    'search engine ranking', 'SERP', 'featured snippets', 'backlinks',
    'domain authority', 'content marketing', 'inbound marketing', 'CTR',
    'click-through rate', 'bounce rate', 'page authority', 'E-E-A-T',
    'knowledge graph', 'schema markup', 'canonical URL', 'meta description',
    'internal linking', 'keyword clustering', 'long-tail keywords', 'LSI keywords',
    'content gap', 'martech', 'GEO optimization', 'generative engine optimization'
  ],
  Product: [
    'Blogy', 'Jasper', 'Surfer SEO', 'Writesonic', 'Copy.ai', 'Frase',
    'Google Search Console', 'Google Analytics', 'Yoast', 'RankMath',
    'Ahrefs', 'SEMrush', 'Moz', 'Screaming Frog'
  ],
  Place: [
    'India', 'Mumbai', 'Delhi', 'Bangalore', 'Hyderabad', 'Chennai', 'Pune',
    'Kolkata', 'Jaipur', 'Ahmedabad', 'United States', 'USA', 'UK'
  ]
};

const SAMEAS_MAP = {
  'Blogy': ['https://blogy.ai'],
  'Google': ['https://www.google.com', 'https://en.wikipedia.org/wiki/Google'],
  'SEO': ['https://en.wikipedia.org/wiki/Search_engine_optimization'],
  'GEO': ['https://en.wikipedia.org/wiki/Generative_engine_optimization'],
  'ChatGPT': ['https://chat.openai.com', 'https://en.wikipedia.org/wiki/ChatGPT'],
  'Gemini': ['https://gemini.google.com'],
  'LinkedIn': ['https://www.linkedin.com'],
  'Medium': ['https://medium.com'],
  'WordPress': ['https://wordpress.org'],
  'India': ['https://en.wikipedia.org/wiki/India'],
  'NLP': ['https://en.wikipedia.org/wiki/Natural_language_processing'],
  'Machine Learning': ['https://en.wikipedia.org/wiki/Machine_learning'],
  'Jasper': ['https://www.jasper.ai'],
  'SEMrush': ['https://www.semrush.com'],
  'Ahrefs': ['https://ahrefs.com'],
};

/**
 * Extract entities from blog content
 */
function extractEntities(content, keyword) {
  const entities = [];
  const found = new Set();

  for (const [type, patterns] of Object.entries(ENTITY_PATTERNS)) {
    for (const pattern of patterns) {
      const regex = new RegExp(`\\b${pattern.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'gi');
      const matches = content.match(regex);
      if (matches && !found.has(pattern.toLowerCase())) {
        found.add(pattern.toLowerCase());
        entities.push({
          name: pattern,
          type,
          mentions: matches.length,
          relevance: calculateRelevance(matches.length, content.length),
          sameAs: SAMEAS_MAP[pattern] || []
        });
      }
    }
  }

  // Add the primary keyword as a core concept if not already found
  if (!found.has(keyword.toLowerCase())) {
    entities.push({
      name: keyword,
      type: 'Concept',
      mentions: (content.match(new RegExp(keyword.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi')) || []).length,
      relevance: 1.0,
      sameAs: []
    });
  }

  return entities.sort((a, b) => b.relevance - a.relevance);
}

function calculateRelevance(mentions, contentLength) {
  const wordsApprox = contentLength / 5;
  const density = (mentions / wordsApprox) * 100;
  return Math.min(1.0, Math.round(density * 50) / 100);
}

/**
 * Generate JSON-LD Knowledge Graph schema
 */
function generateKnowledgeGraph(content, keyword, title, description) {
  const entities = extractEntities(content, keyword);

  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      // Article schema
      {
        '@type': 'Article',
        '@id': `#article`,
        headline: title,
        description: description,
        about: entities.filter(e => e.relevance >= 0.3).map(e => ({
          '@type': mapEntityType(e.type),
          name: e.name,
          ...(e.sameAs.length > 0 ? { sameAs: e.sameAs } : {})
        })),
        keywords: entities.map(e => e.name).join(', '),
        inLanguage: 'en',
        isAccessibleForFree: true
      },
      // WebPage schema
      {
        '@type': 'WebPage',
        '@id': '#webpage',
        name: title,
        description: description,
        primaryImageOfPage: { '@type': 'ImageObject', url: '' }
      },
      // Organization (publisher)
      {
        '@type': 'Organization',
        '@id': '#publisher',
        name: 'Blogy',
        url: 'https://blogy.ai',
        logo: { '@type': 'ImageObject', url: 'https://blogy.ai/logo.png' }
      },
      // Entity nodes
      ...entities.filter(e => e.relevance >= 0.2).map(e => ({
        '@type': mapEntityType(e.type),
        '@id': `#entity-${e.name.toLowerCase().replace(/\s+/g, '-')}`,
        name: e.name,
        ...(e.sameAs.length > 0 ? { sameAs: e.sameAs } : {})
      }))
    ]
  };

  return {
    entities,
    jsonld: graph,
    stats: {
      totalEntities: entities.length,
      entityTypes: [...new Set(entities.map(e => e.type))],
      topEntities: entities.slice(0, 10).map(e => ({ name: e.name, type: e.type, relevance: e.relevance })),
      coverage: Math.round((entities.filter(e => e.relevance >= 0.2).length / Math.max(entities.length, 1)) * 100)
    }
  };
}

function mapEntityType(type) {
  const map = {
    Organization: 'Organization',
    Technology: 'SoftwareApplication',
    Concept: 'DefinedTerm',
    Product: 'SoftwareApplication',
    Place: 'Place'
  };
  return map[type] || 'Thing';
}

module.exports = { generateKnowledgeGraph, extractEntities };
