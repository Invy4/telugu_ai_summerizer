import { useState } from 'react';
import { TemplateCard } from './TemplateCard.jsx';
import { Grid, Layers, Globe, Smartphone, MessageSquare, Image, Sparkles } from 'lucide-react';

export const ResultDashboard = ({ data, isLoading }) => {
  const [activeTab, setActiveTab] = useState('all');

  const X_Logo = (
    <svg className="w-3 h-3 fill-current mr-1" viewBox="0 0 24 24" style={{ width: '12px', height: '12px' }}><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
  );

  if (isLoading) {
    return (
      <div className="glass-panel p-10 flex flex-col items-center justify-center text-center h-full w-full" style={{ minHeight: '520px' }}>
        {/* Advanced Simulated Processing Screen */}
        <div className="relative w-28 h-28 mb-8 flex items-center justify-center" style={{ width: '112px', height: '112px' }}>
          {/* Inner loading ring */}
          <div className="absolute inset-0 border-4 border-amber-500 rounded-full animate-spin" style={{ border: '4px solid rgba(245,158,11,0.1)', borderTopColor: '#f59e0b', position: 'absolute' }} />
          
          {/* Glowing central icon */}
          <div className="w-14 h-14 bg-amber-500-10 border border-amber-500-20 rounded-2xl flex items-center justify-center text-amber-500 pulse-glow-border" style={{ width: '56px', height: '56px' }}>
            <Sparkles size={22} className="animate-pulse" />
          </div>
        </div>

        <h3 className="text-xl font-bold text-gray-200 animate-pulse m-0 telugu-text">వ్యాసాన్ని విశ్లేషిస్తోంది...</h3>
        <p className="text-sm text-amber-500 mt-2 font-bold tracking-wider uppercase m-0">AI Synthesizing Engine Active</p>
        
        {/* Visual pipeline steps */}
        <div className="mt-10 space-y-3.5 w-full max-w-sm text-left px-4 flex flex-col gap-3">
          {[
            { step: '1', label: 'తెలుగు వాక్యాల విభజన (Tokenizing Telugu Script)' },
            { step: '2', label: 'ముఖ్య పదాల వెలికితీత (Extracting Semantic Seeds)' },
            { step: '3', label: 'భావోద్వేగ స్వభావ విశ్లేషణ (Evaluating Sentimental Seeds)' },
            { step: '4', label: 'ఛానెల్ టెంప్లేట్ల రూపకల్పన (Structuring Layout Streams)' }
          ].map((item, idx) => (
            <div key={idx} className="flex items-center gap-3.5 text-sm text-gray-400">
              <span className="h-6 w-6 bg-amber-500-10 border border-amber-500-20 text-amber-500 text-xs font-bold rounded-full flex items-center justify-center" style={{ width: '24px', height: '24px', flexShrink: 0 }}>
                ✓
              </span>
              <span className="text-gray-300 font-semibold leading-none telugu-text" style={{ fontSize: '14px', lineHeight: '1.4' }}>{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="glass-panel p-10 flex flex-col items-center justify-center text-center h-full border-white-5 bg-white-5 w-full" style={{ minHeight: '520px', borderStyle: 'dashed' }}>
        <div className="w-20 h-20 bg-white-5 border border-white-5 rounded-2xl flex items-center justify-center text-gray-400 mb-5 shadow" style={{ width: '80px', height: '80px' }}>
          <Layers size={32} />
        </div>
        <h3 className="text-lg font-bold text-gray-200 m-0 telugu-text">ఛానెల్ సారాంశాలు సిద్ధంగా లేవు</h3>
        <p className="text-sm text-gray-400 mt-2 max-w-md leading-relaxed m-0">
          ఎడమవైపు ఎడిటర్‌లో వ్యాసాన్ని పేస్ట్ చేసి, "సారాంశం చేయి" క్లిక్ చేయడం ద్వారా ఐదు ప్రత్యేక ఛానెల్ రూపాల్లో సారాంశాలను పొందవచ్చు.
        </p>

        {/* Preview List */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mt-10 w-full" style={{ maxWidth: '100%' }}>
          {[
            { label: 'Website Column', icon: <Globe size={18} />, desc: '150 word summary' },
            { label: 'Push Alert', icon: <Smartphone size={18} />, desc: 'Simulated iOS Alert' },
            { label: 'X Thread', icon: X_Logo, desc: 'Micro posts with tags' },
            { label: 'WhatsApp', icon: <MessageSquare size={18} />, desc: 'Formatted bold digest' },
            { label: 'Social Quote', icon: <Image size={18} />, desc: 'Graphic background' }
          ].map((item, idx) => (
            <div key={idx} className="p-4 bg-white-5 border border-white-5 rounded-2xl flex flex-col items-center justify-center text-center gap-2 hover:bg-white-5 transition-all">
              <span className="text-amber-500 flex items-center justify-center">{item.icon}</span>
              <span className="text-xs font-bold text-gray-300 font-sans block m-0">{item.label}</span>
              <span className="text-[11px] text-gray-500 font-medium block m-0">{item.desc}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  const tabClass = (tab) => `
    flex items-center gap-2 px-5 py-2.5 text-sm font-bold rounded-xl border transition-all cursor-pointer select-none
    ${activeTab === tab 
      ? 'bg-amber-500-10 border-amber-500-20 text-amber-500 shadow-sm' 
      : 'bg-white-5 border-white-5 text-gray-400 hover:text-gray-200 hover:bg-white-5'
    }
  `;

  return (
    <div className="flex flex-col h-full gap-6 animate-slide-in w-full">
      
      {/* Tab Switcher Headers */}
      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-5 pb-2 border-b border-white-5">
        <div>
          <h2 className="text-lg font-bold text-gray-200 flex items-center gap-2.5 m-0 leading-tight">
            ✨ ఛానెల్ సారాంశాలు (Channel Outlets Summaries)
          </h2>
          <p className="text-sm text-gray-400 mt-1 m-0">Read-to-use layouts matching editor formats</p>
        </div>

        {/* Tabs Control */}
        <div className="flex flex-wrap gap-2">
          <button onClick={() => setActiveTab('all')} className={tabClass('all')}>
            <Grid size={14} className="mr-1" /> Grid view
          </button>
          <button onClick={() => setActiveTab('website')} className={tabClass('website')}>
            <Globe size={14} className="mr-1" /> Web
          </button>
          <button onClick={() => setActiveTab('mobile')} className={tabClass('mobile')}>
            <Smartphone size={14} className="mr-1" /> Push
          </button>
          <button onClick={() => setActiveTab('twitter')} className={tabClass('twitter')}>
            {X_Logo} X/Twitter
          </button>
          <button onClick={() => setActiveTab('whatsapp')} className={tabClass('whatsapp')}>
            <MessageSquare size={14} className="mr-1" /> WhatsApp
          </button>
          <button onClick={() => setActiveTab('graphic')} className={tabClass('graphic')}>
            <Image size={14} className="mr-1" /> Poster
          </button>
        </div>
      </div>

      {/* Grid rendering space */}
      {activeTab === 'all' ? (
        <div className="grid-container grid-results w-full">
          <TemplateCard type="website" data={data} headline={data.headline} />
          <TemplateCard type="mobile" data={data} headline={data.headline} />
          <TemplateCard type="twitter" data={data} headline={data.headline} />
          <TemplateCard type="whatsapp" data={data} headline={data.headline} />
          <TemplateCard type="graphic" data={data} headline={data.headline} />
        </div>
      ) : (
        <div className="w-full" style={{ maxWidth: '100%', margin: '0 auto' }}>
          {activeTab === 'website' && <TemplateCard type="website" data={data} headline={data.headline} />}
          {activeTab === 'mobile' && <TemplateCard type="mobile" data={data} headline={data.headline} />}
          {activeTab === 'twitter' && <TemplateCard type="twitter" data={data} headline={data.headline} />}
          {activeTab === 'whatsapp' && <TemplateCard type="whatsapp" data={data} headline={data.headline} />}
          {activeTab === 'graphic' && <TemplateCard type="graphic" data={data} headline={data.headline} />}
        </div>
      )}

    </div>
  );
};
