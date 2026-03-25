/**
 * Simple JSON file-based database
 * No native dependencies required
 */
const fs = require('fs');
const path = require('path');

const DB_PATH = path.join(__dirname, 'data.json');

function loadDB() {
  try {
    if (fs.existsSync(DB_PATH)) {
      const raw = fs.readFileSync(DB_PATH, 'utf-8');
      return JSON.parse(raw);
    }
  } catch (err) {
    console.error('DB load error:', err.message);
  }
  return { blogs: [], seo_scores: [], traffic_predictions: [] };
}

function saveDB(data) {
  try {
    fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2), 'utf-8');
  } catch (err) {
    console.error('DB save error:', err.message);
  }
}

// Initialize DB
let db = loadDB();

const database = {
  // Get all items from a collection
  getAll(collection) {
    return db[collection] || [];
  },

  // Get one item by id
  getById(collection, id) {
    return (db[collection] || []).find(item => item.id === id) || null;
  },

  // Insert an item
  insert(collection, item) {
    if (!db[collection]) db[collection] = [];
    db[collection].push(item);
    saveDB(db);
    return item;
  },

  // Update an item
  update(collection, id, updates) {
    const idx = (db[collection] || []).findIndex(item => item.id === id);
    if (idx === -1) return null;
    db[collection][idx] = { ...db[collection][idx], ...updates };
    saveDB(db);
    return db[collection][idx];
  },

  // Delete an item
  delete(collection, id) {
    const before = (db[collection] || []).length;
    db[collection] = (db[collection] || []).filter(item => item.id !== id);
    saveDB(db);
    return (db[collection] || []).length < before;
  },

  // Delete by field (e.g., delete scores by blog_id)
  deleteBy(collection, field, value) {
    db[collection] = (db[collection] || []).filter(item => item[field] !== value);
    saveDB(db);
  },

  // Count items
  count(collection) {
    return (db[collection] || []).length;
  },

  // Aggregate: average of a field
  avg(collection, field) {
    const items = db[collection] || [];
    if (items.length === 0) return 0;
    const sum = items.reduce((acc, item) => acc + (Number(item[field]) || 0), 0);
    return sum / items.length;
  },

  // Aggregate: sum of a field
  sum(collection, field) {
    return (db[collection] || []).reduce((acc, item) => acc + (Number(item[field]) || 0), 0);
  },

  // Join blogs with seo_scores
  getBlogsWithScores() {
    const blogs = db.blogs || [];
    const scores = db.seo_scores || [];
    return blogs.map(blog => {
      const score = scores.find(s => s.blog_id === blog.id) || {};
      return {
        ...blog,
        seo_score: score.seo_score || 0,
        readability: score.readability || 0,
        keyword_density: score.keyword_density || 0,
        ai_detection: score.ai_detection || 0,
        snippet_score: score.snippet_score || 0,
        internal_linking_score: score.internal_linking_score || 0
      };
    }).sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
  },

  // Get a single blog with scores
  getBlogWithScores(id) {
    const blog = this.getById('blogs', id);
    if (!blog) return null;
    const score = (db.seo_scores || []).find(s => s.blog_id === id) || {};
    return {
      ...blog,
      seo_score: score.seo_score || 0,
      readability: score.readability || 0,
      keyword_density: score.keyword_density || 0,
      ai_detection: score.ai_detection || 0,
      snippet_score: score.snippet_score || 0,
      internal_linking_score: score.internal_linking_score || 0
    };
  }
};

module.exports = database;
