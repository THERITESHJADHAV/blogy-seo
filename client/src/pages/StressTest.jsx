import { useState, useEffect, useRef } from 'react';
import { Zap, Play, RotateCcw, CheckCircle, XCircle, Loader2, Clock, Activity, BarChart3 } from 'lucide-react';
import { startStressTest, getStressStatus, resetStressTest } from '../services/api';

export default function StressTest() {
  const [status, setStatus] = useState(null);
  const [starting, setStarting] = useState(false);
  const [count, setCount] = useState(10);
  const pollRef = useRef(null);

  const handleStart = async () => {
    setStarting(true);
    try {
      await startStressTest({ count });
      pollRef.current = setInterval(pollStatus, 1000);
    } catch (err) { console.error(err); }
    finally { setStarting(false); }
  };

  const pollStatus = async () => {
    try {
      const res = await getStressStatus();
      setStatus(res.data);
      if (res.data.status === 'completed' || res.data.status === 'idle') {
        clearInterval(pollRef.current);
      }
    } catch (err) { console.error(err); }
  };

  const handleReset = async () => {
    clearInterval(pollRef.current);
    await resetStressTest();
    setStatus(null);
  };

  useEffect(() => {
    return () => clearInterval(pollRef.current);
  }, []);

  const getStatusIcon = (s) => {
    if (s === 'completed') return <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />;
    if (s === 'failed') return <XCircle className="w-3.5 h-3.5 text-red-400" />;
    if (s === 'processing') return <Loader2 className="w-3.5 h-3.5 text-brand-400 animate-spin" />;
    return <Clock className="w-3.5 h-3.5 text-gray-500" />;
  };

  return (
    <div className="p-8 max-w-7xl mx-auto animate-fade-in space-y-8">
      <div>
        <h1 className="text-3xl font-display font-bold text-white mb-1">
          <Zap className="w-8 h-8 inline mr-2 text-amber-400" />
          Stress <span className="gradient-text">Test Mode</span>
        </h1>
        <p className="text-gray-400">Simulate high-frequency keyword processing to demonstrate scalability and queue management</p>
      </div>

      {/* Controls */}
      <div className="glass-card p-6">
        <div className="flex items-center gap-6 flex-wrap">
          <div className="flex-1 min-w-[200px]">
            <label className="flex justify-between text-sm text-gray-300 mb-2">
              <span>Number of Keywords</span>
              <span className="text-brand-400 font-bold">{count}</span>
            </label>
            <input type="range" min={5} max={50} value={count} onChange={(e) => setCount(parseInt(e.target.value))}
              className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-amber-500"
              disabled={status?.status === 'running'}
            />
            <div className="flex justify-between text-[10px] text-gray-600 mt-1"><span>5</span><span>25</span><span>50</span></div>
          </div>
          <div className="flex gap-3">
            <button onClick={handleStart} disabled={starting || status?.status === 'running'}
              className="btn-primary bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 flex items-center gap-2">
              {starting || status?.status === 'running' ? <Loader2 className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4" />}
              {status?.status === 'running' ? 'Running...' : 'Start Stress Test'}
            </button>
            <button onClick={handleReset} className="btn-secondary flex items-center gap-2">
              <RotateCcw className="w-4 h-4" /> Reset
            </button>
          </div>
        </div>
        <div className="mt-4 p-3 rounded-lg bg-white/5 text-xs text-gray-400">
          <Activity className="w-3.5 h-3.5 inline mr-1 text-amber-400" />
          Concurrency: <span className="text-white font-bold">3 parallel</span> • Queue: <span className="text-white font-bold">Array-based FIFO</span> • Word count: <span className="text-white font-bold">800/blog</span>
        </div>
      </div>

      {/* Progress */}
      {status && (
        <>
          {/* Summary Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
            <div className="glass-card p-4 text-center">
              <p className="text-2xl font-display font-bold text-white">{status.progress}%</p>
              <p className="text-[10px] text-gray-400">Progress</p>
            </div>
            <div className="glass-card p-4 text-center">
              <p className="text-2xl font-display font-bold text-emerald-400">{status.completed}</p>
              <p className="text-[10px] text-gray-400">Completed</p>
            </div>
            <div className="glass-card p-4 text-center">
              <p className="text-2xl font-display font-bold text-red-400">{status.failed}</p>
              <p className="text-[10px] text-gray-400">Failed</p>
            </div>
            <div className="glass-card p-4 text-center">
              <p className="text-2xl font-display font-bold text-brand-400">{status.processing}</p>
              <p className="text-[10px] text-gray-400">Processing</p>
            </div>
            <div className="glass-card p-4 text-center">
              <p className="text-2xl font-display font-bold text-gray-300">{status.queued}</p>
              <p className="text-[10px] text-gray-400">Queued</p>
            </div>
            <div className="glass-card p-4 text-center">
              <p className="text-2xl font-display font-bold text-amber-400">{(status.elapsed / 1000).toFixed(1)}s</p>
              <p className="text-[10px] text-gray-400">Elapsed</p>
            </div>
          </div>

          {/* Overall Progress Bar */}
          <div className="glass-card p-5">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-medium text-gray-300">Overall Progress</span>
              <span className="text-xs text-brand-400 font-bold">{status.completed + status.failed} / {status.total}</span>
            </div>
            <div className="w-full bg-white/5 rounded-full h-4 overflow-hidden">
              <div className="h-full bg-gradient-to-r from-amber-500 to-orange-500 rounded-full transition-all duration-500 flex items-center justify-end pr-2"
                style={{ width: `${Math.max(status.progress, 2)}%` }}>
                {status.progress > 10 && <span className="text-[10px] font-bold text-white">{status.progress}%</span>}
              </div>
            </div>
          </div>

          {/* Performance Metrics */}
          {status.performance && (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              <div className="glass-card p-4">
                <BarChart3 className="w-4 h-4 text-brand-400 mb-2" />
                <p className="text-lg font-display font-bold text-white">{status.performance.avgDurationMs}ms</p>
                <p className="text-[10px] text-gray-400">Avg Duration / Blog</p>
              </div>
              <div className="glass-card p-4">
                <Activity className="w-4 h-4 text-emerald-400 mb-2" />
                <p className="text-lg font-display font-bold text-white">{status.performance.throughput}/s</p>
                <p className="text-[10px] text-gray-400">Throughput</p>
              </div>
              <div className="glass-card p-4">
                <Zap className="w-4 h-4 text-purple-400 mb-2" />
                <p className="text-lg font-display font-bold text-white">{status.performance.avgSeoScore}</p>
                <p className="text-[10px] text-gray-400">Avg SEO Score</p>
              </div>
              <div className="glass-card p-4">
                <CheckCircle className="w-4 h-4 text-cyan-400 mb-2" />
                <p className="text-lg font-display font-bold text-white">{status.performance.avgWordCount}</p>
                <p className="text-[10px] text-gray-400">Avg Word Count</p>
              </div>
            </div>
          )}

          {/* Item List */}
          <div className="glass-card p-5">
            <h3 className="text-sm font-semibold text-white mb-4">Queue Items</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 max-h-96 overflow-y-auto">
              {status.items?.map((item) => (
                <div key={item.id} className={`flex items-center gap-3 p-3 rounded-lg ${
                  item.status === 'completed' ? 'bg-emerald-500/5' :
                  item.status === 'failed' ? 'bg-red-500/5' :
                  item.status === 'processing' ? 'bg-brand-500/5' : 'bg-white/[0.02]'
                }`}>
                  {getStatusIcon(item.status)}
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium text-white truncate">#{item.id} {item.keyword}</p>
                    <p className="text-[10px] text-gray-500">
                      {item.status === 'completed' && `${item.duration}ms • ${item.wordCount} words • SEO: ${item.seoScore}`}
                      {item.status === 'processing' && 'Processing...'}
                      {item.status === 'queued' && 'Waiting in queue'}
                      {item.status === 'failed' && (item.error || 'Error')}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
