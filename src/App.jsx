import { useState, useEffect } from 'react';
import { Header } from './components/Header.jsx';
import { EditorInput } from './components/EditorInput.jsx';
import { ResultDashboard } from './components/ResultDashboard.jsx';
import { AnalyticsDrawer } from './components/AnalyticsDrawer.jsx';
import { SettingsModal } from './components/SettingsModal.jsx';
import { HistorySidebar } from './components/HistorySidebar.jsx';
import { processTeluguTextOffline } from './utils/teluguNLP.js';

function App() {
  // Global States
  const [content, setContent] = useState('');
  const [n8nUrl, setN8nUrl] = useState(
    () => localStorage.getItem('telugu_editor_n8n_url') || 'https://iify-iignis-0.app.n8n.cloud/webhook/telugu-summarizer'
  );
  const [accentColor, setAccentColor] = useState(
    () => localStorage.getItem('telugu_editor_accent') || 'gold'
  );
  const [historyItems, setHistoryItems] = useState(() => {
    try {
      const stored = localStorage.getItem('telugu_editor_history');
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  const [summaryResult, setSummaryResult] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  // Interface toggles
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);

  // Sync settings to localStorage
  useEffect(() => {
    localStorage.setItem('telugu_editor_n8n_url', n8nUrl);
  }, [n8nUrl]);

  useEffect(() => {
    localStorage.setItem('telugu_editor_accent', accentColor);
  }, [accentColor]);

  useEffect(() => {
    localStorage.setItem('telugu_editor_history', JSON.stringify(historyItems));
  }, [historyItems]);

  // Main Processing Synthesizer
  const handleProcess = async () => {
    if (!content.trim()) return;

    setIsLoading(true);
    setErrorMessage('');
    setSummaryResult(null);

    try {
      // n8n Webhook Workflow Integration (Sole Engine!)
      if (!n8nUrl.trim()) {
        throw new Error('n8n Webhook URL is missing. Please configure it in Settings (Click the gear icon in the top right).');
      }

      const response = await fetch(n8nUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ article: content })
      });

      if (!response.ok) {
        throw new Error(`n8n Webhook request failed with status code ${response.status}. Please make sure your n8n workflow is active and online!`);
      }

      const result = await response.json();

      // Check if returned data matches expected structure
      if (!result || !result.headline) {
        throw new Error('Invalid JSON structure returned by n8n. Please ensure your workflow Gemini prompt outputs our expected keys (headline, websiteSummary, mobilePush, twitterPost, whatsappDigest, socialGraphic).');
      }

      // Calculate stats locally using offline parser strictly as a semantic analyzer
      const words = content.trim().split(/\s+/).filter(w => w.length > 0);
      const wordCount = words.length;
      const charCount = content.length;
      const readingTimeMinutes = Math.max(1, Math.ceil(wordCount / 130));

      const offlineBackup = processTeluguTextOffline(content);
      const finalResult = {
        ...result,
        analytics: {
          wordCount,
          charCount,
          readingTimeMinutes,
          sentiment: offlineBackup.analytics.sentiment,
          sentimentScore: offlineBackup.analytics.sentimentScore,
          keyTerms: offlineBackup.analytics.keyTerms,
          readabilityLevel: offlineBackup.analytics.readabilityLevel
        }
      };

      setSummaryResult(finalResult);

      // Save to logs history
      const now = new Date();
      const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      const dateStr = now.toLocaleDateString([], { month: 'short', day: 'numeric' });
      
      const newHistory = {
        id: `log-${Date.now()}`,
        title: finalResult.headline,
        content: content.slice(0, 100) + '...',
        timestamp: `${dateStr}, ${timeStr}`,
        summaryData: finalResult
      };

      setHistoryItems(prev => [newHistory, ...prev].slice(0, 30));
    } catch (err) {
      console.error(err);
      setErrorMessage(err.message || 'వ్యాస విశ్లేషణ విఫలమైంది. దయచేసి మీ కనెక్టివిటీని తనిఖీ చేయండి.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSelectHistoryItem = (item) => {
    setContent(item.summaryData.websiteSummary);
    setSummaryResult(item.summaryData);
    setIsHistoryOpen(false);
  };

  const handleDeleteHistoryItem = (id) => {
    setHistoryItems(prev => prev.filter(item => item.id !== id));
  };

  const handleClearHistory = () => {
    if (window.confirm('పూర్తి చరిత్రను తొలగించాలనుకుంటున్నారా?')) {
      setHistoryItems([]);
      localStorage.removeItem('telugu_editor_history');
    }
  };

  return (
    <div className={`theme-${accentColor} min-h-screen flex flex-col relative overflow-hidden`}>
      {/* Background Glowing mesh orbs */}
      <div className="glow-orb glow-orb-1" />
      <div className="glow-orb glow-orb-2" />
      
      {/* Header navbar */}
      <Header
        onOpenSettings={() => setIsSettingsOpen(true)}
        onOpenHistory={() => setIsHistoryOpen(true)}
        historyCount={historyItems.length}
      />

      {/* Main Container panels */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 pb-16" style={{ paddingLeft: '16px', paddingRight: '16px' }}>
        
        {/* Error Alert Box */}
        {errorMessage && (
          <div className="glass-panel p-4 mb-6 border-red-500-20 bg-red-500-5 text-red-400 text-xs font-semibold rounded-2xl flex items-center justify-between animate-slide-in">
            <span className="telugu-text leading-relaxed">⚠️ {errorMessage}</span>
            <button 
              onClick={() => setErrorMessage('')} 
              className="text-red-400 hover:text-red-300 font-bold px-2.5 py-1 rounded bg-white-5 hover:bg-white-5 cursor-pointer border-none"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Informative setup notice if n8n url is not configured */}
        {!n8nUrl && (
          <div className="glass-panel p-5 mb-6 border-amber-500-20 bg-amber-500-10 text-xs text-gray-300 rounded-2xl animate-slide-in flex flex-col gap-2">
            <h3 className="text-sm font-bold text-amber-500 m-0">⚙️ Webhook Setup Required</h3>
            <p className="m-0 leading-relaxed">
              This application has been simplified to route summarizations **exclusively through n8n**. 
              Please click on the **Gear icon (⚙️) in the top-right corner** to paste your n8n Webhook URL to get started.
            </p>
          </div>
        )}

        <div className="grid lg:grid-cols-12 gap-8 items-stretch w-full">
          
          {/* Column Left: Editorworkbench & Analytics */}
          <div className="lg:col-span-5 flex flex-col gap-6 h-full">
            <EditorInput
              content={content}
              onChangeContent={setContent}
              onProcess={handleProcess}
              isLoading={isLoading}
              isLiveAI={true}
            />
            
            <AnalyticsDrawer
              analytics={summaryResult ? summaryResult.analytics : null}
            />
          </div>

          {/* Column Right: Platform summaries */}
          <div className="lg:col-span-7 h-full">
            <ResultDashboard
              data={summaryResult}
              isLoading={isLoading}
            />
          </div>

        </div>
      </main>

      {/* Modals components overlays */}
      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        n8nUrl={n8nUrl}
        onSaveN8nUrl={setN8nUrl}
        accentColor={accentColor}
        onChangeAccent={setAccentColor}
      />

      <HistorySidebar
        isOpen={isHistoryOpen}
        onClose={() => setIsHistoryOpen(false)}
        items={historyItems}
        onSelectItem={handleSelectHistoryItem}
        onDeleteItem={handleDeleteHistoryItem}
        onClearAll={handleClearHistory}
      />

      {/* Footer watermark */}
      <footer className="w-full text-center py-6 border-t border-white-5 text-xs text-gray-600 font-sans mt-auto" style={{ borderTop: '1px solid rgba(255,255,255,0.05)', fontSize: '10px' }}>
        Antigravity Editor Tools — Telugu News Summarization n8n Workflow Client.
      </footer>
    </div>
  );
}

export default App;
