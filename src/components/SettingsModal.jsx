import { useState } from 'react';
import { X, Save, Key, ShieldCheck, Palette, GitFork } from 'lucide-react';

export const SettingsModal = ({
  isOpen,
  onClose,
  n8nUrl,
  onSaveN8nUrl,
  accentColor,
  onChangeAccent
}) => {
  const [localN8n, setLocalN8n] = useState(n8nUrl);

  if (!isOpen) return null;

  const handleSave = () => {
    onSaveN8nUrl(localN8n);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black-75 backdrop-blur-sm"
        onClick={onClose}
        style={{ background: 'rgba(0,0,0,0.65)', backdropFilter: 'blur(4px)', position: 'fixed' }}
      />

      {/* Dialog Box */}
      <div 
        className="relative w-full max-w-lg bg-[#05070e] border border-white-10 rounded-2xl shadow-2xl flex flex-col z-10 overflow-hidden animate-slide-in"
      >
        
        {/* Modal Header */}
        <div className="p-6 border-b border-white-5 flex items-center justify-between bg-white-5">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-amber-500-10 border border-amber-500-20 rounded-xl flex items-center justify-center text-amber-500" style={{ width: '44px', height: '44px' }}>
              <Key size={20} />
            </div>
            <div>
              <h2 className="text-base font-bold text-gray-100 m-0 telugu-text">సమీకరణలు (Configuration Panel)</h2>
              <p className="text-xs text-gray-400 mt-1 m-0">Configure your n8n workflow and visual layout theme</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-2 rounded-xl bg-white-5 border border-white-5 text-gray-400 hover:text-white transition-all cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 flex flex-col gap-6">
          
          {/* Section: n8n Webhook Settings */}
          <div className="p-4 bg-white-5 rounded-2xl border border-white-5 flex flex-col gap-3">
            <h3 className="text-xs font-bold text-gray-200 flex items-center gap-2 m-0">
              <GitFork size={14} className="text-indigo-400" />
              n8n Webhook Connection
            </h3>
            <p className="text-[11px] text-gray-500 m-0 leading-relaxed">
              All summaries are routed exclusively through your n8n workflow. Paste your active production or test webhook endpoint below.
            </p>
            <input
              type="text"
              placeholder="https://iify-iignis-0.app.n8n.cloud/webhook/telugu-summarizer"
              value={localN8n}
              onChange={(e) => setLocalN8n(e.target.value)}
              className="w-full bg-white-5 border border-white-10 rounded-xl py-2.5 px-3 text-xs text-gray-200 placeholder-gray-600 focus:outline-none focus:border-amber-500 font-mono mt-1"
            />
            <p className="text-[10px] text-amber-500 leading-normal m-0 mt-1">
              💡 **n8n Workflow File**: Import the pre-made file <span className="font-mono text-gray-300">telugu-news-summarizer-n8n.json</span> from the root folder of this project directly into n8n to connect Webhooks and Gemini AI nodes instantly!
            </p>
          </div>

          {/* Section: Accent Color Customizer */}
          <div className="flex flex-col gap-2">
            <h3 className="text-xs font-semibold text-gray-200 flex items-center gap-2 m-0">
              <Palette size={14} className="text-emerald-400" />
              Accent Theme (వ్యాస వర్ణశైలి)
            </h3>
            <div className="grid grid-cols-4 gap-2.5 mt-1">
              {[
                { color: 'gold', label: 'Gold', hex: '#f59e0b' },
                { color: 'crimson', label: 'Crimson', hex: '#ef4444' },
                { color: 'emerald', label: 'Emerald', hex: '#10b981' },
                { color: 'indigo', label: 'Indigo', hex: '#6366f1' }
              ].map(item => (
                <button
                  key={item.color}
                  onClick={() => onChangeAccent(item.color)}
                  className={`flex flex-col items-center justify-center p-3 rounded-xl border transition-all cursor-pointer ${
                    accentColor === item.color
                      ? 'border-white-10 bg-white-5 font-semibold text-white'
                      : 'border-white-5 bg-white-5 text-gray-400 hover:text-gray-200'
                  }`}
                >
                  <span 
                    className="w-3.5 h-3.5 rounded-full mb-1" 
                    style={{ backgroundColor: item.hex, width: '14px', height: '14px' }}
                  />
                  <span className="text-[10px] font-sans font-medium">{item.label}</span>
                </button>
              ))}
            </div>
          </div>

        </div>

        {/* Modal Footer */}
        <div className="p-6 border-t border-white-5 bg-white-5 flex items-center justify-end gap-3.5">
          <button
            onClick={onClose}
            className="px-5 py-2.5 text-sm font-semibold text-gray-400 hover:text-gray-200 bg-white-5 rounded-xl border border-white-5 hover:bg-white-5 transition-all cursor-pointer"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="flex items-center gap-2 px-6 py-3 text-sm font-bold text-black btn-primary rounded-xl transition-all cursor-pointer shadow-md"
          >
            <Save size={15} />
            సేవ్ చేయి (Save Settings)
          </button>
        </div>
      </div>
    </div>
  );
};
