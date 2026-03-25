const express = require('express');
const router = express.Router();
const db = require('../db');
const { adaptForPlatform } = require('../ai/platformAdapter');

// Export blog to a platform
router.post('/:platform', (req, res) => {
  try {
    const { platform } = req.params;
    const { blogId } = req.body;

    if (!blogId) return res.status(400).json({ error: 'Blog ID is required' });

    const blog = db.getById('blogs', blogId);
    if (!blog) return res.status(404).json({ error: 'Blog not found' });

    const blogData = {
      title: blog.title,
      content: blog.content,
      meta_title: blog.meta_title,
      meta_description: blog.meta_description,
      keywordsData: blog.keywords_data || { primary: blog.primary_keyword }
    };

    const exported = adaptForPlatform(blogData, platform);
    res.json(exported);
  } catch (error) {
    res.status(500).json({ error: 'Export failed', details: error.message });
  }
});

// Get all supported platforms
router.get('/platforms/list', (req, res) => {
  res.json({
    platforms: [
      { id: 'medium', name: 'Medium', icon: '📝', color: '#00ab6c' },
      { id: 'linkedin', name: 'LinkedIn', icon: '💼', color: '#0077b5' },
      { id: 'wordpress', name: 'WordPress', icon: '🌐', color: '#21759b' },
      { id: 'devto', name: 'Dev.to', icon: '👩‍💻', color: '#0a0a0a' },
      { id: 'hashnode', name: 'Hashnode', icon: '📘', color: '#2962ff' }
    ]
  });
});

module.exports = router;
