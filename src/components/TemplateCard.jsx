import { useState } from 'react';
import { Copy, Check, Volume2, VolumeX, Send, MessageSquare, Smartphone, Globe, Image } from 'lucide-react';

export const TemplateCard = ({ type, data, headline }) => {
  const [copied, setCopied] = useState(false);
  const [speaking, setSpeaking] = useState(false);

  const getCopyText = () => {
    switch (type) {
      case 'website':
        return `📰 ${headline}\n\n${data.websiteSummary || data}`;
      case 'mobile':
        return `${data.mobilePush?.title}\n${data.mobilePush?.body}`;
      case 'twitter':
        return `${data.twitterPost?.tweetText}\n\nThread:\n${data.twitterPost?.thread?.join('\n') || ''}`;
      case 'whatsapp':
        return data.whatsappDigest || data;
      case 'graphic':
        return `"${data.socialGraphic?.quote}"\n\n${data.socialGraphic?.hashtag}`;
      default:
        return '';
    }
  };

  const handleCopy = () => {
    const text = getCopyText();
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleTTS = () => {
    if ('speechSynthesis' in window) {
      if (speaking) {
        window.speechSynthesis.cancel();
        setSpeaking(false);
        return;
      }

      let readText = '';
      switch (type) {
        case 'website':
          readText = `${headline}. ${data.websiteSummary || data}`;
          break;
        case 'mobile':
          readText = `${data.mobilePush?.title}. ${data.mobilePush?.body}`;
          break;
        case 'twitter':
          readText = `${data.twitterPost?.tweetText}`;
          break;
        case 'whatsapp':
          readText = (data.whatsappDigest || '').replace(/[*•_]/g, '');
          break;
        case 'graphic':
          readText = `${data.socialGraphic?.quote}`;
          break;
      }

      const utterance = new SpeechSynthesisUtterance(readText);
      utterance.lang = 'te-IN';
      
      const voices = window.speechSynthesis.getVoices();
      const teluguVoice = voices.find(v => v.lang.includes('te-IN') || v.lang.includes('te'));
      if (teluguVoice) {
        utterance.voice = teluguVoice;
      }

      utterance.onend = () => setSpeaking(false);
      utterance.onerror = () => setSpeaking(false);
      
      setSpeaking(true);
      window.speechSynthesis.speak(utterance);
    }
  };

  const handleShare = () => {
    if (type === 'whatsapp') {
      const text = encodeURIComponent(getCopyText());
      window.open(`https://api.whatsapp.com/send?text=${text}`, '_blank');
    } else if (type === 'twitter') {
      const text = encodeURIComponent(data.twitterPost?.tweetText || getCopyText());
      window.open(`https://twitter.com/intent/tweet?text=${text}`, '_blank');
    }
  };

  const renderCardHeader = (title, icon, subtitle) => (
    <div className="flex items-center justify-between pb-4 mb-5 border-b border-white-5 bg-white-5 px-5 py-3.5" style={{ margin: '-24px -24px 24px -24px', borderRadius: '22px 22px 0px 0px' }}>
      <div className="flex items-center gap-2.5">
        <span className="text-amber-500 flex items-center justify-center" style={{ transform: 'scale(1.2)' }}>{icon}</span>
        <div>
          <span className="text-sm font-bold text-gray-200 uppercase tracking-wide block leading-none">{title}</span>
          <span className="text-xs text-gray-400 block mt-1 leading-none">{subtitle}</span>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <button
          onClick={handleTTS}
          className={`p-2 rounded-xl bg-white-5 border border-white-5 hover:bg-white-5 text-gray-400 hover:text-white transition-all cursor-pointer ${
            speaking ? 'text-amber-500 bg-amber-500-10 border-amber-500-20 animate-pulse' : ''
          }`}
          style={{ width: '38px', height: '38px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
          title={speaking ? 'Stop Speech' : 'Speak Summary (Telugu Voice)'}
        >
          {speaking ? <VolumeX size={16} /> : <Volume2 size={16} />}
        </button>
        <button
          onClick={handleCopy}
          className={`p-2 rounded-xl bg-white-5 border border-white-5 hover:bg-white-5 text-gray-400 hover:text-white transition-all cursor-pointer ${
            copied ? 'text-emerald-400 bg-emerald-500-10 border-emerald-500-20' : ''
          }`}
          style={{ width: '38px', height: '38px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
          title="Copy to clipboard"
        >
          {copied ? <Check size={16} /> : <Copy size={16} />}
        </button>
        {(type === 'whatsapp' || type === 'twitter') && (
          <button
            onClick={handleShare}
            className="p-2 rounded-xl bg-amber-500-10 border border-amber-500-20 text-amber-500 hover:bg-amber-500-20 transition-all cursor-pointer"
            style={{ width: '38px', height: '38px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
            title="Publish / Share"
          >
            <Send size={16} />
          </button>
        )}
      </div>
    </div>
  );

  const X_Logo = (
    <svg className="w-3 h-3 fill-current" viewBox="0 0 24 24" style={{ width: '12px', height: '12px' }}><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
  );

  return (
    <div className="glass-panel p-6 flex flex-col h-full interactive-card animate-slide-in" style={{ minHeight: '390px' }}>
      {type === 'website' && (
        <>
          {renderCardHeader('Website News Column', <Globe size={16} />, 'Formatted summary for news portals')}
          <div className="flex-1 flex flex-col gap-4 pr-1">
            <h3 className="text-lg font-bold text-gray-100 telugu-text leading-snug border-l-4 border-amber-500 pl-4.5 m-0">
              {headline}
            </h3>
            <p className="text-sm text-gray-300 telugu-text leading-relaxed bg-white-5 p-5 rounded-2xl border border-white-5 m-0" style={{ textAlign: 'justify' }}>
              {data.websiteSummary || data}
            </p>
          </div>
        </>
      )}

      {type === 'mobile' && (
        <>
          {renderCardHeader('Mobile App Alert', <Smartphone size={16} />, 'Push notification layout simulator')}
          <div className="flex-1 flex flex-col justify-center items-center py-8 bg-white-5 rounded-2xl border border-white-5 px-5" style={{ borderStyle: 'dashed' }}>
            
            {/* iOS Styled Push Notification Box */}
            <div className="ios-notification w-full" style={{ maxWidth: '100%' }}>
              <div className="flex items-center justify-between mb-3.5">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-amber-500 flex items-center justify-center text-sm shadow-md">
                    📰
                  </div>
                  <span className="text-xs font-bold text-gray-200 font-sans tracking-wider">NEWS PORTAL</span>
                </div>
                <span className="text-xs font-semibold text-gray-400 font-sans">1m ago</span>
              </div>
              <h4 className="text-sm font-extrabold text-gray-100 telugu-text leading-snug m-0">
                {data.mobilePush?.title || 'తాజా వార్తలు'}
              </h4>
              <p className="text-xs text-gray-200 mt-2 telugu-text leading-relaxed m-0">
                {data.mobilePush?.body || data}
              </p>
            </div>
            
            <p className="text-xs text-gray-500 mt-8 font-sans text-center m-0 leading-relaxed">
              📱 Simulated mobile lock-screen widget. Alerts are formatted to fit within push notification characters constraints.
            </p>
          </div>
        </>
      )}

      {type === 'twitter' && (
        <>
          {renderCardHeader('X / Twitter Thread', X_Logo, 'Brief thread posts under 280 chars')}
          <div className="flex-1 flex flex-col gap-5">
            
            {/* Main Tweet Box */}
            <div className="twitter-card p-5">
              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-amber-500 to-indigo-500 flex items-center justify-center text-sm shadow-md" style={{ width: '40px', height: '40px', flexShrink: 0 }}>
                  ✍️
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="text-sm font-bold text-gray-100 hover:underline">Telugu Editor</span>
                    <span className="text-xs text-gray-500">@telugu_digest • 2m</span>
                  </div>
                  
                  {/* Tweet Content */}
                  <p className="text-xs text-gray-200 mt-2 telugu-text leading-relaxed whitespace-pre-wrap m-0">
                    {data.twitterPost?.tweetText}
                  </p>
                  
                  {/* Mock Action Icons */}
                  <div className="flex justify-between items-center text-gray-500 text-xs pt-4 mt-4 border-t border-[#1f2326]" style={{ borderTop: '1px solid #1f2326' }}>
                    <span>💬 12</span>
                    <span>🔁 82</span>
                    <span>❤️ 340</span>
                    <span>📊 2.4K</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Thread Posts Box */}
            {data.twitterPost?.thread && data.twitterPost.thread.length > 0 && (
              <div className="flex flex-col gap-3 relative animate-slide-in" style={{ paddingLeft: '28px' }}>
                {/* Thread Connector Line */}
                <div className="absolute w-0.5 bg-[#1f2326]" style={{ left: '14px', top: '0px', bottom: '24px', position: 'absolute' }} />
                
                {data.twitterPost.thread.map((threadText, idx) => (
                  <div key={idx} className="twitter-card py-3.5 px-4.5 relative" style={{ borderStyle: 'dashed' }}>
                    <div className="absolute rounded-full bg-[#1f2326] border border-black" style={{ left: '-18px', top: '20px', width: '10px', height: '10px', position: 'absolute' }} />
                    <p className="text-xs text-gray-300 telugu-text leading-relaxed m-0">
                      {threadText}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </>
      )}

      {type === 'whatsapp' && (
        <>
          {renderCardHeader('WhatsApp Message', <MessageSquare size={16} />, 'Formatted digest bubble with share schema')}
          <div className="flex-1 whatsapp-chat-container flex flex-col justify-end p-5">
            
            {/* WhatsApp Bubble */}
            <div className="whatsapp-bubble p-5">
              <p className="text-sm whitespace-pre-wrap telugu-text leading-relaxed m-0">
                {data.whatsappDigest || data}
              </p>
              
              <div className="text-[10px] text-emerald-300 text-right mt-2 font-sans font-semibold">
                12:42 PM ✓✓
              </div>
            </div>
            
            <button
              onClick={handleShare}
              className="mt-5 w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-[#25d366] text-black font-bold text-sm transition-all border-none cursor-pointer shadow-md"
              style={{ backgroundColor: 'rgba(37, 211, 102, 0.1)', color: '#25d366', border: '1px solid rgba(37, 211, 102, 0.2)' }}
            >
              <Send size={14} className="mr-1" />
              Share to WhatsApp
            </button>
          </div>
        </>
      )}

      {type === 'graphic' && (
        <>
          {renderCardHeader('Social Citation Card', <Image size={16} />, 'Square visual quote template')}
          <div className="flex-1 flex flex-col justify-center items-center py-6 bg-white-5 rounded-2xl border border-white-5 px-4">
            
            {/* Citation Card Frame */}
            <div 
              className="graphic-preview-container w-full max-w-[340px]"
              style={{ background: data.socialGraphic?.backgroundStyle || 'linear-gradient(135deg, #130f40 0%, #000000 100%)', minHeight: '310px' }}
            >
              {/* Header Icon */}
              <div className="w-10 h-10 rounded-full bg-white-5 border border-white-10 flex items-center justify-center text-sm shadow-sm" style={{ width: '40px', height: '40px' }}>
                🎙️
              </div>
              
              {/* Central Quote Text */}
              <div className="my-8">
                <p className="text-base font-extrabold text-white telugu-text leading-relaxed text-center italic m-0" style={{ textShadow: '0 2px 4px rgba(0,0,0,0.5)' }}>
                  "{data.socialGraphic?.quote || 'ఆసక్తికరమైన తెలుగు సమాచారం.'}"
                </p>
              </div>

              {/* Card Footer tags */}
              <div className="flex justify-between items-center pt-3 border-t border-white-10 text-white text-xs font-sans" style={{ borderTop: '1px solid rgba(255,255,255,0.1)' }}>
                <span className="font-bold tracking-widest uppercase">NEWS TODAY</span>
                <span className="font-semibold text-amber-300">{data.socialGraphic?.hashtag || '#TeluguNews'}</span>
              </div>
            </div>

            <p className="text-xs text-gray-500 mt-5 text-center px-4 font-sans leading-relaxed m-0">
              📸 A beautiful canvas frame ideal for Instagram quote templates or Facebook news highlights cards.
            </p>
          </div>
        </>
      )}
    </div>
  );
};
