import { useState } from 'react';
import { X, Trash2, Search, FileText, Calendar, ChevronRight } from 'lucide-react';

export const HistorySidebar = ({
  isOpen,
  onClose,
  items,
  onSelectItem,
  onDeleteItem,
  onClearAll
}) => {
  const [searchQuery, setSearchQuery] = useState('');

  if (!isOpen) return null;

  const filteredItems = items.filter(
    item =>
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.content.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black-60 backdrop-blur-sm"
        onClick={onClose}
        style={{ background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)', position: 'fixed' }}
      />

      {/* Drawer */}
      <div 
        className="relative w-full h-full bg-[#090d16] border-l border-white-5 shadow-2xl flex flex-col z-10 animate-slide-in"
        style={{ maxWidth: '400px', borderLeft: '1px solid rgba(255,255,255,0.05)' }}
      >
        
        {/* Drawer Header */}
        <div className="p-5 border-b border-white-5 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-gray-100 flex items-center gap-2 m-0 leading-tight">
              <Calendar size={16} className="text-amber-500" />
              సారాంశాల చరిత్ర (History)
            </h2>
            <p className="text-xs text-gray-400 mt-1 m-0">Browse past articles processed locally</p>
          </div>
          <button 
            onClick={onClose}
            className="p-2 rounded-lg bg-white-5 text-gray-400 hover:text-white transition-all cursor-pointer border-none"
          >
            <X size={16} />
          </button>
        </div>

        {/* Search Bar */}
        <div className="p-4 border-b border-white-5 bg-white-5">
          <div className="relative flex items-center">
            <Search className="absolute text-gray-500" size={14} style={{ left: '12px', position: 'absolute' }} />
            <input
              type="text"
              placeholder="Search history..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full bg-white-5 border border-white-10 rounded-xl py-2 text-xs text-gray-200 placeholder-gray-500 focus:outline-none focus:border-amber-500 transition-all"
              style={{ paddingLeft: '34px', paddingRight: '12px' }}
            />
          </div>
        </div>

        {/* History List */}
        <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3">
          {filteredItems.length === 0 ? (
            <div className="py-12 flex flex-col items-center justify-center text-center p-6 border border-white-5 rounded-2xl" style={{ borderStyle: 'dashed' }}>
              <FileText size={28} className="text-gray-600 mb-2" />
              <p className="text-xs text-gray-400 m-0">చరిత్ర ఖాళీగా ఉంది</p>
              <p className="text-[10px] text-gray-500 mt-1 m-0">Paste an article and analyze to save logs.</p>
            </div>
          ) : (
            filteredItems.map(item => (
              <div 
                key={item.id}
                className="group relative glass-panel p-4 hover:bg-white-5 border border-white-5 rounded-2xl cursor-pointer transition-all flex items-start justify-between gap-3"
                onClick={() => onSelectItem(item)}
              >
                <div className="flex-1 min-w-0">
                  <div className="flex items-center mb-1">
                    <span className="text-[9px] text-amber-500 font-mono font-medium px-2 py-0.5 bg-amber-500-10 rounded-full border border-amber-500-20">
                      {item.timestamp}
                    </span>
                  </div>
                  <h3 className="text-sm font-semibold text-gray-200 line-clamp-2 telugu-text leading-snug m-0 hover:text-amber-500 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-gray-500 line-clamp-1 mt-1 m-0 font-sans">
                    {item.content}
                  </p>
                </div>
                <div className="flex flex-col items-center justify-between" style={{ alignSelf: 'stretch' }}>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onDeleteItem(item.id);
                    }}
                    className="p-1 rounded-lg bg-red-500-10 border border-red-500-20 text-red-400 hover:text-red-300 transition-all cursor-pointer"
                    title="Delete log"
                  >
                    <Trash2 size={12} />
                  </button>
                  <ChevronRight size={14} className="text-gray-600 group-hover:text-amber-500 transition-colors" style={{ marginTop: 'auto' }} />
                </div>
              </div>
            ))
          )}
        </div>

        {/* Clear All Footer */}
        {items.length > 0 && (
          <div className="p-4 border-t border-white-5 bg-white-5">
            <button
              onClick={onClearAll}
              className="w-full flex items-center justify-center gap-2 py-2 rounded-xl border border-red-500-20 text-xs text-red-400 hover:text-red-300 bg-red-500-10 font-bold transition-all cursor-pointer"
            >
              <Trash2 size={12} />
              Clear Complete History
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
