import { useEffect } from 'react';
import { FileText, TrendingUp, Target, Brain, Eye, Sparkles, ArrowRight, BarChart3, Share2, Zap, Globe, Activity } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import useBlogyStore from '../store';
import BlogCard from '../components/BlogCard';

export default function Dashboard() {
  const { stats, blogs, loading, loadDashboard } = useBlogyStore();
  const navigate = useNavigate();

  useEffect(() => { loadDashboard(); }, [loadDashboard]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-brand-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-gray-400">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-display font-bold text-white mb-1">
            Welcome to <span className="gradient-text">Blogy</span>
          </h1>
          <p className="text-gray-400">AI-powered blog generation & SEO optimization platform</p>
        </div>
        <button onClick={() => navigate('/generate')} className="btn-primary flex items-center gap-2">
          <Sparkles className="w-4 h-4" />
          Generate Blog
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Demo Mode Badge */}
      {stats?.mode === 'demo' && (
        <div className="glass-card p-4 border-amber-500/20 bg-amber-500/5">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-amber-500/20 flex items-center justify-center">
              <Brain className="w-4 h-4 text-amber-400" />
            </div>
            <div>
              <p className="text-sm font-medium text-amber-400">Demo Mode Active</p>
              <p className="text-xs text-gray-500">Add your Gemini API key in server/.env for AI-powered generation</p>
            </div>
          </div>
        </div>
      )}

      {/* ===== BENTO GRID ===== */}
      <div className="grid grid-cols-4 lg:grid-cols-6 gap-4 auto-rows-[140px]">

        {/* Total Blogs — Large */}
        <div className="glass-card p-5 col-span-2 row-span-1 flex flex-col justify-between group hover:border-brand-500/30 transition-all">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-gray-400 uppercase tracking-wider">Total Blogs</span>
            <FileText className="w-5 h-5 text-brand-400 group-hover:scale-110 transition-transform" />
          </div>
          <div>
            <p className="text-4xl font-display font-bold text-white">{stats?.totalBlogs || 0}</p>
            <p className="text-[10px] text-gray-500 mt-1">Published articles in your library</p>
          </div>
        </div>

        {/* SEO Score — Circular Progress */}
        <div className="glass-card p-5 col-span-2 row-span-2 flex flex-col items-center justify-center group hover:border-emerald-500/30 transition-all">
          <div className="relative w-28 h-28 mb-3">
            <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="42" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="8" />
              <circle cx="50" cy="50" r="42" fill="none" stroke="url(#seoGrad)" strokeWidth="8" strokeLinecap="round"
                strokeDasharray={`${(stats?.avgSeoScore || 0) * 2.64} 264`}
                className="transition-all duration-1000"
              />
              <defs>
                <linearGradient id="seoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#10b981" />
                  <stop offset="100%" stopColor="#6366f1" />
                </linearGradient>
              </defs>
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-3xl font-display font-bold text-white">{stats?.avgSeoScore || 0}</span>
              <span className="text-[10px] text-gray-500">/ 100</span>
            </div>
          </div>
          <span className="text-xs font-medium text-gray-300">Average SEO Score</span>
          <span className="text-[10px] text-gray-500">Across all published blogs</span>
        </div>

        {/* Readability */}
        <div className="glass-card p-5 col-span-2 row-span-1 flex flex-col justify-between group hover:border-purple-500/30 transition-all">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-gray-400 uppercase tracking-wider">Readability</span>
            <Eye className="w-5 h-5 text-purple-400 group-hover:scale-110 transition-transform" />
          </div>
          <div>
            <p className="text-4xl font-display font-bold text-white">{stats?.avgReadability || 0}</p>
            <p className="text-[10px] text-gray-500 mt-1">Flesch reading ease score</p>
          </div>
        </div>

        {/* AI Detection */}
        <div className="glass-card p-5 col-span-2 row-span-1 flex flex-col justify-between group hover:border-cyan-500/30 transition-all">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-gray-400 uppercase tracking-wider">AI Detection</span>
            <Brain className="w-5 h-5 text-cyan-400 group-hover:scale-110 transition-transform" />
          </div>
          <div className="flex items-end gap-2">
            <p className="text-4xl font-display font-bold text-white">{stats?.avgAiDetection || 0}%</p>
            <span className={`text-[10px] px-2 py-0.5 rounded-full mb-1 ${(stats?.avgAiDetection || 0) <= 30 ? 'bg-emerald-500/20 text-emerald-400' : 'bg-red-500/20 text-red-400'}`}>
              {(stats?.avgAiDetection || 0) <= 30 ? 'Safe' : 'High'}
            </span>
          </div>
        </div>

        {/* Total Words */}
        <div className="glass-card p-5 col-span-2 row-span-1 flex flex-col justify-between group hover:border-pink-500/30 transition-all">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-gray-400 uppercase tracking-wider">Total Words</span>
            <Sparkles className="w-5 h-5 text-pink-400 group-hover:scale-110 transition-transform" />
          </div>
          <div>
            <p className="text-4xl font-display font-bold text-white">{(stats?.totalWords || 0).toLocaleString()}</p>
            <p className="text-[10px] text-gray-500 mt-1">Words generated by AI engine</p>
          </div>
        </div>

        {/* Quick Actions — Spans full width */}
        <div className="glass-card p-5 col-span-4 lg:col-span-6 row-span-1 flex items-center gap-4">
          <span className="text-xs font-medium text-gray-400 uppercase tracking-wider mr-2 whitespace-nowrap">Quick Actions</span>
          {[
            { title: 'SEO Analysis', icon: BarChart3, path: '/analysis', gradient: 'from-emerald-600 to-teal-600' },
            { title: 'Traffic Prediction', icon: TrendingUp, path: '/traffic', gradient: 'from-purple-600 to-pink-600' },
            { title: 'Export', icon: Share2, path: '/export', gradient: 'from-blue-600 to-cyan-600' },
            { title: 'Stress Test', icon: Zap, path: '/stress-test', gradient: 'from-amber-600 to-orange-600' },
            { title: 'Features', icon: Globe, path: '/features', gradient: 'from-indigo-600 to-violet-600' },
          ].map((action) => (
            <button
              key={action.title}
              onClick={() => navigate(action.path)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r ${action.gradient} text-white text-xs font-medium hover:opacity-90 transition-opacity flex-1 justify-center`}
            >
              <action.icon className="w-4 h-4" />
              {action.title}
            </button>
          ))}
        </div>
      </div>

      {/* Recent Blogs */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-display font-semibold text-white">Recent Blogs</h2>
          <button onClick={() => navigate('/generate')} className="text-sm text-brand-400 hover:text-brand-300 flex items-center gap-1">
            Create New <ArrowRight className="w-3 h-3" />
          </button>
        </div>

        {blogs.length === 0 ? (
          <div className="glass-card p-12 text-center">
            <FileText className="w-12 h-12 text-gray-600 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-300 mb-2">No blogs yet</h3>
            <p className="text-sm text-gray-500 mb-4">Generate your first AI-powered SEO blog</p>
            <button onClick={() => navigate('/generate')} className="btn-primary">
              <Sparkles className="w-4 h-4 inline mr-2" />
              Generate First Blog
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {blogs.map((blog) => (
              <BlogCard key={blog.id} blog={blog} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
