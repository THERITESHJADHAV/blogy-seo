import { useState, useEffect } from 'react';
import { BarChart3, Target, Eye, Brain, Zap, Link2, Search, Loader2 } from 'lucide-react';
import { getBlogs, analyzeSEO, serpGapAnalysis } from '../services/api';
import ScoreCard from '../components/ScoreCard';

export default function Analysis() {
  const [blogs, setBlogs] = useState([]);
  const [selectedBlog, setSelectedBlog] = useState(null);
  const [serpData, setSerpData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [analyzing, setAnalyzing] = useState(false);
  const [keyword, setKeyword] = useState('');

  useEffect(() => {
    async function load() {
      try {
        const res = await getBlogs();
        setBlogs(res.data);
        if (res.data.length > 0) setSelectedBlog(res.data[0]);
      } catch (err) { console.error(err); }
      finally { setLoading(false); }
    }
    load();
  }, []);

  const handleSerpAnalysis = async () => {
    if (!keyword.trim()) return;
    setAnalyzing(true);
    try {
      const res = await serpGapAnalysis({ keyword });
      setSerpData(res.data);
    } catch (err) { console.error(err); }
    finally { setAnalyzing(false); }
  };

  if (loading) return (
    <div className="flex items-center justify-center h-screen">
      <div className="w-10 h-10 border-4 border-brand-500 border-t-transparent rounded-full animate-spin" />
    </div>
  );

  return (
    <div className="p-8 max-w-7xl mx-auto animate-fade-in space-y-8">
      <div>
        <h1 className="text-3xl font-display font-bold text-white mb-1">
          <BarChart3 className="w-8 h-8 inline mr-2 text-brand-400" />
          SEO <span className="gradient-text">Analysis</span>
        </h1>
        <p className="text-gray-400">Analyze blog content for SEO performance, readability, and AI detection</p>
      </div>

      {/* Blog Selector */}
      {blogs.length > 0 && (
        <div className="glass-card p-5">
          <label className="text-sm font-medium text-gray-300 mb-2 block">Select Blog to Analyze</label>
          <select
            value={selectedBlog?.id || ''}
            onChange={(e) => setSelectedBlog(blogs.find(b => b.id === e.target.value))}
            className="glass-input w-full"
          >
            {blogs.map(b => <option key={b.id} value={b.id} className="bg-surface-800">{b.title}</option>)}
          </select>
        </div>
      )}

      {/* SEO Scores Grid */}
      {selectedBlog && (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          <ScoreCard label="SEO Score" value={selectedBlog.seo_score || 0} color={selectedBlog.seo_score >= 70 ? 'green' : 'yellow'} icon={Target} />
          <ScoreCard label="Readability" value={selectedBlog.readability || 0} color="purple" icon={Eye} />
          <ScoreCard label="Keyword Density" value={selectedBlog.keyword_density || 0} max={5} suffix="%" color="brand" icon={Search} />
          <ScoreCard label="AI Detection" value={selectedBlog.ai_detection || 0} suffix="%" color={selectedBlog.ai_detection <= 30 ? 'green' : 'red'} icon={Brain} />
          <ScoreCard label="Snippet Score" value={selectedBlog.snippet_score || 0} color="cyan" icon={Zap} />
          <ScoreCard label="Linking Score" value={selectedBlog.internal_linking_score || 0} color="brand" icon={Link2} />
        </div>
      )}

      {/* Detailed Analysis */}
      {selectedBlog && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Content Metrics */}
          <div className="glass-card p-6">
            <h3 className="text-sm font-semibold text-white mb-4">📊 Content Metrics</h3>
            <div className="space-y-3">
              {[
                { label: 'Word Count', value: selectedBlog.word_count || 0, good: (selectedBlog.word_count || 0) >= 1000 },
                { label: 'Primary Keyword', value: selectedBlog.primary_keyword, good: true },
                { label: 'Target Audience', value: selectedBlog.target_audience, good: true },
                { label: 'Blog Intent', value: selectedBlog.blog_intent, good: true },
                { label: 'Tone', value: selectedBlog.tone, good: true },
              ].map((m, i) => (
                <div key={i} className="flex justify-between items-center py-2 border-b border-white/5">
                  <span className="text-xs text-gray-400">{m.label}</span>
                  <span className={`text-xs font-medium ${m.good ? 'text-emerald-400' : 'text-amber-400'}`}>{m.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Bug Detection */}
          <div className="glass-card p-6">
            <h3 className="text-sm font-semibold text-white mb-4">🐞 SEO Issues Detection</h3>
            <div className="space-y-2">
              {[
                { issue: 'Meta title length', status: (selectedBlog.meta_title?.length || 0) >= 50 && (selectedBlog.meta_title?.length || 0) <= 70, detail: `${selectedBlog.meta_title?.length || 0} chars` },
                { issue: 'Meta description length', status: (selectedBlog.meta_description?.length || 0) >= 140 && (selectedBlog.meta_description?.length || 0) <= 165, detail: `${selectedBlog.meta_description?.length || 0} chars` },
                { issue: 'Keyword density (1-2%)', status: (selectedBlog.keyword_density || 0) >= 0.8 && (selectedBlog.keyword_density || 0) <= 2.5, detail: `${selectedBlog.keyword_density || 0}%` },
                { issue: 'Content length (1000+)', status: (selectedBlog.word_count || 0) >= 1000, detail: `${selectedBlog.word_count || 0} words` },
                { issue: 'AI Detection (<30%)', status: (selectedBlog.ai_detection || 0) <= 30, detail: `${selectedBlog.ai_detection || 0}%` },
                { issue: 'Readability (60+)', status: (selectedBlog.readability || 0) >= 60, detail: `Score: ${selectedBlog.readability || 0}` },
              ].map((item, i) => (
                <div key={i} className={`flex items-center justify-between p-2 rounded-lg ${item.status ? 'bg-emerald-500/5' : 'bg-red-500/5'}`}>
                  <div className="flex items-center gap-2">
                    <span className={`text-sm ${item.status ? '✅' : '❌'}`}>{item.status ? '✅' : '❌'}</span>
                    <span className="text-xs text-gray-300">{item.issue}</span>
                  </div>
                  <span className={`text-xs font-mono ${item.status ? 'text-emerald-400' : 'text-red-400'}`}>{item.detail}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* SERP Gap Analysis */}
      <div className="glass-card p-6">
        <h3 className="text-sm font-semibold text-white mb-4">🔍 SERP Gap Analysis</h3>
        <div className="flex gap-3 mb-4">
          <input
            type="text"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            placeholder="Enter keyword for SERP analysis..."
            className="glass-input flex-1"
          />
          <button onClick={handleSerpAnalysis} disabled={analyzing} className="btn-primary flex items-center gap-2">
            {analyzing ? <Loader2 className="w-4 h-4 animate-spin" /> : <Search className="w-4 h-4" />}
            Analyze
          </button>
        </div>

        {serpData && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-4">
            <div>
              <h4 className="text-xs font-medium text-gray-400 mb-3">Top Competitors</h4>
              <div className="space-y-2">
                {serpData.competitors?.map((c, i) => (
                  <div key={i} className="p-3 rounded-lg bg-white/5">
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-xs font-medium text-white">{c.name}</span>
                      <span className="text-[10px] px-2 py-0.5 rounded bg-brand-500/20 text-brand-400">DA {c.estimated_da}</span>
                    </div>
                    <p className="text-[10px] text-gray-500">{c.title}</p>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h4 className="text-xs font-medium text-gray-400 mb-3">Content Gaps & Opportunities</h4>
              <div className="space-y-1.5 mb-4">
                {serpData.content_gaps?.map((gap, i) => (
                  <div key={i} className="flex items-start gap-2 text-xs text-amber-400 p-2 rounded bg-amber-500/5">
                    <span>⚡</span>{gap}
                  </div>
                ))}
              </div>
              <div className="space-y-1.5">
                {serpData.opportunities?.map((opp, i) => (
                  <div key={i} className="flex items-start gap-2 text-xs text-emerald-400 p-2 rounded bg-emerald-500/5">
                    <span>🎯</span>{opp}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
