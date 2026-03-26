const express = require('express');
const router = express.Router();
const stressTestQueue = require('../ai/stressTest');

// Sample keyword pool for stress testing
const SAMPLE_KEYWORDS = [
  'AI blog automation India', 'best SEO tools 2026', 'content marketing strategy',
  'organic traffic growth', 'keyword research guide', 'digital marketing trends',
  'startup marketing India', 'SaaS growth hacking', 'B2B content strategy',
  'blog writing tips', 'SEO optimization techniques', 'social media marketing',
  'email marketing automation', 'conversion rate optimization', 'landing page design',
  'PPC advertising guide', 'affiliate marketing India', 'influencer marketing strategy',
  'video marketing trends', 'podcast marketing guide', 'ecommerce SEO tips',
  'local SEO strategies', 'voice search optimization', 'mobile SEO best practices',
  'technical SEO audit', 'link building strategies', 'content gap analysis',
  'competitor analysis tools', 'Google Analytics guide', 'search console tips',
  'schema markup guide', 'core web vitals', 'page speed optimization',
  'user experience design', 'A/B testing guide', 'marketing analytics tools',
  'brand building strategy', 'customer retention tips', 'lead generation tactics',
  'sales funnel optimization', 'webinar marketing guide', 'community building tips',
  'personal branding India', 'freelance marketing tips', 'agency growth strategies',
  'martech stack setup', 'marketing budget planning', 'growth marketing playbook',
  'content calendar template', 'editorial workflow guide', 'AI content detection bypass'
];

// Start a stress test
router.post('/start', (req, res) => {
  try {
    const { keywords, count = 50 } = req.body;
    const testKeywords = keywords && keywords.length > 0
      ? keywords.slice(0, 50)
      : SAMPLE_KEYWORDS.slice(0, Math.min(count, 50));

    const result = stressTestQueue.start(testKeywords);
    if (result.error) {
      return res.status(409).json(result);
    }
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: 'Failed to start stress test', details: error.message });
  }
});

// Get stress test status
router.get('/status', (req, res) => {
  try {
    const status = stressTestQueue.getStatus();
    res.json(status);
  } catch (error) {
    res.status(500).json({ error: 'Failed to get status', details: error.message });
  }
});

// Reset stress test
router.post('/reset', (req, res) => {
  try {
    stressTestQueue.reset();
    res.json({ success: true, message: 'Stress test reset' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to reset', details: error.message });
  }
});

module.exports = router;
