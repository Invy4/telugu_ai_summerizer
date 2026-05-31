import { Settings, History, Sparkles, BookOpen, GitFork } from 'lucide-react';

export const Header = ({ onOpenSettings, onOpenHistory, historyCount }) => {
  return (
    <header className="glass-panel w-full px-8 py-5 flex items-center justify-between mb-8" style={{ borderRadius: '0px 0px 24px 24px', borderTop: 'none' }}>
      <div className="flex items-center gap-4">
        <div className="p-2 bg-amber-500-10 border-white-5 rounded-2xl flex items-center justify-center text-amber-500 shadow-md" style={{ width: '52px', height: '52px' }}>
          <BookOpen size={24} />
        </div>
        <div>
          <h1 className="text-xl font-extrabold flex items-center gap-3 m-0 leading-tight">
            తెలుగు వార్తా సహాయకి
            <span className="text-xs font-bold text-amber-500 px-3 py-1 bg-amber-500-10 border-amber-500-20 rounded-full font-sans tracking-wide uppercase">
              n8n Editor
            </span>
          </h1>
          <p className="text-sm text-gray-400 font-bold m-0 mt-1">Telugu News Summarization & Social Assistant</p>
        </div>
      </div>

      <div className="flex items-center gap-4">
        {/* Status Indicator */}
        <div 
          onClick={onOpenSettings}
          className="cursor-pointer flex items-center gap-2.5 px-4.5 py-2.5 rounded-xl bg-white-5 border border-white-5 hover:bg-white-5 transition-all text-sm font-bold text-gray-200 shadow-sm"
        >
          <GitFork size={16} className="text-indigo-400 animate-pulse" />
          <span>n8n Workflow Active</span>
        </div>

        {/* Saved History Trigger */}
        <button
          onClick={onOpenHistory}
          className="relative p-2.5 rounded-xl bg-white-5 border border-white-5 hover:bg-white-5 text-gray-300 hover:text-white transition-all flex items-center justify-center cursor-pointer shadow-sm"
          title="History Logs"
          style={{ width: '44px', height: '44px' }}
        >
          <History size={20} />
          {historyCount > 0 && (
            <span className="absolute -top-1.5 -right-1.5 h-6 w-6 rounded-full bg-amber-500 text-black text-xs font-extrabold flex items-center justify-center border border-[#05070d]">
              {historyCount}
            </span>
          )}
        </button>

        {/* Settings Toggle */}
        <button
          onClick={onOpenSettings}
          className="p-2.5 rounded-xl bg-white-5 border border-white-5 hover:bg-white-5 text-gray-300 hover:text-white transition-all flex items-center justify-center cursor-pointer shadow-sm"
          title="Settings Configuration"
          style={{ width: '44px', height: '44px' }}
        >
          <Settings size={20} />
        </button>
      </div>
    </header>
  );
};
