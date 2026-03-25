import { CheckCircle2, Circle, Loader2 } from 'lucide-react';

const stages = [
  { key: 'keywords', label: 'Keyword Clustering', desc: 'Generating keyword groups...' },
  { key: 'outline', label: 'Blog Outline', desc: 'Creating SEO structure...' },
  { key: 'content', label: 'Content Writing', desc: 'Generating blog content...' },
  { key: 'seo', label: 'SEO & GEO Optimization', desc: 'Optimizing for search engines...' },
];

export default function ProgressSteps({ currentStage = 0, isComplete = false }) {
  return (
    <div className="glass-card p-6 space-y-1">
      <h3 className="text-sm font-semibold text-white mb-4">AI Pipeline Progress</h3>
      {stages.map((stage, index) => {
        const isActive = index === currentStage && !isComplete;
        const isDone = index < currentStage || isComplete;

        return (
          <div key={stage.key} className={`flex items-center gap-3 p-3 rounded-lg transition-all duration-300 ${isActive ? 'bg-brand-500/10' : ''}`}>
            {isDone ? (
              <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0" />
            ) : isActive ? (
              <Loader2 className="w-5 h-5 text-brand-400 animate-spin flex-shrink-0" />
            ) : (
              <Circle className="w-5 h-5 text-gray-600 flex-shrink-0" />
            )}
            <div>
              <p className={`text-sm font-medium ${isDone ? 'text-emerald-400' : isActive ? 'text-brand-400' : 'text-gray-500'}`}>
                {stage.label}
              </p>
              {isActive && <p className="text-xs text-gray-500 mt-0.5">{stage.desc}</p>}
            </div>
          </div>
        );
      })}
    </div>
  );
}
