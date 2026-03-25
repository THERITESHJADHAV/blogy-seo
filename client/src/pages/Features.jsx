import { Lightbulb, Zap, Shield, TrendingUp, Globe, Calendar, Link2, Bot, DollarSign, Star, Check, ArrowRight } from 'lucide-react';

const features = [
  { icon: Bot, title: 'AI Auto-Publishing', desc: 'Schedule and automatically publish blogs across all platforms with one click. Set it and forget it.', status: 'coming', color: 'brand' },
  { icon: TrendingUp, title: 'Competitor Tracking', desc: 'Monitor competitor blog performance, keyword rankings, and content gaps in real-time.', status: 'coming', color: 'purple' },
  { icon: Calendar, title: 'Content Calendar', desc: 'AI-generated content calendar based on keyword opportunities and seasonal trends.', status: 'coming', color: 'cyan' },
  { icon: Link2, title: 'Backlink Suggestions', desc: 'Find backlink opportunities and outreach targets to boost your domain authority.', status: 'coming', color: 'green' },
  { icon: Globe, title: 'GEO Optimization', desc: 'Optimize content for AI search engines like ChatGPT, Gemini, and Perplexity.', status: 'active', color: 'brand' },
  { icon: Shield, title: 'AI Detection Bypass', desc: 'Advanced humanization engine that makes AI content undetectable while maintaining quality.', status: 'coming', color: 'red' },
];

const competitors = [
  { name: 'SEO Agency', price: '₹1-3 Lakhs/mo', blogs: '20', automation: false, geo: false, export: false },
  { name: 'Jasper + Surfer', price: '₹8,000/mo', blogs: '20', automation: false, geo: false, export: false },
  { name: 'Writesonic', price: '₹1,300/mo', blogs: '50', automation: false, geo: false, export: false },
  { name: 'Blogy', price: '₹999/mo', blogs: 'Unlimited', automation: true, geo: true, export: true, highlight: true },
];

const usps = [
  { icon: DollarSign, title: 'Cheapest in Market', desc: '93% cheaper than the next best alternative. Unlimited blogs for just ₹999/month.' },
  { icon: Zap, title: 'Fully Automated SEO', desc: 'End-to-end pipeline from keyword to published blog. No manual SEO needed.' },
  { icon: Globe, title: 'AI + GEO Optimized', desc: 'First platform to optimize for both Google and AI search engines simultaneously.' },
  { icon: Star, title: 'Made for India', desc: 'Built specifically for Indian businesses with local keyword intelligence and pricing.' },
];

export default function Features() {
  return (
    <div className="p-8 max-w-7xl mx-auto animate-fade-in space-y-10">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-display font-bold text-white mb-1">
          <Lightbulb className="w-8 h-8 inline mr-2 text-brand-400" />
          Feature <span className="gradient-text">Ideation & Differentiation</span>
        </h1>
        <p className="text-gray-400">Upcoming features, competitive analysis, and product positioning</p>
      </div>

      {/* USP Section */}
      <div>
        <h2 className="text-lg font-display font-semibold text-white mb-4">⚔️ Why Blogy Wins</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {usps.map((usp, i) => (
            <div key={i} className="glass-card p-6 group">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-brand-500/20 to-purple-500/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <usp.icon className="w-6 h-6 text-brand-400" />
              </div>
              <h3 className="text-sm font-semibold text-white mb-2">{usp.title}</h3>
              <p className="text-xs text-gray-400 leading-relaxed">{usp.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Competitor Comparison */}
      <div>
        <h2 className="text-lg font-display font-semibold text-white mb-4">📊 Competitive Analysis</h2>
        <div className="glass-card overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/10">
                <th className="text-left p-4 text-xs font-medium text-gray-400">Solution</th>
                <th className="text-left p-4 text-xs font-medium text-gray-400">Price</th>
                <th className="text-left p-4 text-xs font-medium text-gray-400">Blogs/Mo</th>
                <th className="text-center p-4 text-xs font-medium text-gray-400">Full Automation</th>
                <th className="text-center p-4 text-xs font-medium text-gray-400">GEO</th>
                <th className="text-center p-4 text-xs font-medium text-gray-400">Multi-Export</th>
              </tr>
            </thead>
            <tbody>
              {competitors.map((c, i) => (
                <tr key={i} className={`border-b border-white/5 ${c.highlight ? 'bg-brand-500/10' : ''}`}>
                  <td className="p-4">
                    <span className={`text-sm font-medium ${c.highlight ? 'text-brand-400' : 'text-gray-300'}`}>
                      {c.highlight && '🏆 '}{c.name}
                    </span>
                  </td>
                  <td className="p-4">
                    <span className={`text-sm ${c.highlight ? 'text-brand-400 font-bold' : 'text-gray-400'}`}>{c.price}</span>
                  </td>
                  <td className="p-4">
                    <span className={`text-sm ${c.highlight ? 'text-brand-400 font-bold' : 'text-gray-400'}`}>{c.blogs}</span>
                  </td>
                  <td className="p-4 text-center">
                    {c.automation ? <Check className="w-4 h-4 text-emerald-400 mx-auto" /> : <span className="text-gray-600">✕</span>}
                  </td>
                  <td className="p-4 text-center">
                    {c.geo ? <Check className="w-4 h-4 text-emerald-400 mx-auto" /> : <span className="text-gray-600">✕</span>}
                  </td>
                  <td className="p-4 text-center">
                    {c.export ? <Check className="w-4 h-4 text-emerald-400 mx-auto" /> : <span className="text-gray-600">✕</span>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Feature Roadmap */}
      <div>
        <h2 className="text-lg font-display font-semibold text-white mb-4">💡 Feature Roadmap</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {features.map((f, i) => (
            <div key={i} className="glass-card p-5 group">
              <div className="flex items-center justify-between mb-3">
                <div className={`w-10 h-10 rounded-lg bg-${f.color}-500/20 flex items-center justify-center group-hover:scale-110 transition-transform`}>
                  <f.icon className={`w-5 h-5 text-${f.color}-400`} />
                </div>
                <span className={`text-[10px] font-bold px-2 py-1 rounded-full ${
                  f.status === 'active' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-amber-500/10 text-amber-400'
                }`}>
                  {f.status === 'active' ? '✅ LIVE' : '🔜 COMING'}
                </span>
              </div>
              <h3 className="text-sm font-semibold text-white mb-1">{f.title}</h3>
              <p className="text-xs text-gray-400 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* User Flow */}
      <div>
        <h2 className="text-lg font-display font-semibold text-white mb-4">🧭 User Flow</h2>
        <div className="glass-card p-6">
          <div className="flex flex-wrap items-center justify-center gap-3">
            {['Landing Page', 'Keyword Input', 'AI Generation', 'SEO Report', 'Publish Everywhere'].map((step, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-brand-600/20 to-purple-600/20 border border-brand-500/20">
                  <span className="w-6 h-6 rounded-full bg-brand-500 text-white flex items-center justify-center text-xs font-bold">{i + 1}</span>
                  <span className="text-xs font-medium text-white">{step}</span>
                </div>
                {i < 4 && <ArrowRight className="w-4 h-4 text-gray-600" />}
              </div>
            ))}
          </div>
          <div className="flex justify-center gap-6 mt-6">
            {['Startups', 'Agencies', 'SaaS Companies'].map((audience, i) => (
              <span key={i} className="text-xs px-3 py-1.5 rounded-full bg-white/5 text-gray-400 border border-white/10">
                👤 {audience}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
