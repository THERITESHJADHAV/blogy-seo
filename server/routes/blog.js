const express = require('express');
const router = express.Router();
const { v4: uuidv4 } = require('uuid');
const db = require('../db');
const { runFullPipeline } = require('../ai/pipeline');
const { analyzeContent } = require('../ai/seoValidator');
const { analyzeSERPGap } = require('../ai/serpAnalysis');
const { generateLinkingSuggestions } = require('../ai/linkingEngine');

// Generate a new blog
router.post('/generate', async (req, res) => {
  try {
    const {
      primaryKeyword,
      targetAudience = 'startup',
      blogIntent = 'informational',
      tone = 'professional',
      targetCountry = 'India',
      wordCount = 1500
    } = req.body;

    if (!primaryKeyword) {
      return res.status(400).json({ error: 'Primary keyword is required' });
    }

    // Run the full AI pipeline
    const result = await runFullPipeline({
      primaryKeyword, targetAudience, blogIntent, tone, targetCountry, wordCount
    });

    // Analyze SEO
    const seoAnalysis = analyzeContent(
      result.content,
      primaryKeyword,
      result.meta_title,
      result.meta_description,
      result.outline?.faq
    );

    // Get SERP gap data
    const serpData = await analyzeSERPGap(primaryKeyword);

    // Get linking suggestions
    const linkingData = generateLinkingSuggestions(primaryKeyword);

    // Save to database
    const id = uuidv4();
    const blogEntry = {
      id,
      title: result.title,
      meta_title: result.meta_title,
      meta_description: result.meta_description,
      content: result.content,
      primary_keyword: primaryKeyword,
      keywords_data: result.keywordsData,
      seo_data: { ...result.seoData, analysis: seoAnalysis, linking: linkingData },
      knowledge_graph: result.knowledgeGraph || null,
      serp_data: serpData,
      target_audience: targetAudience,
      blog_intent: blogIntent,
      tone,
      target_country: targetCountry,
      word_count: result.wordCount,
      status: 'published',
      created_at: new Date().toISOString()
    };
    db.insert('blogs', blogEntry);

    // Save SEO scores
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

    res.json({
      id,
      title: result.title,
      meta_title: result.meta_title,
      meta_description: result.meta_description,
      content: result.content,
      keywords: result.keywordsData,
      outline: result.outline,
      seo: { ...result.seoData, analysis: seoAnalysis, linking: linkingData },
      serp: serpData,
      word_count: result.wordCount
    });

  } catch (error) {
    console.error('Blog generation error:', error);
    res.status(500).json({ error: 'Failed to generate blog', details: error.message });
  }
});

// Get all blogs
router.get('/', (req, res) => {
  try {
    const blogs = db.getBlogsWithScores();
    res.json(blogs);
  } catch (error) {
    console.error('Error fetching blogs:', error);
    res.status(500).json({ error: 'Failed to fetch blogs' });
  }
});

// Get single blog
router.get('/:id', (req, res) => {
  try {
    const blog = db.getBlogWithScores(req.params.id);
    if (!blog) return res.status(404).json({ error: 'Blog not found' });
    res.json(blog);
  } catch (error) {
    console.error('Error fetching blog:', error);
    res.status(500).json({ error: 'Failed to fetch blog' });
  }
});

// Delete a blog
router.delete('/:id', (req, res) => {
  try {
    db.deleteBy('seo_scores', 'blog_id', req.params.id);
    db.deleteBy('traffic_predictions', 'blog_id', req.params.id);
    const deleted = db.delete('blogs', req.params.id);
    if (!deleted) return res.status(404).json({ error: 'Blog not found' });
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete blog' });
  }
});

module.exports = router;
