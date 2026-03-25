import { useEffect, useRef } from 'react';

export default function ScoreCard({ label, value, max = 100, suffix = '', color = 'brand', size = 'md', icon: Icon }) {
  const circleRef = useRef(null);
  const percentage = Math.min((value / max) * 100, 100);

  const colorMap = {
    brand: { stroke: '#6366f1', bg: 'from-brand-500/20 to-brand-600/20', text: 'text-brand-400' },
    green: { stroke: '#10b981', bg: 'from-emerald-500/20 to-emerald-600/20', text: 'text-emerald-400' },
    yellow: { stroke: '#f59e0b', bg: 'from-amber-500/20 to-amber-600/20', text: 'text-amber-400' },
    red: { stroke: '#ef4444', bg: 'from-red-500/20 to-red-600/20', text: 'text-red-400' },
    purple: { stroke: '#a855f7', bg: 'from-purple-500/20 to-purple-600/20', text: 'text-purple-400' },
    cyan: { stroke: '#06b6d4', bg: 'from-cyan-500/20 to-cyan-600/20', text: 'text-cyan-400' },
  };

  const c = colorMap[color] || colorMap.brand;
  const dims = size === 'lg' ? { w: 120, r: 52, sw: 8 } : size === 'sm' ? { w: 70, r: 28, sw: 5 } : { w: 90, r: 36, sw: 6 };
  const circumference = 2 * Math.PI * dims.r;
  const dashoffset = circumference - (percentage / 100) * circumference;

  useEffect(() => {
    if (circleRef.current) {
      circleRef.current.style.strokeDashoffset = circumference;
      requestAnimationFrame(() => {
        circleRef.current.style.transition = 'stroke-dashoffset 1.5s ease-out';
        circleRef.current.style.strokeDashoffset = dashoffset;
      });
    }
  }, [value, circumference, dashoffset]);

  return (
    <div className={`glass-card p-5 flex flex-col items-center gap-3`}>
      <div className="relative" style={{ width: dims.w, height: dims.w }}>
        <svg width={dims.w} height={dims.w} className="-rotate-90">
          <circle cx={dims.w / 2} cy={dims.w / 2} r={dims.r} fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth={dims.sw} />
          <circle
            ref={circleRef}
            cx={dims.w / 2} cy={dims.w / 2} r={dims.r} fill="none"
            stroke={c.stroke}
            strokeWidth={dims.sw}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={circumference}
            style={{ filter: `drop-shadow(0 0 6px ${c.stroke}50)` }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          {Icon && <Icon className={`w-4 h-4 mb-0.5 ${c.text}`} />}
          <span className={`font-display font-bold ${c.text} ${size === 'lg' ? 'text-2xl' : size === 'sm' ? 'text-sm' : 'text-lg'}`}>
            {value}{suffix}
          </span>
        </div>
      </div>
      <span className="text-xs font-medium text-gray-400 text-center">{label}</span>
    </div>
  );
}
