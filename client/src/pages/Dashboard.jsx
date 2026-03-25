import { useEffect, useState } from 'react';
import { FileText, TrendingUp, Target, Brain, Eye, Sparkles, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { getStats, getBlogs } from '../services/api';
import ScoreCard from '../components/ScoreCard';
import BlogCard from '../components/BlogCard';

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    async function load() {
      try {
        const [statsRes, blogsRes] = await Promise.all([getStats(), getBlogs()]);
        setStats(statsRes.data);
        setBlogs(blogsRes.data);
      } catch (err) {
        console.error('Failed to load dashboard:', err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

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

  const quickStats = [
    { label: 'Total Blogs', value: stats?.totalBlogs || 0, icon: FileText, color: 'brand' },
    { label: 'Avg SEO Score', value: stats?.avgSeoScore || 0, icon: Target, suffix: '', color: stats?.avgSeoScore >= 70 ? 'green' : 'yellow' },
    { label: 'Avg Readability', value: stats?.avgReadability || 0, icon: Eye, suffix: '', color: 'purple' },
    { label: 'AI Detection', value: stats?.avgAiDetection || 0, icon: Brain, suffix: '%', color: stats?.avgAiDetection <= 30 ? 'green' : 'red' },
    { label: 'Total Words', value: stats?.totalWords || 0, max: Math.max(stats?.totalWords || 1, 1), icon: Sparkles, color: 'cyan' },
  ];

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8 animate-fade-in">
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

      {/* Mode Badge */}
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

      {/* Quick Stats */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {quickStats.map((stat) => (
          <ScoreCard
            key={stat.label}
            label={stat.label}
            value={stat.value}
            max={stat.max || 100}
            suffix={stat.suffix}
            color={stat.color}
            icon={stat.icon}
            size="sm"
          />
        ))}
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

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { title: 'SEO Analysis', desc: 'Analyze blog content for SEO performance', path: '/analysis', icon: BarChart3, gradient: 'from-emerald-600/20 to-teal-600/20' },
          { title: 'Traffic Prediction', desc: 'Estimate traffic for your keywords', path: '/traffic', icon: TrendingUp, gradient: 'from-purple-600/20 to-pink-600/20' },
          { title: 'Multi-Platform Export', desc: 'Export to Medium, LinkedIn, WordPress & more', path: '/export', icon: Share2, gradient: 'from-blue-600/20 to-cyan-600/20' },
        ].map((action) => (
          <div
            key={action.title}
            onClick={() => navigate(action.path)}
            className={`glass-card p-6 cursor-pointer bg-gradient-to-br ${action.gradient} border-white/5`}
          >
            <action.icon className="w-8 h-8 text-white/70 mb-3" />
            <h3 className="text-sm font-semibold text-white mb-1">{action.title}</h3>
            <p className="text-xs text-gray-400">{action.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

// Need these for the quick actions section
import { BarChart3, Share2 } from 'lucide-react';
