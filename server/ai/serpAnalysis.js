/**
 * SERP Gap Analysis Module
 * - Competitor analysis with headings, gaps, and keyword density comparison
 * - Competitor Content Matrix with "Unique Information Gain" scoring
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

// ========== COMPETITOR CONTENT MATRIX ==========

/**
 * Generate mock competitor outlines for a given keyword
 */
function generateCompetitorOutlines(keyword) {
  const competitorProfiles = [
    {
      name: 'ContentBot.ai',
      da: 45,
      style: 'beginner-friendly',
      topics: [
        `What is ${keyword}`,
        `Why ${keyword} Matters`,
        `Getting Started with ${keyword}`,
        `${keyword} Best Practices`,
        `${keyword} Tools and Resources`,
        `Common ${keyword} Mistakes`,
        `Conclusion`
      ]
    },
    {
      name: 'BlogNLP.com',
      da: 52,
      style: 'listicle',
      topics: [
        `Top 10 ${keyword} Strategies`,
        `${keyword} vs Traditional Methods`,
        `Benefits of ${keyword}`,
        `How to Measure ${keyword} Success`,
        `${keyword} Case Studies`,
        `Future of ${keyword}`
      ]
    },
    {
      name: 'SEMrush Blog',
      da: 78,
      style: 'data-driven',
      topics: [
        `${keyword}: Industry Overview`,
        `${keyword} Statistics and Trends 2026`,
        `Step-by-Step ${keyword} Implementation`,
        `Advanced ${keyword} Techniques`,
        `${keyword} ROI Analysis`,
        `Measuring ${keyword} Performance`,
        `Expert Tips for ${keyword}`,
        `${keyword} Frequently Asked Questions`
      ]
    },
    {
      name: 'HubSpot Blog',
      da: 85,
      style: 'inbound-focused',
      topics: [
        `The Definitive Guide to ${keyword}`,
        `How ${keyword} Drives Revenue`,
        `${keyword} Framework for Marketers`,
        `Building a ${keyword} Strategy`,
        `${keyword} Integration with CRM`,
        `Scaling ${keyword} for Enterprise`,
        `${keyword} Automation Playbook`
      ]
    },
    {
      name: 'NeilPatel.com',
      da: 82,
      style: 'actionable',
      topics: [
        `${keyword} — Complete Beginner's Guide`,
        `My ${keyword} Results: A Case Study`,
        `7 ${keyword} Hacks That Actually Work`,
        `${keyword} on a Budget`,
        `${keyword} Checklist`,
        `Common ${keyword} Myths Debunked`,
        `${keyword} FAQ`
      ]
    }
  ];

  return competitorProfiles;
}

/**
 * Compare user outline against competitor outlines
 * Computes "Unique Information Gain" — a key Google ranking factor in 2026
 */
function compareOutlines(userOutline, keyword) {
  const competitors = generateCompetitorOutlines(keyword);

  // Normalize user topics
  const userTopics = [];
  if (userOutline && userOutline.sections) {
    for (const section of userOutline.sections) {
      userTopics.push(section.heading.toLowerCase());
      if (section.subheadings) {
        for (const sub of section.subheadings) {
          userTopics.push(sub.toLowerCase());
        }
      }
    }
  }

  // Build a master topic universe from all competitors
  const allCompetitorTopics = new Set();
  const topicFrequency = {}; // how many competitors cover each topic

  for (const comp of competitors) {
    for (const topic of comp.topics) {
      const normalized = topic.toLowerCase();
      allCompetitorTopics.add(normalized);
      topicFrequency[normalized] = (topicFrequency[normalized] || 0) + 1;
    }
  }

  // Compute per-competitor overlap with user
  const matrix = competitors.map(comp => {
    const compTopicsLower = comp.topics.map(t => t.toLowerCase());

    // Topics the user covers but this competitor doesn't
    const userUnique = userTopics.filter(ut =>
      !compTopicsLower.some(ct => ct.includes(ut) || ut.includes(ct) || levenshteinSimilarity(ut, ct) > 0.6)
    );

    // Topics this competitor covers but user doesn't
    const compUnique = compTopicsLower.filter(ct =>
      !userTopics.some(ut => ct.includes(ut) || ut.includes(ct) || levenshteinSimilarity(ut, ct) > 0.6)
    );

    // Shared topics
    const shared = compTopicsLower.filter(ct =>
      userTopics.some(ut => ct.includes(ut) || ut.includes(ct) || levenshteinSimilarity(ut, ct) > 0.6)
    );

    return {
      competitor: comp.name,
      da: comp.da,
      style: comp.style,
      totalTopics: comp.topics.length,
      topics: comp.topics,
      sharedWithUser: shared.length,
      uniqueToCompetitor: compUnique,
      uniqueToUser: userUnique.length,
      overlapPercent: Math.round((shared.length / Math.max(comp.topics.length, 1)) * 100)
    };
  });

  // Compute "Unique Information Gain" — topics user covers that NO competitor covers
  const uniqueGainTopics = userTopics.filter(ut =>
    ![...allCompetitorTopics].some(ct => ct.includes(ut) || ut.includes(ct) || levenshteinSimilarity(ut, ct) > 0.6)
  );

  // Topics ALL competitors cover but user misses
  const missedTopics = [...allCompetitorTopics].filter(ct => {
    const freq = topicFrequency[ct] || 0;
    const userCovers = userTopics.some(ut => ct.includes(ut) || ut.includes(ct) || levenshteinSimilarity(ut, ct) > 0.6);
    return freq >= 3 && !userCovers; // at least 3 out of 5 competitors cover it
  });

  // Calculate the final Information Gain Score
  const uniqueGainScore = Math.min(100, Math.round(
    (uniqueGainTopics.length / Math.max(userTopics.length, 1)) * 60 +
    (1 - missedTopics.length / Math.max([...allCompetitorTopics].size, 1)) * 40
  ));

  return {
    matrix,
    uniqueInformationGain: {
      score: uniqueGainScore,
      uniqueTopics: uniqueGainTopics,
      missedHighPriorityTopics: missedTopics.slice(0, 8),
      totalUserTopics: userTopics.length,
      totalCompetitorTopics: allCompetitorTopics.size
    },
    recommendation: uniqueGainScore >= 70
      ? 'Excellent! Your content offers strong unique value compared to competitors.'
      : uniqueGainScore >= 40
        ? 'Good coverage, but consider adding the missed high-priority topics to strengthen your rank potential.'
        : 'Your content closely mirrors competitor content. Add unique angles, data, or perspectives for better Information Gain.'
  };
}

/**
 * Simple similarity measure between two strings (Jaccard on words)
 */
function levenshteinSimilarity(a, b) {
  const setA = new Set(a.split(/\s+/));
  const setB = new Set(b.split(/\s+/));
  const intersection = [...setA].filter(x => setB.has(x));
  const union = new Set([...setA, ...setB]);
  return intersection.length / union.size;
}

module.exports = { analyzeSERPGap, compareOutlines, generateCompetitorOutlines };
