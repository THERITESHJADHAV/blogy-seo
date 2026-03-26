import { create } from 'zustand';
import { getStats, getBlogs, getBlog } from './services/api';

const useBlogyStore = create((set, get) => ({
  // State
  stats: null,
  blogs: [],
  selectedBlog: null,
  activePanel: 'overview', // overview | analysis | preview
  loading: false,
  error: null,

  // Actions
  fetchStats: async () => {
    try {
      const res = await getStats();
      set({ stats: res.data });
    } catch (err) {
      set({ error: err.message });
    }
  },

  fetchBlogs: async () => {
    set({ loading: true });
    try {
      const res = await getBlogs();
      set({ blogs: res.data, loading: false });
    } catch (err) {
      set({ error: err.message, loading: false });
    }
  },

  selectBlog: async (id) => {
    if (!id) { set({ selectedBlog: null }); return; }
    try {
      const res = await getBlog(id);
      set({ selectedBlog: res.data });
    } catch (err) {
      set({ error: err.message });
    }
  },

  setActivePanel: (panel) => set({ activePanel: panel }),

  loadDashboard: async () => {
    set({ loading: true });
    try {
      const [statsRes, blogsRes] = await Promise.all([getStats(), getBlogs()]);
      set({ stats: statsRes.data, blogs: blogsRes.data, loading: false });
    } catch (err) {
      set({ error: err.message, loading: false });
    }
  },

  clearError: () => set({ error: null })
}));

export default useBlogyStore;
