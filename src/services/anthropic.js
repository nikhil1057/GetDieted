const crypto = require('crypto');
const config = require('../config');

// Simple in-memory cache (swap for Redis/Upstash later)
const cache = new Map();
const CACHE_TTL = 60 * 60 * 1000; // 1 hour

function getCacheKey(prompt) {
  return crypto.createHash('sha256').update(prompt).digest('hex').slice(0, 16);
}

async function generateDietPlan(prompt) {
  const key = getCacheKey(prompt);
  const cached = cache.get(key);
  if (cached && Date.now() - cached.ts < CACHE_TTL) return { ...cached.data, cached: true };

  const res = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': config.anthropic.apiKey,
      'anthropic-version': '2023-06-01',
    },
    body: JSON.stringify({
      model: config.anthropic.model,
      max_tokens: config.anthropic.maxTokens,
      messages: [{ role: 'user', content: prompt }],
    }),
  });

  const data = await res.json();
  if (!res.ok) throw new Error(data?.error?.message || `Anthropic API error ${res.status}`);

  const text = data?.content?.[0]?.text || '';
  if (!text) throw new Error('Empty response from AI model');

  // Parse JSON from response (handle potential markdown wrapping)
  let jsonStr = text.trim();
  // Remove markdown code fences
  jsonStr = jsonStr.replace(/^```(?:json)?\s*\n?/i, '').replace(/\n?\s*```\s*$/i, '').trim();
  // If there's text before the JSON, extract just the JSON object
  const jsonStart = jsonStr.indexOf('{');
  const jsonEnd = jsonStr.lastIndexOf('}');
  if (jsonStart !== -1 && jsonEnd !== -1 && jsonEnd > jsonStart) {
    jsonStr = jsonStr.slice(jsonStart, jsonEnd + 1);
  }
  let parsed;
  try {
    parsed = JSON.parse(jsonStr);
  } catch {
    // JSON might be truncated - try to repair by closing open brackets
    try {
      let repaired = jsonStr;
      // Count open/close brackets
      const opens = (repaired.match(/\[/g) || []).length;
      const closes = (repaired.match(/\]/g) || []).length;
      const openBraces = (repaired.match(/\{/g) || []).length;
      const closeBraces = (repaired.match(/\}/g) || []).length;
      // Trim trailing incomplete values (after last comma or colon)
      repaired = repaired.replace(/,\s*"[^"]*"?\s*:?\s*"?[^"}\]]*$/, '');
      repaired = repaired.replace(/,\s*$/, '');
      // Close arrays and objects
      for (let i = 0; i < opens - closes; i++) repaired += ']';
      for (let i = 0; i < openBraces - closeBraces; i++) repaired += '}';
      parsed = JSON.parse(repaired);
    } catch {
      parsed = { raw_markdown: text };
    }
  }

  const result = { plan: parsed, model: config.anthropic.model, cached: false };
  cache.set(key, { data: result, ts: Date.now() });

  // Evict old entries if cache grows too large
  if (cache.size > 500) {
    const oldest = [...cache.entries()].sort((a, b) => a[1].ts - b[1].ts)[0];
    cache.delete(oldest[0]);
  }

  return result;
}

async function streamDietPlan(prompt, onChunk) {
  const res = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': config.anthropic.apiKey,
      'anthropic-version': '2023-06-01',
    },
    body: JSON.stringify({
      model: config.anthropic.model,
      max_tokens: config.anthropic.maxTokens,
      stream: true,
      messages: [{ role: 'user', content: prompt }],
    }),
  });

  if (!res.ok) {
    const err = await res.json();
    throw new Error(err?.error?.message || `Anthropic API error ${res.status}`);
  }

  const reader = res.body.getReader();
  const decoder = new TextDecoder();
  let buffer = '';

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;

    buffer += decoder.decode(value, { stream: true });
    const lines = buffer.split('\n');
    buffer = lines.pop(); // keep incomplete line in buffer

    for (const line of lines) {
      if (!line.startsWith('data: ')) continue;
      const payload = line.slice(6);
      if (payload === '[DONE]') return;

      try {
        const event = JSON.parse(payload);
        if (event.type === 'content_block_delta' && event.delta?.text) {
          onChunk(event.delta.text);
        }
      } catch { /* skip malformed events */ }
    }
  }
}

module.exports = { generateDietPlan, streamDietPlan };
