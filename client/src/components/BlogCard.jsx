import { FileText, TrendingUp, Eye } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function BlogCard({ blog }) {
  const navigate = useNavigate();

  const getScoreColor = (score) => {
    if (score >= 80) return 'text-emerald-400 bg-emerald-400/10';
    if (score >= 60) return 'text-amber-400 bg-amber-400/10';
    return 'text-red-400 bg-red-400/10';
  };

  return (
    <div
      onClick={() => navigate(`/blog/${blog.id}`)}
      className="glass-card p-5 cursor-pointer group animate-fade-in"
    >
      <div className="flex items-start justify-between mb-3">
        <div className="w-10 h-10 rounded-lg bg-brand-500/20 flex items-center justify-center group-hover:bg-brand-500/30 transition-colors">
          <FileText className="w-5 h-5 text-brand-400" />
        </div>
        {blog.seo_score && (
          <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${getScoreColor(blog.seo_score)}`}>
            SEO {blog.seo_score}
          </span>
        )}
      </div>

      <h3 className="text-sm font-semibold text-white mb-2 line-clamp-2 group-hover:text-brand-300 transition-colors">
        {blog.title}
      </h3>

      <p className="text-xs text-gray-500 mb-3 line-clamp-2">
        {blog.meta_description}
      </p>

      <div className="flex items-center gap-3 text-xs text-gray-500">
        <span className="flex items-center gap-1">
          <TrendingUp className="w-3 h-3" />
          {blog.word_count || 0} words
        </span>
        <span className="flex items-center gap-1">
          <Eye className="w-3 h-3" />
          {blog.target_audience}
        </span>
      </div>

      <div className="mt-3 pt-3 border-t border-white/5 flex flex-wrap gap-1.5">
        {blog.keywords_data?.secondary?.slice(0, 3).map((kw, i) => (
          <span key={i} className="text-[10px] px-2 py-0.5 rounded bg-white/5 text-gray-400">
            {kw}
          </span>
        ))}
      </div>
    </div>
  );
}
