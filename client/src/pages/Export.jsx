import { useState, useEffect } from 'react';
import { Share2, Copy, CheckCircle, ExternalLink, Loader2 } from 'lucide-react';
import { getBlogs, exportBlog } from '../services/api';

const platforms = [
  { id: 'medium', name: 'Medium', icon: '📝', color: 'from-emerald-500 to-green-600', desc: 'Long-form articles with tags' },
  { id: 'linkedin', name: 'LinkedIn', icon: '💼', color: 'from-blue-500 to-blue-700', desc: 'Professional article format' },
  { id: 'wordpress', name: 'WordPress', icon: '🌐', color: 'from-blue-400 to-indigo-600', desc: 'HTML with SEO settings' },
  { id: 'devto', name: 'Dev.to', icon: '👩‍💻', color: 'from-gray-600 to-gray-800', desc: 'Markdown with frontmatter' },
  { id: 'hashnode', name: 'Hashnode', icon: '📘', color: 'from-blue-600 to-indigo-700', desc: 'Markdown with ToC support' },
];

export default function Export() {
  const [blogs, setBlogs] = useState([]);
  const [selectedBlog, setSelectedBlog] = useState('');
  const [selectedPlatform, setSelectedPlatform] = useState(null);
  const [exportData, setExportData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [exporting, setExporting] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    async function load() {
      try {
        const res = await getBlogs();
        setBlogs(res.data);
        if (res.data.length > 0) setSelectedBlog(res.data[0].id);
      } catch (err) { console.error(err); }
      finally { setLoading(false); }
    }
    load();
  }, []);

  const handleExport = async (platformId) => {
    if (!selectedBlog) return;
    setSelectedPlatform(platformId);
    setExporting(true);
    setExportData(null);
    try {
      const res = await exportBlog(platformId, selectedBlog);
      setExportData(res.data);
    } catch (err) { console.error(err); }
    finally { setExporting(false); }
  };

  const copyContent = () => {
    if (exportData?.content) {
      navigator.clipboard.writeText(exportData.content);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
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
          <Share2 className="w-8 h-8 inline mr-2 text-brand-400" />
          Multi-Platform <span className="gradient-text">Export</span>
        </h1>
        <p className="text-gray-400">Export your blogs in perfect format for any platform</p>
      </div>

      {/* Blog Selector */}
      <div className="glass-card p-5">
        <label className="text-sm font-medium text-gray-300 mb-2 block">Select Blog to Export</label>
        <select
          value={selectedBlog}
          onChange={(e) => { setSelectedBlog(e.target.value); setExportData(null); }}
          className="glass-input w-full"
        >
          {blogs.map(b => <option key={b.id} value={b.id} className="bg-surface-800">{b.title}</option>)}
        </select>
      </div>

      {/* Platform Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        {platforms.map(p => (
          <button
            key={p.id}
            onClick={() => handleExport(p.id)}
            disabled={exporting}
            className={`glass-card p-5 text-left transition-all duration-300 ${
              selectedPlatform === p.id ? 'ring-2 ring-brand-500 bg-brand-500/10' : ''
            }`}
          >
            <span className="text-3xl mb-3 block">{p.icon}</span>
            <h3 className="text-sm font-semibold text-white mb-1">{p.name}</h3>
            <p className="text-[10px] text-gray-500">{p.desc}</p>
          </button>
        ))}
      </div>

      {/* Export Result */}
      {exporting && (
        <div className="glass-card p-8 text-center">
          <Loader2 className="w-8 h-8 text-brand-400 animate-spin mx-auto mb-3" />
          <p className="text-sm text-gray-400">Converting content for {platforms.find(p => p.id === selectedPlatform)?.name}...</p>
        </div>
      )}

      {exportData && (
        <div className="glass-card p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-white">
              {exportData.platform} Export — <span className="text-gray-400">{exportData.format}</span>
            </h3>
            <button onClick={copyContent} className="btn-secondary flex items-center gap-2 text-xs py-2">
              {copied ? <><CheckCircle className="w-3 h-3 text-emerald-400" /> Copied!</> : <><Copy className="w-3 h-3" /> Copy Content</>}
            </button>
          </div>

          {/* Instructions */}
          {exportData.instructions && (
            <div className="p-4 rounded-lg bg-white/5">
              <h4 className="text-xs font-medium text-gray-300 mb-2">Publishing Steps:</h4>
              <ol className="space-y-1">
                {exportData.instructions.map((inst, i) => (
                  <li key={i} className="text-xs text-gray-400 flex items-start gap-2">
                    <span className="text-brand-400 font-bold">{i + 1}.</span>{inst}
                  </li>
                ))}
              </ol>
            </div>
          )}

          {/* Settings */}
          {exportData.settings && (
            <div className="p-4 rounded-lg bg-white/5">
              <h4 className="text-xs font-medium text-gray-300 mb-2">Platform Settings:</h4>
              <pre className="text-[10px] text-gray-400 overflow-x-auto">{JSON.stringify(exportData.settings, null, 2)}</pre>
            </div>
          )}

          {/* Content Preview */}
          <div>
            <h4 className="text-xs font-medium text-gray-300 mb-2">Content Preview:</h4>
            <pre className="p-4 rounded-lg bg-surface-900 text-xs text-gray-400 overflow-x-auto max-h-96 overflow-y-auto whitespace-pre-wrap">
              {exportData.content?.substring(0, 2000)}{exportData.content?.length > 2000 ? '\n\n... [content truncated]' : ''}
            </pre>
          </div>
        </div>
      )}
    </div>
  );
}
