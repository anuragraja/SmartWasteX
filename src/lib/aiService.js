export async function analyzeWasteImage(base64Data, mimeType) {
  try {
    if (!process.env.ANTHROPIC_API_KEY || process.env.ANTHROPIC_API_KEY === 'mock') {
      return getFallbackResponse();
    }

    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': process.env.ANTHROPIC_API_KEY,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 256,
        messages: [
          {
            role: 'user',
            content: [
              { type: 'image', source: { type: 'base64', media_type: mimeType, data: base64Data } },
              {
                type: 'text',
                text: 'Analyze this dustbin image and return ONLY a JSON object with these fields: isValidDustbin (boolean), fillLevel ("Empty"|"Low"|"Medium"|"Full"|"Overflow"), priority ("Low"|"Normal"|"High"|"Emergency"), pollutionScore (0-100), confidence (0-100), reason (string). No extra text.',
              },
            ],
          },
        ],
      }),
    });

    if (!response.ok) {
      return getFallbackResponse();
    }

    const data = await response.json();
    const text = data.content[0].text.trim();
    return JSON.parse(text.replace(/^```json\n?|\n?```$/g, ''));
  } catch (error) {
    console.error('AI Service failed:', error.message);
    return getFallbackResponse();
  }
}

function getFallbackResponse() {
  return {
    isValidDustbin: true,
    fillLevel: 'Medium',
    priority: 'Normal',
    pollutionScore: 50,
    confidence: 75,
    reason: 'Default analysis (AI key not configured)',
  };
}
