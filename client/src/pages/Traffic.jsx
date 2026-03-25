import { useState } from 'react';
import { TrendingUp, Search, Loader2, DollarSign, MousePointer, BarChart3, Target } from 'lucide-react';
import { predictTraffic } from '../services/api';

export default function Traffic() {
  const [form, setForm] = useState({ keywordDifficulty: 50, searchVolume: 5000, seoScore: 75 });
  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(false);

  const handlePredict = async () => {
    setLoading(true);
    try {
      const res = await predictTraffic(form);
      setPrediction(res.data);
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  const getConfidenceColor = (c) => {
    if (c === 'high') return 'text-emerald-400 bg-emerald-500/10';
    if (c === 'medium') return 'text-amber-400 bg-amber-500/10';
    return 'text-red-400 bg-red-500/10';
  };

  return (
    <div className="p-8 max-w-6xl mx-auto animate-fade-in space-y-8">
      <div>
        <h1 className="text-3xl font-display font-bold text-white mb-1">
          <TrendingUp className="w-8 h-8 inline mr-2 text-brand-400" />
          Traffic <span className="gradient-text">Prediction</span>
        </h1>
        <p className="text-gray-400">Estimate monthly organic traffic based on keyword metrics</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Input */}
        <div className="glass-card p-6 space-y-6">
          <h3 className="text-sm font-semibold text-white">Input Parameters</h3>
          
          <div>
            <label className="flex justify-between text-sm text-gray-300 mb-2">
              <span>Keyword Difficulty</span>
              <span className="text-brand-400 font-bold">{form.keywordDifficulty}</span>
            </label>
            <input type="range" min={1} max={100} value={form.keywordDifficulty}
              onChange={(e) => setForm({ ...form, keywordDifficulty: parseInt(e.target.value) })}
              className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-brand-500"
            />
            <div className="flex justify-between text-[10px] text-gray-600 mt-1"><span>Easy</span><span>Medium</span><span>Hard</span></div>
          </div>

          <div>
            <label className="flex justify-between text-sm text-gray-300 mb-2">
              <span>Monthly Search Volume</span>
              <span className="text-brand-400 font-bold">{form.searchVolume.toLocaleString()}</span>
            </label>
            <input type="range" min={100} max={100000} step={100} value={form.searchVolume}
              onChange={(e) => setForm({ ...form, searchVolume: parseInt(e.target.value) })}
              className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-brand-500"
            />
            <div className="flex justify-between text-[10px] text-gray-600 mt-1"><span>100</span><span>50K</span><span>100K</span></div>
          </div>

          <div>
            <label className="flex justify-between text-sm text-gray-300 mb-2">
              <span>Your SEO Score</span>
              <span className="text-brand-400 font-bold">{form.seoScore}</span>
            </label>
            <input type="range" min={0} max={100} value={form.seoScore}
              onChange={(e) => setForm({ ...form, seoScore: parseInt(e.target.value) })}
              className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-brand-500"
            />
            <div className="flex justify-between text-[10px] text-gray-600 mt-1"><span>Poor</span><span>Good</span><span>Excellent</span></div>
          </div>

          <button onClick={handlePredict} disabled={loading} className="btn-primary w-full flex items-center justify-center gap-2">
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <BarChart3 className="w-4 h-4" />}
            Predict Traffic
          </button>
        </div>

        {/* Results */}
        <div className="space-y-4">
          {prediction ? (
            <>
              {/* Key Metrics */}
              <div className="grid grid-cols-2 gap-3">
                <div className="glass-card p-5 text-center">
                  <MousePointer className="w-5 h-5 text-brand-400 mx-auto mb-2" />
                  <p className="text-2xl font-display font-bold text-white">{prediction.estimated_monthly_traffic?.toLocaleString()}</p>
                  <p className="text-xs text-gray-400 mt-1">Est. Monthly Visits</p>
                </div>
                <div className="glass-card p-5 text-center">
                  <DollarSign className="w-5 h-5 text-emerald-400 mx-auto mb-2" />
                  <p className="text-2xl font-display font-bold text-white">${prediction.estimated_monthly_revenue}</p>
                  <p className="text-xs text-gray-400 mt-1">Est. Monthly Revenue</p>
                </div>
                <div className="glass-card p-5 text-center">
                  <Target className="w-5 h-5 text-purple-400 mx-auto mb-2" />
                  <p className="text-2xl font-display font-bold text-white">#{prediction.estimated_position}</p>
                  <p className="text-xs text-gray-400 mt-1">Est. Position</p>
                </div>
                <div className="glass-card p-5 text-center">
                  <Search className="w-5 h-5 text-cyan-400 mx-auto mb-2" />
                  <p className="text-2xl font-display font-bold text-white">{prediction.estimated_ctr}%</p>
                  <p className="text-xs text-gray-400 mt-1">Est. CTR</p>
                </div>
              </div>

              {/* Confidence */}
              <div className="glass-card p-4 flex items-center justify-between">
                <span className="text-xs text-gray-400">Prediction Confidence</span>
                <span className={`text-xs font-bold px-3 py-1 rounded-full ${getConfidenceColor(prediction.confidence)}`}>
                  {prediction.confidence?.toUpperCase()}
                </span>
              </div>

              {/* Growth Projection */}
              <div className="glass-card p-6">
                <h3 className="text-sm font-semibold text-white mb-4">📈 6-Month Growth Projection</h3>
                <div className="space-y-2">
                  {prediction.growth_projection?.map((month) => {
                    const maxTraffic = Math.max(...prediction.growth_projection.map(m => m.traffic));
                    const width = maxTraffic > 0 ? (month.traffic / maxTraffic) * 100 : 0;
                    return (
                      <div key={month.month} className="flex items-center gap-3">
                        <span className="text-xs text-gray-500 w-16">{month.label}</span>
                        <div className="flex-1 bg-white/5 rounded-full h-6 relative overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-brand-600 to-brand-400 rounded-full transition-all duration-1000 flex items-center justify-end pr-2"
                            style={{ width: `${Math.max(width, 8)}%` }}
                          >
                            <span className="text-[10px] font-bold text-white">{month.traffic.toLocaleString()}</span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </>
          ) : (
            <div className="glass-card p-12 text-center">
              <TrendingUp className="w-12 h-12 text-gray-600 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-300 mb-2">Traffic Prediction</h3>
              <p className="text-sm text-gray-500">Adjust the parameters and click predict to estimate your organic traffic potential</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
