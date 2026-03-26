import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Download, Share2, Target, Eye, Brain, Zap, Link2, FileText, Tag, Globe } from 'lucide-react';
import { getBlog } from '../services/api';
import ScoreCard from '../components/ScoreCard';
import ReactMarkdown from 'react-markdown';

export default function BlogView() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('content');

  useEffect(() => {
    async function load() {
      try {
        const res = await getBlog(id);
        setBlog(res.data);
      } catch (err) {
        console.error('Failed to load blog:', err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [id]);

  if (loading) return (
    <div className="flex items-center justify-center h-screen">
      <div className="w-10 h-10 border-4 border-brand-500 border-t-transparent rounded-full animate-spin" />
    </div>
  );

  if (!blog) return (
    <div className="p-8 text-center">
      <p className="text-gray-400">Blog not found</p>
      <button onClick={() => navigate('/')} className="btn-primary mt-4">Go Home</button>
    </div>
  );

  const seoData = blog.seo_data || {};
  const analysis = seoData.analysis || {};
  const keywords = blog.keywords_data || {};
  const tabs = [
    { key: 'content', label: 'Content', icon: FileText },
    { key: 'seo', label: 'SEO Report', icon: Target },
    { key: 'keywords', label: 'Keywords', icon: Tag },
    { key: 'knowledge', label: 'Knowledge Graph', icon: Globe },
  ];

  return (
    <div className="p-8 max-w-7xl mx-auto animate-fade-in">
      {/* Header */}
      <div className="flex items-center gap-4 mb-6">
        <button onClick={() => navigate('/')} className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors">
          <ArrowLeft className="w-5 h-5 text-gray-400" />
        </button>
        <div className="flex-1">
          <h1 className="text-2xl font-display font-bold text-white">{blog.title}</h1>
          <p className="text-sm text-gray-400 mt-1">{blog.meta_description}</p>
        </div>
        <div className="flex gap-2">
          <button onClick={() => navigate('/export')} className="btn-secondary flex items-center gap-2 text-sm">
            <Share2 className="w-4 h-4" /> Export
          </button>
        </div>
      </div>

      {/* Score Bar */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 mb-6">
        <ScoreCard label="SEO Score" value={blog.seo_score || 0} color={blog.seo_score >= 70 ? 'green' : 'yellow'} icon={Target} size="sm" />
        <ScoreCard label="Readability" value={blog.readability || 0} color="purple" icon={Eye} size="sm" />
        <ScoreCard label="AI Detection" value={blog.ai_detection || 0} color={blog.ai_detection <= 30 ? 'green' : 'red'} icon={Brain} suffix="%" size="sm" />
        <ScoreCard label="Snippet Score" value={blog.snippet_score || 0} color="cyan" icon={Zap} size="sm" />
        <ScoreCard label="Linking Score" value={blog.internal_linking_score || 0} color="brand" icon={Link2} size="sm" />
        <ScoreCard label="Word Count" value={blog.word_count || 0} max={3000} color="purple" icon={FileText} size="sm" />
      </div>

      {/* Tabs */}
      <div className="flex gap-1 mb-6 bg-white/5 rounded-xl p-1 w-fit">
        {tabs.map(tab => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              activeTab === tab.key
                ? 'bg-brand-500/20 text-brand-400 shadow-lg'
                : 'text-gray-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <tab.icon className="w-4 h-4" />{tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      {activeTab === 'content' && (
        <div className="glass-card p-8">
          <article className="prose prose-invert prose-brand max-w-none 
            [&_h1]:text-2xl [&_h1]:font-display [&_h1]:font-bold [&_h1]:text-white [&_h1]:mb-4 [&_h1]:mt-8
            [&_h2]:text-xl [&_h2]:font-display [&_h2]:font-semibold [&_h2]:text-brand-300 [&_h2]:mb-3 [&_h2]:mt-8 [&_h2]:pb-2 [&_h2]:border-b [&_h2]:border-white/10
            [&_h3]:text-lg [&_h3]:font-semibold [&_h3]:text-gray-200 [&_h3]:mb-2 [&_h3]:mt-6
            [&_p]:text-gray-300 [&_p]:leading-relaxed [&_p]:mb-4
            [&_ul]:space-y-1 [&_li]:text-gray-300
            [&_strong]:text-white
            [&_a]:text-brand-400 [&_a]:hover:text-brand-300
            [&_table]:w-full [&_th]:text-left [&_th]:p-2 [&_th]:bg-white/5 [&_td]:p-2 [&_td]:border-b [&_td]:border-white/5
            [&_hr]:border-white/10 [&_hr]:my-6
            [&_blockquote]:border-l-2 [&_blockquote]:border-brand-500 [&_blockquote]:pl-4 [&_blockquote]:text-gray-400
          ">
            <ReactMarkdown>{blog.content}</ReactMarkdown>
          </article>
        </div>
      )}

      {activeTab === 'seo' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Meta Tags */}
          <div className="glass-card p-6">
            <h3 className="text-sm font-semibold text-white mb-4">Meta Tags</h3>
            <div className="space-y-3">
              <div>
                <label className="text-xs text-gray-500">Meta Title ({blog.meta_title?.length || 0} chars)</label>
                <p className="text-sm text-blue-400 mt-1">{blog.meta_title}</p>
              </div>
              <div>
                <label className="text-xs text-gray-500">Meta Description ({blog.meta_description?.length || 0} chars)</label>
                <p className="text-sm text-gray-300 mt-1">{blog.meta_description}</p>
              </div>
            </div>
          </div>

          {/* SEO Improvements */}
          <div className="glass-card p-6">
            <h3 className="text-sm font-semibold text-white mb-4">Improvement Suggestions</h3>
            <ul className="space-y-2">
              {(seoData.improvements || [
                'Add more internal links between sections',
                'Include statistics for credibility',
                'Add alt text to images',
                'Add table of contents',
                'Include author schema markup'
              ]).map((imp, i) => (
                <li key={i} className="flex items-start gap-2 text-xs text-gray-400">
                  <span className="text-amber-400 mt-0.5">⚠</span>{imp}
                </li>
              ))}
            </ul>
          </div>

          {/* Internal Links */}
          <div className="glass-card p-6 lg:col-span-2">
            <h3 className="text-sm font-semibold text-white mb-4">Internal Linking Suggestions</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              {(seoData.internal_links || seoData.linking?.suggested_links || []).slice(0, 6).map((link, i) => (
                <div key={i} className="flex items-center gap-2 p-2 rounded bg-white/5 text-xs">
                  <Link2 className="w-3 h-3 text-brand-400 flex-shrink-0" />
                  <span className="text-brand-300">{link.anchor_text || link.text}</span>
                  <span className="text-gray-600 ml-auto">{link.suggested_url || link.url}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'keywords' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {[
            { label: 'Primary Keyword', items: [keywords.primary], color: 'brand' },
            { label: 'Secondary Keywords', items: keywords.secondary || [], color: 'purple' },
            { label: 'LSI Keywords', items: keywords.lsi || [], color: 'cyan' },
            { label: 'Long-Tail Keywords', items: keywords.long_tail || [], color: 'green' },
          ].map((group) => (
            <div key={group.label} className="glass-card p-6">
              <h3 className="text-sm font-semibold text-white mb-3">{group.label}</h3>
              <div className="flex flex-wrap gap-2">
                {group.items.filter(Boolean).map((kw, i) => (
                  <span key={i} className={`text-xs px-3 py-1.5 rounded-full bg-${group.color}-500/10 text-${group.color}-400 border border-${group.color}-500/20`}>
                    {kw}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'knowledge' && (
        <div className="space-y-6">
          {/* Entity Cards */}
          <div className="glass-card p-6">
            <h3 className="text-sm font-semibold text-white mb-4">🧬 Extracted Entities ({blog.knowledge_graph?.stats?.totalEntities || 0})</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {(blog.knowledge_graph?.entities || []).slice(0, 15).map((entity, i) => (
                <div key={i} className="p-3 rounded-lg bg-white/5 flex items-center justify-between">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className={`text-[10px] px-1.5 py-0.5 rounded font-bold ${
                      entity.type === 'Organization' ? 'bg-blue-500/20 text-blue-400' :
                      entity.type === 'Technology' ? 'bg-purple-500/20 text-purple-400' :
                      entity.type === 'Concept' ? 'bg-emerald-500/20 text-emerald-400' :
                      entity.type === 'Place' ? 'bg-amber-500/20 text-amber-400' :
                      'bg-pink-500/20 text-pink-400'
                    }`}>{entity.type}</span>
                    <span className="text-xs text-white font-medium truncate">{entity.name}</span>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <span className="text-[10px] text-gray-500">{entity.mentions}x</span>
                    <div className="w-12 bg-white/5 rounded-full h-1.5">
                      <div className="h-full bg-brand-500 rounded-full" style={{ width: `${entity.relevance * 100}%` }} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Stats */}
          {blog.knowledge_graph?.stats && (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              <div className="glass-card p-4 text-center">
                <p className="text-2xl font-display font-bold text-white">{blog.knowledge_graph.stats.totalEntities}</p>
                <p className="text-[10px] text-gray-400">Total Entities</p>
              </div>
              <div className="glass-card p-4 text-center">
                <p className="text-2xl font-display font-bold text-brand-400">{blog.knowledge_graph.stats.entityTypes?.length || 0}</p>
                <p className="text-[10px] text-gray-400">Entity Types</p>
              </div>
              <div className="glass-card p-4 text-center">
                <p className="text-2xl font-display font-bold text-emerald-400">{blog.knowledge_graph.stats.coverage}%</p>
                <p className="text-[10px] text-gray-400">Coverage</p>
              </div>
              <div className="glass-card p-4 text-center">
                <p className="text-2xl font-display font-bold text-purple-400">{blog.knowledge_graph.jsonld?.['@graph']?.length || 0}</p>
                <p className="text-[10px] text-gray-400">Graph Nodes</p>
              </div>
            </div>
          )}

          {/* JSON-LD Output */}
          <div className="glass-card p-6">
            <h3 className="text-sm font-semibold text-white mb-4">📋 JSON-LD Schema (Knowledge Graph)</h3>
            <pre className="p-4 rounded-lg bg-surface-900 text-xs text-emerald-300 overflow-x-auto max-h-96 overflow-y-auto whitespace-pre-wrap">
              {JSON.stringify(blog.knowledge_graph?.jsonld || {}, null, 2)}
            </pre>
          </div>
        </div>
      )}
    </div>
  );
}
