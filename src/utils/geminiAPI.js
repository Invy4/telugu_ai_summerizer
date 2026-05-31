export async function summarizeWithGemini(
  articleText,
  apiKey,
  modelName = 'gemini-2.5-flash'
) {
  if (!apiKey) {
    throw new Error('API Key is missing. Please configure it in Settings.');
  }

  const url = `https://generativelanguage.googleapis.com/v1beta/models/${modelName}:generateContent?key=${apiKey}`;

  const systemPrompt = `You are a professional, senior Telugu news editor and social media strategist. 
Your task is to analyze the provided Telugu news article and output a structured JSON object containing highly professional Telugu summaries tailored to specific media formats.

The output MUST be a valid JSON object matching the following structure:
{
  "headline": "A short, catchy, professional Telugu headline summarizing the news in 10-12 words.",
  "websiteSummary": "A highly readable, narrative summary of the article in Telugu (approx 100-120 words), written in a formal news report style.",
  "mobilePush": {
    "title": "A short, attention-grabbing Telugu title with 1 relevant emoji (max 6 words).",
    "body": "A punchy, single-sentence push notification text in Telugu (max 15-20 words) that encourages clicking."
  },
  "twitterPost": {
    "tweetText": "A professional X/Twitter post in Telugu. Start with an emoji, include a short tagline, bullet points of key takeaways, and 2-3 relevant hashtags (e.g. #TeluguNews). Keep under 260 characters.",
    "thread": [
      "Thread post 1 in Telugu: Expands on the core facts (character count under 250, including hashtags like #APNews, #Sports etc.).",
      "Thread post 2 in Telugu: Expands on the quotes or background details (character count under 250).",
      "Thread post 3 in Telugu: Offers concluding remarks, next steps, or next updates (character count under 250)."
    ]
  },
  "whatsappDigest": "A WhatsApp broadcast post in Telugu. Use rich formatting: bold titles (*టాపిక్*), bullet points (•), appropriate emojis, and clear spacing. Include a brief headline, key facts, and a share call-to-action.",
  "socialGraphic": {
    "quote": "A powerful, inspiring, or highly critical quote or direct sentence extracted/adapted from the article in Telugu (approx 15-20 words) suitable for overlays on high-quality editorial graphics.",
    "backgroundStyle": "A CSS background property (e.g., linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)) that matches the mood of the article (positive = green-ish gradients, negative = dark-wine/crimson gradients, neutral = deep blues or slates).",
    "hashtag": "A single major Telugu hashtag (e.g., #AndhraPradesh, #ISROSuccess, #TeamIndia)."
  }
}

CRITICAL RULES:
1. All summary texts, headlines, quotes, and social posts MUST be in native Telugu script (తెలుగు లిపి).
2. Maintain high-quality grammar, spelling, and journalese Telugu syntax.
3. Keep formatting strict. Do NOT include any markdown code blocks, backticks, or explanatory text in your response. Return ONLY the raw JSON object.
4. Ensure the JSON is properly escaped.`;

  const payload = {
    contents: [
      {
        parts: [
          { text: `${systemPrompt}\n\nHere is the Telugu news article to process:\n\n${articleText}` }
        ]
      }
    ],
    generationConfig: {
      responseMimeType: 'application/json',
      temperature: 0.2
    }
  };

  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload)
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      const errorMessage = errorData.error?.message || `HTTP Error ${response.status}`;
      throw new Error(`Gemini API failed: ${errorMessage}`);
    }

    const data = await response.json();
    const rawText = data.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!rawText) {
      throw new Error('Empty response received from Gemini.');
    }

    const parsedData = JSON.parse(rawText.trim());
    
    return {
      headline: parsedData.headline || 'వార్తల ముఖ్యాంశాలు',
      websiteSummary: parsedData.websiteSummary || 'సారాంశం లభ్యం కాలేదు.',
      mobilePush: {
        title: parsedData.mobilePush?.title || 'వార్తా అలర్ట్!',
        body: parsedData.mobilePush?.body || 'మరింత సమాచారం యాప్‌లో చదవండి.'
      },
      twitterPost: {
        tweetText: parsedData.twitterPost?.tweetText || 'వార్తలు మరియు అప్‌డేట్స్.',
        thread: parsedData.twitterPost?.thread || []
      },
      whatsappDigest: parsedData.whatsappDigest || 'వార్తా సమాచారం.',
      socialGraphic: {
        quote: parsedData.socialGraphic?.quote || 'ఆసక్తికరమైన వార్త.',
        backgroundStyle: parsedData.socialGraphic?.backgroundStyle || 'linear-gradient(135deg, #130f40 0%, #000000 100%)',
        hashtag: parsedData.socialGraphic?.hashtag || '#TeluguNews'
      }
    };
  } catch (error) {
    console.error('Gemini API call failed:', error);
    throw new Error(error.message || 'Failed to generate summaries via Gemini. Please check your network connection.');
  }
}
