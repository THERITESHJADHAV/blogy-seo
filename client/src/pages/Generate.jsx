import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles, Send, Loader2, Users, Globe, FileText, Mic } from 'lucide-react';
import { generateBlog } from '../services/api';
import ProgressSteps from '../components/ProgressSteps';

const audiences = ['startup', 'SaaS', 'enterprise', 'agency', 'freelancer'];
const intents = ['informational', 'transactional', 'navigational', 'commercial'];
const tones = ['professional', 'casual', 'persuasive', 'educational', 'conversational'];

export default function Generate() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    primaryKeyword: '',
    targetAudience: 'startup',
    blogIntent: 'informational',
    tone: 'professional',
    targetCountry: 'India',
    wordCount: 1500
  });
  const [generating, setGenerating] = useState(false);
  const [stage, setStage] = useState(-1);
  const [error, setError] = useState('');

  const handleGenerate = async () => {
    if (!form.primaryKeyword.trim()) {
      setError('Please enter a primary keyword');
      return;
    }
    setError('');
    setGenerating(true);
    setStage(0);

    // Simulate pipeline stages
    const stageTimer = setInterval(() => {
      setStage(prev => {
        if (prev >= 3) { clearInterval(stageTimer); return prev; }
        return prev + 1;
      });
    }, 2000);

    try {
      const res = await generateBlog(form);
      clearInterval(stageTimer);
      setStage(4);
      setTimeout(() => navigate(`/blog/${res.data.id}`), 1000);
    } catch (err) {
      clearInterval(stageTimer);
      setError(err.response?.data?.error || 'Generation failed. Please try again.');
      setGenerating(false);
      setStage(-1);
    }
  };

  return (
    <div className="p-8 max-w-6xl mx-auto animate-fade-in">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-display font-bold text-white mb-1">
          <Sparkles className="w-8 h-8 inline mr-2 text-brand-400" />
          Generate <span className="gradient-text">AI Blog</span>
        </h1>
        <p className="text-gray-400">Enter a keyword and let AI create a full SEO-optimized blog</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Input Form */}
        <div className="lg:col-span-2 space-y-6">
          <div className="glass-card p-6 space-y-5">
            {/* Primary Keyword */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Primary Keyword *
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={form.primaryKeyword}
                  onChange={(e) => setForm({ ...form, primaryKeyword: e.target.value })}
                  placeholder="e.g., AI blog automation tool India"
                  className="glass-input w-full pl-10"
                  disabled={generating}
                />
                <FileText className="w-4 h-4 text-gray-500 absolute left-3 top-1/2 -translate-y-1/2" />
              </div>
            </div>

            {/* Audience & Intent */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  <Users className="w-3 h-3 inline mr-1" /> Target Audience
                </label>
                <select
                  value={form.targetAudience}
                  onChange={(e) => setForm({ ...form, targetAudience: e.target.value })}
                  className="glass-input w-full"
                  disabled={generating}
                >
                  {audiences.map(a => <option key={a} value={a} className="bg-surface-800">{a.charAt(0).toUpperCase() + a.slice(1)}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  <Globe className="w-3 h-3 inline mr-1" /> Blog Intent
                </label>
                <select
                  value={form.blogIntent}
                  onChange={(e) => setForm({ ...form, blogIntent: e.target.value })}
                  className="glass-input w-full"
                  disabled={generating}
                >
                  {intents.map(i => <option key={i} value={i} className="bg-surface-800">{i.charAt(0).toUpperCase() + i.slice(1)}</option>)}
                </select>
              </div>
            </div>

            {/* Tone & Country */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  <Mic className="w-3 h-3 inline mr-1" /> Tone
                </label>
                <select
                  value={form.tone}
                  onChange={(e) => setForm({ ...form, tone: e.target.value })}
                  className="glass-input w-full"
                  disabled={generating}
                >
                  {tones.map(t => <option key={t} value={t} className="bg-surface-800">{t.charAt(0).toUpperCase() + t.slice(1)}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  <Globe className="w-3 h-3 inline mr-1" /> Target Country
                </label>
                <input
                  type="text"
                  value={form.targetCountry}
                  onChange={(e) => setForm({ ...form, targetCountry: e.target.value })}
                  className="glass-input w-full"
                  disabled={generating}
                />
              </div>
            </div>

            {/* Word Count Slider */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Blog Length: <span className="text-brand-400 font-bold">{form.wordCount}</span> words
              </label>
              <input
                type="range"
                min={500}
                max={3000}
                step={100}
                value={form.wordCount}
                onChange={(e) => setForm({ ...form, wordCount: parseInt(e.target.value) })}
                className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-brand-500"
                disabled={generating}
              />
              <div className="flex justify-between text-xs text-gray-600 mt-1">
                <span>500</span>
                <span>1500</span>
                <span>3000</span>
              </div>
            </div>

            {/* Error */}
            {error && (
              <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
                {error}
              </div>
            )}

            {/* Generate Button */}
            <button
              onClick={handleGenerate}
              disabled={generating}
              className="btn-primary w-full flex items-center justify-center gap-2 py-4 text-lg"
            >
              {generating ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Generating Blog...
                </>
              ) : (
                <>
                  <Send className="w-5 h-5" />
                  Generate SEO Blog
                </>
              )}
            </button>
          </div>
        </div>

        {/* Right Panel - Progress / Tips */}
        <div className="space-y-4">
          {generating ? (
            <ProgressSteps currentStage={stage} isComplete={stage >= 4} />
          ) : (
            <>
              <div className="glass-card p-5">
                <h3 className="text-sm font-semibold text-white mb-3">💡 Tips for Best Results</h3>
                <ul className="space-y-2 text-xs text-gray-400">
                  <li className="flex items-start gap-2">
                    <span className="text-brand-400 mt-0.5">•</span>
                    Use specific, long-tail keywords for better ranking
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-brand-400 mt-0.5">•</span>
                    Match intent (informational for guides, transactional for products)
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-brand-400 mt-0.5">•</span>
                    1500+ words perform best for SEO
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-brand-400 mt-0.5">•</span>
                    Professional tone works for B2B, casual for B2C
                  </li>
                </ul>
              </div>

              <div className="glass-card p-5">
                <h3 className="text-sm font-semibold text-white mb-3">⚡ Pipeline Stages</h3>
                <div className="space-y-2 text-xs text-gray-400">
                  <p>1. <span className="text-brand-300">Keyword Clustering</span> — NLP groups related keywords</p>
                  <p>2. <span className="text-purple-300">Blog Outline</span> — SEO-structured H1-H4 headings</p>
                  <p>3. <span className="text-emerald-300">Content Writing</span> — Human-like engaging content</p>
                  <p>4. <span className="text-amber-300">SEO + GEO</span> — Meta tags, schema, AI search optimization</p>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
