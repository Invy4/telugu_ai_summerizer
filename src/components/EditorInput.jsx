import { useState } from 'react';
import { sampleArticles } from '../utils/sampleArticles.js';
import { Sparkles, Trash2, BookOpen, Clock, FileText } from 'lucide-react';

export const EditorInput = ({
  content,
  onChangeContent,
  onProcess,
  isLoading,
  isLiveAI
}) => {
  const [selectedSample, setSelectedSample] = useState('');

  // Local text analysis
  const words = content.trim().split(/\s+/).filter(w => w.length > 0);
  const wordCount = words.length;
  const charCount = content.length;
  const readingTime = Math.max(1, Math.ceil(wordCount / 130));

  const handleSampleChange = (e) => {
    const id = e.target.value;
    setSelectedSample(id);
    const matched = sampleArticles.find(item => item.id === id);
    if (matched) {
      onChangeContent(matched.content);
    }
  };

  const handleClear = () => {
    onChangeContent('');
    setSelectedSample('');
  };

  return (
    <div className="glass-panel p-6 flex flex-col h-full w-full">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-5 w-full">
        <div>
          <h2 className="text-lg font-bold text-gray-200 flex items-center gap-2.5 m-0 leading-tight">
            📰 వ్యాస లేఖిని (News Article Input)
          </h2>
          <p className="text-sm text-gray-400 mt-1 m-0">Paste a full-length Telugu article below or select a sample</p>
        </div>

        {/* Sample selector */}
        <div className="flex items-center gap-2.5 w-full md:w-auto" style={{ minWidth: '280px' }}>
          <BookOpen size={16} className="text-amber-500" />
          <select
            value={selectedSample}
            onChange={handleSampleChange}
            className="w-full bg-white-5 border border-white-10 rounded-xl px-4 py-2.5 text-sm text-gray-200 focus:outline-none focus:border-amber-500 transition-all font-semibold cursor-pointer"
            style={{ fontSize: '15px' }}
          >
            <option value="" className="bg-gray-900 text-gray-400">--- ఆదర్శ వార్తలు (Select Sample) ---</option>
            {sampleArticles.map((sample) => (
              <option key={sample.id} value={sample.id} className="bg-gray-900 text-gray-200 telugu-text">
                [{sample.categoryLabel.split(' ')[0]}] {sample.title.slice(0, 24)}...
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Large Input Area */}
      <div className="relative flex-1 flex flex-col w-full" style={{ minHeight: '340px' }}>
        <textarea
          value={content}
          onChange={(e) => onChangeContent(e.target.value)}
          placeholder="ఈరోజు తెలుగు వార్తా కథనాన్ని ఇక్కడ పేస్ట్ చేయండి (Paste your Telugu news article here)..."
          className="w-full flex-1 bg-white-5 border border-white-5 rounded-2xl p-5 text-base leading-relaxed text-gray-200 placeholder-gray-500 focus:outline-none focus:border-amber-500 transition-all resize-none telugu-text"
          style={{ minHeight: '340px', display: 'block', outline: 'none' }}
        />
        
        {content && (
          <button
            onClick={handleClear}
            className="absolute p-2.5 rounded-xl bg-red-500-10 border border-red-500-20 text-red-400 hover:text-red-300 transition-all cursor-pointer shadow-sm"
            style={{ top: '20px', right: '20px', position: 'absolute', border: '1px solid rgba(239, 68, 68, 0.2)' }}
            title="Clear text"
          >
            <Trash2 size={16} />
          </button>
        )}
      </div>

      {/* Editor Stats Footer */}
      <div className="flex flex-wrap items-center justify-between gap-4 mt-5 pt-4 border-t border-white-5 bg-white-5 px-4 py-4 rounded-xl">
        <div className="flex flex-wrap items-center gap-3 text-sm text-gray-400">
          <span className="flex items-center gap-1.5 px-3 py-1.5 bg-white-5 rounded-lg border border-white-5">
            <FileText size={14} className="text-gray-500" />
            పదాలు: <strong className="text-gray-200 font-sans font-bold ml-1">{wordCount}</strong>
          </span>
          <span className="flex items-center gap-1.5 px-3 py-1.5 bg-white-5 rounded-lg border border-white-5">
            <Sparkles size={14} className="text-gray-500" />
            అక్షరాలు: <strong className="text-gray-200 font-sans font-bold ml-1">{charCount}</strong>
          </span>
          <span className="flex items-center gap-1.5 px-3 py-1.5 bg-white-5 rounded-lg border border-white-5">
            <Clock size={14} className="text-gray-500" />
            పఠన సమయం: <strong className="text-gray-200 font-sans font-bold ml-1">~{readingTime} ని.</strong>
          </span>
        </div>

        {/* Action button */}
        <button
          onClick={onProcess}
          disabled={isLoading || !content.trim()}
          className={`flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl btn-primary font-bold text-sm tracking-wide shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 ${
            isLoading ? 'pulse-glow-border' : ''
          }`}
          style={{ cursor: content.trim() ? 'pointer' : 'not-allowed' }}
        >
          {isLoading ? (
            <>
              <div className="animate-spin rounded-full h-4 w-4 border-2 border-black border-t-transparent mr-1" style={{ border: '2px solid #000', borderTopColor: 'transparent', width: '14px', height: '14px' }} />
              విశ్లేషిస్తోంది (Analyzing...)
            </>
          ) : (
            <>
              <Sparkles size={16} />
              సారాంశం చేయి (Summarize) {isLiveAI && 'with Live AI'}
            </>
          )}
        </button>
      </div>
    </div>
  );
};
