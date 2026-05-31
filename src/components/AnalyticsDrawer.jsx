import { BarChart3, Heart, BrainCircuit, Activity, Tag, HelpCircle } from 'lucide-react';

export const AnalyticsDrawer = ({ analytics }) => {
  if (!analytics) {
    return (
      <div className="glass-panel p-8 flex flex-col items-center justify-center text-center h-full w-full" style={{ borderStyle: 'dashed', minHeight: '260px' }}>
        <BrainCircuit size={42} className="text-gray-600 mb-4 animate-pulse" />
        <h3 className="text-sm font-bold text-gray-400 m-0 telugu-text">వ్యాస విశ్లేషణ సిద్ధంగా లేదు</h3>
        <p className="text-xs text-gray-500 mt-2 max-w-[260px] leading-relaxed m-0">
          Pasting an article and clicking "Summarize" will run natural language metrics instantly.
        </p>
      </div>
    );
  }

  const { sentiment, sentimentScore, keyTerms, readabilityLevel, wordCount } = analytics;

  let sentimentColor = 'text-amber-500';
  let sentimentBg = 'bg-amber-500-10 border-amber-500-20';
  let sentimentLabel = 'సాధారణం (Neutral)';
  let sentimentEmoji = '😐';

  if (sentiment === 'positive') {
    sentimentColor = 'text-emerald-400';
    sentimentBg = 'bg-emerald-500-10 border border-emerald-500-20';
    sentimentLabel = 'సానుకూలం (Positive)';
    sentimentEmoji = '😊';
  } else if (sentiment === 'negative') {
    sentimentColor = 'text-red-400';
    sentimentBg = 'bg-red-500-10 border border-red-500-20';
    sentimentLabel = 'ప్రతికూలం (Negative)';
    sentimentEmoji = '😟';
  }

  const percentageScore = ((sentimentScore + 100) / 200) * 100;

  return (
    <div className="glass-panel p-6 flex flex-col h-full gap-6 animate-slide-in w-full">
      <div>
        <h2 className="text-lg font-bold text-gray-200 flex items-center gap-2.5 m-0 leading-tight">
          <BarChart3 size={20} className="text-amber-500" />
          వ్యాస విశ్లేషణ (NLP Analysis)
        </h2>
        <p className="text-sm text-gray-400 mt-1.5 m-0">Real-time statistics & semantic insights</p>
      </div>

      <div className="flex flex-col gap-6 flex-1">
        
        {/* Metric: Sentiment Analysis */}
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-400 font-bold flex items-center gap-1.5">
              <Heart size={15} className="text-red-400 mr-1" />
              వార్తా స్వభావం (Sentiment)
            </span>
            <span className={`px-3 py-1 rounded-full border text-xs font-extrabold ${sentimentBg} ${sentimentColor} flex items-center gap-1`}>
              <span>{sentimentEmoji}</span>
              <span>{sentimentLabel}</span>
            </span>
          </div>

          <div className="relative" style={{ paddingTop: '10px' }}>
            <div className="w-full bg-white-5 rounded-full overflow-hidden border border-white-5 flex" style={{ height: '12px' }}>
              <div className="h-full" style={{ width: '33.3%', background: 'linear-gradient(to right, rgba(239,68,68,0.2), rgba(239,68,68,0.6))' }} />
              <div className="h-full" style={{ width: '33.3%', backgroundColor: 'rgba(245,158,11,0.25)' }} />
              <div className="h-full" style={{ width: '33.4%', background: 'linear-gradient(to right, rgba(16,185,129,0.2), rgba(16,185,129,0.6))' }} />
            </div>
            
            {/* Pointer Pin */}
            <div 
              className="absolute bg-white rounded-full shadow-lg transition-all duration-500 ease-out"
              style={{ 
                left: `${percentageScore}%`, 
                top: '6px', 
                width: '18px', 
                height: '18px', 
                border: '3px solid #090d16',
                transform: 'translateX(-50%)',
                position: 'absolute'
              }}
              title={`Sentiment Score: ${sentimentScore}`}
            />
          </div>
          <div className="flex justify-between text-[11px] text-gray-500 font-mono font-bold">
            <span>Negative</span>
            <span>Neutral</span>
            <span>Positive</span>
          </div>
        </div>

        {/* Metric: Key Topics Extracted */}
        <div className="flex flex-col gap-3 pt-4.5" style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}>
          <span className="text-sm text-gray-400 font-bold flex items-center gap-1.5">
            <Tag size={15} className="text-amber-500 mr-1" />
            కీలక పదాలు (Extracted Key Terms)
          </span>
          <div className="flex flex-wrap gap-2.5">
            {keyTerms.map((term, index) => (
              <span
                key={index}
                onClick={() => {
                  navigator.clipboard.writeText(term);
                }}
                className="group cursor-pointer px-4 py-2 rounded-xl bg-white-5 hover:bg-white-5 border border-white-5 text-sm font-semibold text-gray-300 hover:text-amber-500 telugu-text leading-none transition-all flex items-center shadow-sm"
                title="Click to copy keyword"
              >
                <span>#{term}</span>
              </span>
            ))}
          </div>
        </div>

        {/* Metric: Readability / Script Density */}
        <div className="flex flex-col gap-3 pt-4.5" style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}>
          <span className="text-sm text-gray-400 font-bold flex items-center gap-1.5">
            <Activity size={15} className="text-indigo-400 mr-1" />
            పఠన క్లిష్టత (Density Metric)
          </span>
          
          <div className="p-4 bg-white-5 border border-white-5 rounded-2xl flex items-center justify-between shadow-sm">
            <div className="flex flex-col gap-1">
              <span className="text-xs text-gray-400 block font-semibold">Readability Score</span>
              <strong className="text-sm font-bold text-gray-200">{readabilityLevel}</strong>
            </div>
            
            <div className="text-right flex flex-col gap-1">
              <span className="text-xs text-gray-400 block font-semibold">Avg Words / Sentence</span>
              <strong className="text-sm font-bold text-gray-200 font-mono">
                {Math.round(wordCount / Math.max(1, Math.ceil(wordCount / 14)))} words
              </strong>
            </div>
          </div>
        </div>

        {/* Metric: Tips for Editors */}
        <div className="p-5 bg-amber-500-10 border border-amber-500-20 rounded-2xl flex flex-col gap-2" style={{ marginTop: 'auto' }}>
          <h4 className="text-sm font-bold text-amber-500 flex items-center gap-1.5 m-0">
            <HelpCircle size={15} className="mr-1" />
            ఎడిటర్ సూచన (Editor Guidelines)
          </h4>
          <p className="text-xs text-gray-400 leading-relaxed m-0">
            ఈ సారాంశాలను సోషల్ మీడియాలో పోస్ట్ చేసేముందు, ఒకసారి పరిశీలించి స్థానిక మాండలికాలకు అనుగుణంగా మార్పులు చేసుకోండి.
          </p>
        </div>

      </div>
    </div>
  );
};
