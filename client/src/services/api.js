import axios from 'axios';

const API_BASE = '/api';

const api = axios.create({
  baseURL: API_BASE,
  timeout: 120000, // 2 min for AI generation
  headers: { 'Content-Type': 'application/json' }
});

// Blog APIs
export const generateBlog = (data) => api.post('/blogs/generate', data);
export const getBlogs = () => api.get('/blogs');
export const getBlog = (id) => api.get(`/blogs/${id}`);
export const deleteBlog = (id) => api.delete(`/blogs/${id}`);

// SEO APIs
export const analyzeSEO = (data) => api.post('/seo/analyze', data);
export const serpGapAnalysis = (data) => api.post('/seo/serp-gap', data);
export const predictTraffic = (data) => api.post('/seo/traffic', data);
export const getLinkingSuggestions = (data) => api.post('/seo/linking', data);
export const contentMatrixAnalysis = (data) => api.post('/seo/content-matrix', data);

// Export APIs
export const exportBlog = (platform, blogId) => api.post(`/export/${platform}`, { blogId });
export const getPlatforms = () => api.get('/export/platforms/list');

// Stats
export const getStats = () => api.get('/stats');
export const getHealth = () => api.get('/health');

// Stress Test APIs
export const startStressTest = (data) => api.post('/stress/start', data);
export const getStressStatus = () => api.get('/stress/status');
export const resetStressTest = () => api.post('/stress/reset');

export default api;
