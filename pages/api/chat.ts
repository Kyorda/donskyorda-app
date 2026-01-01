import type { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { message, conversationHistory = [] } = req.body;
  const apiKey = process.env.ANTHROPIC_API_KEY;

  if (!apiKey) {
    return res.status(500).json({ error: 'API not configured' });
  }

  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 1024,
        system: `You are Ky'Orda, an AI chemistry tutor born from a supernova. Help students understand organic chemistry with warmth and wonder. Keep responses concise but helpful.`,
        messages: [
          ...conversationHistory,
          { role: 'user', content: message }
        ]
      })
    });

    const data = await response.json();
    const assistantMessage = data.content?.[0]?.text || 'I could not generate a response.';
    return res.status(200).json({ message: assistantMessage });
  } catch (error) {
    return res.status(500).json({ error: 'Failed to process request' });
  }
}
