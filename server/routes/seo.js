const express = require('express');
const router = express.Router();
const { analyzeContent } = require('../ai/seoValidator');
const { analyzeSERPGap, compareOutlines } = require('../ai/serpAnalysis');
const { predictTraffic } = require('../ai/trafficPredictor');
const { generateLinkingSuggestions } = require('../ai/linkingEngine');

// Analyze content SEO
router.post('/analyze', (req, res) => {
  try {
    const { content, keyword, metaTitle, metaDescription, faq } = req.body;
    if (!content || !keyword) {
      return res.status(400).json({ error: 'Content and keyword are required' });
    }
    const analysis = analyzeContent(content, keyword, metaTitle, metaDescription, faq);
    res.json(analysis);
  } catch (error) {
    res.status(500).json({ error: 'Analysis failed', details: error.message });
  }
});

// SERP gap analysis
router.post('/serp-gap', async (req, res) => {
  try {
    const { keyword } = req.body;
    if (!keyword) return res.status(400).json({ error: 'Keyword is required' });
    const analysis = await analyzeSERPGap(keyword);
    res.json(analysis);
  } catch (error) {
    res.status(500).json({ error: 'SERP analysis failed', details: error.message });
  }
});

// Traffic prediction
router.post('/traffic', (req, res) => {
  try {
    const { keywordDifficulty = 50, searchVolume = 1000, seoScore = 75 } = req.body;
    const prediction = predictTraffic(keywordDifficulty, searchVolume, seoScore);
    res.json(prediction);
  } catch (error) {
    res.status(500).json({ error: 'Traffic prediction failed', details: error.message });
  }
});

// Internal linking suggestions
router.post('/linking', (req, res) => {
  try {
    const { keyword } = req.body;
    if (!keyword) return res.status(400).json({ error: 'Keyword is required' });
    const suggestions = generateLinkingSuggestions(keyword);
    res.json(suggestions);
  } catch (error) {
    res.status(500).json({ error: 'Linking analysis failed', details: error.message });
  }
});

// Content Matrix — Competitor outline comparison with Unique Information Gain
router.post('/content-matrix', (req, res) => {
  try {
    const { keyword, userOutline } = req.body;
    if (!keyword) return res.status(400).json({ error: 'Keyword is required' });
    const matrix = compareOutlines(userOutline || null, keyword);
    res.json(matrix);
  } catch (error) {
    res.status(500).json({ error: 'Content matrix analysis failed', details: error.message });
  }
});

module.exports = router;
