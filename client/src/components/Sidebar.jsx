import { NavLink, useLocation } from 'react-router-dom';
import { LayoutDashboard, PenTool, BarChart3, Share2, TrendingUp, Lightbulb, Zap, ChevronLeft, ChevronRight } from 'lucide-react';
import { useState } from 'react';

const navItems = [
  { path: '/', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/generate', label: 'Generate Blog', icon: PenTool },
  { path: '/analysis', label: 'SEO Analysis', icon: BarChart3 },
  { path: '/export', label: 'Export', icon: Share2 },
  { path: '/traffic', label: 'Traffic', icon: TrendingUp },
  { path: '/stress-test', label: 'Stress Test', icon: Zap },
  { path: '/features', label: 'Features', icon: Lightbulb },
];

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();

  return (
    <aside className={`${collapsed ? 'w-20' : 'w-64'} h-screen flex flex-col bg-surface-800/80 backdrop-blur-xl border-r border-white/10 transition-all duration-300 relative flex-shrink-0`}>
      {/* Logo */}
      <div className="p-6 flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-500 to-purple-500 flex items-center justify-center shadow-lg shadow-brand-500/30 flex-shrink-0">
          <Zap className="w-5 h-5 text-white" />
        </div>
        {!collapsed && (
          <div className="animate-fade-in">
            <h1 className="text-xl font-display font-bold gradient-text">Blogy</h1>
            <p className="text-[10px] text-gray-500 font-medium tracking-wider uppercase">AI SEO Platform</p>
          </div>
        )}
      </div>

      {/* Collapse toggle */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="absolute -right-3 top-20 w-6 h-6 bg-brand-600 rounded-full flex items-center justify-center text-white hover:bg-brand-500 transition-colors shadow-lg z-10"
      >
        {collapsed ? <ChevronRight className="w-3 h-3" /> : <ChevronLeft className="w-3 h-3" />}
      </button>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-1">
        {navItems.map(({ path, label, icon: Icon }) => {
          const isActive = location.pathname === path;
          return (
            <NavLink
              key={path}
              to={path}
              className={`flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-200 group ${
                isActive
                  ? 'bg-brand-500/20 text-brand-400 shadow-lg shadow-brand-500/10'
                  : 'text-gray-400 hover:bg-white/5 hover:text-white'
              }`}
            >
              <Icon className={`w-5 h-5 flex-shrink-0 transition-transform duration-200 ${isActive ? 'scale-110' : 'group-hover:scale-110'}`} />
              {!collapsed && (
                <span className="text-sm font-medium animate-fade-in">{label}</span>
              )}
              {isActive && !collapsed && (
                <div className="ml-auto w-1.5 h-1.5 rounded-full bg-brand-400 animate-pulse" />
              )}
            </NavLink>
          );
        })}
      </nav>

      {/* Status badge */}
      {!collapsed && (
        <div className="p-4 m-3 rounded-xl bg-gradient-to-br from-brand-600/20 to-purple-600/20 border border-brand-500/20">
          <div className="flex items-center gap-2 mb-1">
            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs font-medium text-gray-300">System Active</span>
          </div>
          <p className="text-[10px] text-gray-500">Gemini AI Engine Ready</p>
        </div>
      )}
    </aside>
  );
}
