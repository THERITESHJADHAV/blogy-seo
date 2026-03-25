/**
 * SEO Validation Engine
 * Calculates: keyword density, readability (Flesch), SEO score, AI detection, snippet score
 */

function calculateKeywordDensity(content, keyword) {
  const words = content.toLowerCase().split(/\s+/);
  const keywordLower = keyword.toLowerCase();
  const keywordWords = keywordLower.split(/\s+/);
  let count = 0;

  for (let i = 0; i <= words.length - keywordWords.length; i++) {
    const segment = words.slice(i, i + keywordWords.length).join(' ');
    if (segment === keywordLower) count++;
  }

  return parseFloat(((count * keywordWords.length / words.length) * 100).toFixed(2));
}

function calculateFleschReadability(content) {
  const sentences = content.split(/[.!?]+/).filter(s => s.trim().length > 0);
  const words = content.split(/\s+/).filter(w => w.length > 0);
  const syllables = words.reduce((total, word) => total + countSyllables(word), 0);

  if (sentences.length === 0 || words.length === 0) return 0;

  const avgSentenceLength = words.length / sentences.length;
  const avgSyllablesPerWord = syllables / words.length;

  const score = 206.835 - (1.015 * avgSentenceLength) - (84.6 * avgSyllablesPerWord);
  return Math.max(0, Math.min(100, Math.round(score)));
}

function countSyllables(word) {
  word = word.toLowerCase().replace(/[^a-z]/g, '');
  if (word.length <= 3) return 1;
  word = word.replace(/(?:[^laeiouy]es|ed|[^laeiouy]e)$/, '');
  word = word.replace(/^y/, '');
  const matches = word.match(/[aeiouy]{1,2}/g);
  return matches ? matches.length : 1;
}

function calculateSEOScore(content, keyword, metaTitle, metaDescription) {
  let score = 0;
  const contentLower = content.toLowerCase();
  const keywordLower = keyword.toLowerCase();

  // Keyword in title (15 points)
  if (metaTitle && metaTitle.toLowerCase().includes(keywordLower)) score += 15;

  // Keyword in meta description (10 points)
  if (metaDescription && metaDescription.toLowerCase().includes(keywordLower)) score += 10;

  // Keyword density (15 points)
  const density = calculateKeywordDensity(content, keyword);
  if (density >= 0.8 && density <= 2.5) score += 15;
  else if (density >= 0.5 && density <= 3) score += 8;

  // Content length (10 points)
  const wordCount = content.split(/\s+/).length;
  if (wordCount >= 1500) score += 10;
  else if (wordCount >= 1000) score += 7;
  else if (wordCount >= 500) score += 4;

  // Headings (10 points)
  const hasH1 = /^#\s/m.test(content);
  const hasH2 = /^##\s/m.test(content);
  const hasH3 = /^###\s/m.test(content);
  if (hasH1) score += 3;
  if (hasH2) score += 4;
  if (hasH3) score += 3;

  // Bullet points / lists (5 points)
  if (/^[-*]\s/m.test(content)) score += 5;

  // FAQ section (10 points)
  if (contentLower.includes('faq') || contentLower.includes('frequently asked')) score += 10;

  // Internal links (5 points)
  if (/\[.*?\]\(.*?\)/.test(content)) score += 5;

  // Paragraph length (10 points)
  const paragraphs = content.split(/\n\n/).filter(p => p.trim().length > 50);
  const longParagraphs = paragraphs.filter(p => p.split(/\s+/).length > 150);
  if (longParagraphs.length === 0) score += 10;
  else if (longParagraphs.length <= 2) score += 5;

  // Meta title length (5 points)
  if (metaTitle && metaTitle.length >= 50 && metaTitle.length <= 70) score += 5;

  // Meta description length (5 points)
  if (metaDescription && metaDescription.length >= 140 && metaDescription.length <= 165) score += 5;

  return Math.min(100, score);
}

function estimateAIDetection(content) {
  // Simulate AI detection based on content patterns
  let humanScore = 50;
  
  // Variation in sentence length (more human)
  const sentences = content.split(/[.!?]+/).filter(s => s.trim().length > 0);
  const lengths = sentences.map(s => s.split(/\s+/).length);
  if (lengths.length > 1) {
    const avg = lengths.reduce((a, b) => a + b, 0) / lengths.length;
    const variance = lengths.reduce((sum, l) => sum + Math.pow(l - avg, 2), 0) / lengths.length;
    if (variance > 50) humanScore += 15;
    else if (variance > 20) humanScore += 8;
  }

  // Use of contractions (more human)
  const contractions = ["don't", "won't", "can't", "it's", "we're", "you're", "they're"];
  const hasContractions = contractions.some(c => content.toLowerCase().includes(c));
  if (hasContractions) humanScore += 10;

  // Questions in content (more human)
  if ((content.match(/\?/g) || []).length >= 3) humanScore += 5;

  // Personal pronouns (more human)
  const personalPronouns = ['I ', 'we ', 'you ', 'our ', 'your '];
  const pronounCount = personalPronouns.reduce((count, p) => 
    count + (content.toLowerCase().match(new RegExp(p, 'g')) || []).length, 0);
  if (pronounCount > 10) humanScore += 10;

  // Exclamation marks (more human)
  if ((content.match(/!/g) || []).length >= 2) humanScore += 5;

  // Unique vocabulary ratio (more human = more diverse)
  const words = content.toLowerCase().split(/\s+/);
  const uniqueRatio = new Set(words).size / words.length;
  if (uniqueRatio > 0.5) humanScore += 5;

  const aiDetection = Math.max(5, Math.min(95, 100 - humanScore));
  return aiDetection;
}

function calculateSnippetScore(content, faq) {
  let score = 0;

  // Has FAQ section
  if (faq && faq.length > 0) score += 30;
  if (content.toLowerCase().includes('faq')) score += 10;

  // Has structured headings
  if (/^##\s/m.test(content)) score += 15;

  // Has bullet points or numbered lists
  if (/^[-*]\s/m.test(content) || /^\d+\.\s/m.test(content)) score += 15;

  // Has definition-style content (What is...)
  if (/what is/i.test(content)) score += 10;

  // Has how-to content
  if (/how to/i.test(content)) score += 10;

  // Concise answer blocks (short paragraphs after headings)
  const afterHeading = content.match(/^##.*\n\n.{30,200}\n/gm);
  if (afterHeading && afterHeading.length >= 2) score += 10;

  return Math.min(100, score);
}

function calculateInternalLinkingScore(content) {
  const links = content.match(/\[.*?\]\(.*?\)/g) || [];
  const linkCount = links.length;

  if (linkCount >= 5) return 90;
  if (linkCount >= 3) return 70;
  if (linkCount >= 1) return 50;
  return 20;
}

function analyzeContent(content, keyword, metaTitle, metaDescription, faq) {
  return {
    seo_score: calculateSEOScore(content, keyword, metaTitle, metaDescription),
    readability: calculateFleschReadability(content),
    keyword_density: calculateKeywordDensity(content, keyword),
    ai_detection: estimateAIDetection(content),
    snippet_score: calculateSnippetScore(content, faq),
    internal_linking_score: calculateInternalLinkingScore(content),
    word_count: content.split(/\s+/).length,
    paragraph_count: content.split(/\n\n/).filter(p => p.trim().length > 0).length,
    heading_count: (content.match(/^#{1,4}\s/gm) || []).length,
    sentence_count: content.split(/[.!?]+/).filter(s => s.trim().length > 0).length
  };
}

module.exports = { analyzeContent, calculateKeywordDensity, calculateFleschReadability, calculateSEOScore };
