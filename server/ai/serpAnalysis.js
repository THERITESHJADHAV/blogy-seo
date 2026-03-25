/**
 * SERP Gap Analysis Module
 * Simulates competitor analysis with headings, gaps, and keyword density comparison
 */

const { GoogleGenerativeAI } = require('@google/generative-ai');
require('dotenv').config();

const DEMO_MODE = !process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY === 'your_gemini_api_key_here';

async function analyzeSERPGap(keyword) {
  if (!DEMO_MODE) {
    try {
      const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
      const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });
      const prompt = `Analyze the SERP competition for the keyword "${keyword}" in India. Return a JSON object with:
- "competitors": array of 5 objects with "name", "title", "headings" (array of H2 headings they use), "estimated_da" (domain authority 1-100)
- "content_gaps": array of 5 topics/angles that competitors are NOT covering well
- "opportunities": array of 5 ranking opportunity descriptions
- "keyword_density_comparison": object with "average" (number), "recommended" (number)
- "difficulty_score": number 1-100

Return ONLY valid JSON.`;
      const result = await model.generateContent(prompt);
      const text = result.response.text().replace(/```json?\n?/g, '').replace(/```/g, '').trim();
      return JSON.parse(text);
    } catch (err) {
      console.error('SERP analysis Gemini error:', err.message);
    }
  }

  return {
    competitors: [
      {
        name: 'ContentBot.ai',
        title: `${keyword} - Complete Guide | ContentBot`,
        headings: ['What is ' + keyword, 'Benefits', 'How to Use', 'Pricing', 'Alternatives'],
        estimated_da: 45
      },
      {
        name: 'BlogNLP.com',
        title: `Best ${keyword} Tools in 2026`,
        headings: ['Top Tools', 'Comparison', 'Features', 'Reviews'],
        estimated_da: 52
      },
      {
        name: 'SEMrush Blog',
        title: `${keyword}: A Beginner's Guide`,
        headings: ['Introduction', 'Step-by-Step', 'Advanced Tips', 'Case Studies'],
        estimated_da: 78
      },
      {
        name: 'HubSpot Blog',
        title: `How ${keyword} Transforms Content Marketing`,
        headings: ['The Problem', 'The Solution', 'Implementation', 'ROI Data'],
        estimated_da: 85
      },
      {
        name: 'NeilPatel.com',
        title: `${keyword} - Everything You Need to Know`,
        headings: ['Overview', 'Strategy', 'Tools', 'Results', 'FAQ'],
        estimated_da: 82
      }
    ],
    content_gaps: [
      'India-specific pricing and use cases',
      'Comparison with Indian competitors',
      'Regional language support analysis',
      'Integration with Indian business tools',
      'Case studies from Indian startups'
    ],
    opportunities: [
      'Target long-tail keywords with Indian geographic modifiers',
      'Create comparison content with 10+ tools',
      'Build a free tool or calculator to attract backlinks',
      'Publish case studies with specific ROI numbers',
      'Create video content to capture YouTube SERP features'
    ],
    keyword_density_comparison: {
      average: 1.4,
      recommended: 1.5
    },
    difficulty_score: 45
  };
}

module.exports = { analyzeSERPGap };
