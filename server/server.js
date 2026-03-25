/**
 * Plate Vision v12 — भारतीय पुलिस NP Detect
 * Proxy Server — uses OpenAI GPT-4o Vision (primary) with Groq fallback
 * Run: npm start  or  node server.js
 * Then open: http://localhost:3000
 */

const express = require('express');
const cors    = require('cors');
const fetch   = require('node-fetch');
const path    = require('path');
require('dotenv').config();

const app  = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json({ limit: '20mb' }));
app.use(express.static(path.join(__dirname, 'public')));

app.get('/api/ping', (req, res) => res.json({ status: 'alive', time: new Date() }));

// ── Detect Endpoint ─────────────────────────────────────────────────────────
app.post('/api/detect', async (req, res) => {
  console.log('\n[SERVER] >>> Incoming Detection Request <<<');
  const { base64, mimeType } = req.body;

  if (!base64 || base64.length < 100) {
    return res.status(400).json({ error: 'Empty image data' });
  }
  console.log(`[OCR Request] Image size: ${Math.round(base64.length / 1024)} KB`);

  const prompt = `You are a forensic Data Extraction Vision Bot.
Task: Scan the image for vehicle license plates and transcribe them EXACTLY.
CRITICAL: Do NOT hallucinate the standard Indian plate format. Read the actual literal pixels. If you cannot see a letter clearly, do not guess it.
First, mentally draw a bounding box around the plate. Second, read the text from left to right, character by character.
Format MUST be exactly: {"plates":[{"plate":"ACTUAL_TEXT","confidence":0.85,"bbox":[ymin,xmin,ymax,xmax]}]}
Use 0-1000 for coordinates. Return ONLY JSON and nothing else. NO explanations, NO markdown, just { "plates": [...] }.`;

  const groqKey = process.env.GROQ_API_KEY;
  if (!groqKey) {
    return res.status(500).json({ error: 'No GROQ API key configured' });
  }

  console.log('[Provider] Using Groq Llama 4 Scout...');
  try {
    let groqRes = null;
    let errBody = null;
    const models = ['meta-llama/llama-4-scout-17b-16e-instruct'];

    for (const model of models) {
      for (let attempt = 0; attempt < 3; attempt++) {
        groqRes = await fetch('https://api.groq.com/openai/v1/chat/completions', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + groqKey },
          body: JSON.stringify({
            model,
            max_tokens: 1024,
            temperature: 0,
            messages: [{ role: 'user', content: [
              { type: 'image_url', image_url: { url: `data:${mimeType};base64,${base64.trim()}` } },
              { type: 'text', text: prompt }
            ]}]
          })
        });
        if (groqRes.ok) break;
        errBody = await groqRes.json().catch(() => ({}));
        if (groqRes.status === 503) {
          console.warn(`[Groq Retry ${attempt+1}/3] Waiting 2s...`);
          await new Promise(r => setTimeout(r, 2000));
        } else break;
      }
      if (groqRes.ok) break;
    }

    if (!groqRes || !groqRes.ok) {
      return res.status(500).json({ error: errBody?.error?.message || 'All AI providers failed' });
    }

    const data = await groqRes.json();
    const text = data.choices?.[0]?.message?.content || '{}';
    console.log(`[Groq] Response: ${text}`);

    let plates = [];
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      const parsed = JSON.parse(jsonMatch[0]).catch?.() || JSON.parse(jsonMatch[0]);
      plates = parsed.plates || [];
    }
    return res.json({ plates });

  } catch (err) {
    console.error('Server error:', err);
    res.status(500).json({ error: err.message });
  }
});

// ── START ─────────────────────────────────────────────────────────────────────
if (require.main === module) {
  app.listen(PORT, () => {
    const line = '═'.repeat(52);
    console.log(`\n\x1b[33m╔${line}╗\x1b[0m`);
    console.log(`\x1b[33m║\x1b[0m  \x1b[32m🚔  PLATE VISION v12 — भारतीय पुलिस NP DETECT\x1b[0m      \x1b[33m║\x1b[0m`);
    console.log(`\x1b[33m╠${line}╣\x1b[0m`);
    console.log(`\x1b[33m║\x1b[0m  \x1b[36m→ Open:\x1b[0m  http://localhost:${PORT}                          \x1b[33m║\x1b[0m`);
    console.log(`\x1b[33m║\x1b[0m  \x1b[32m→ Provider: Groq Llama 4 Scout Engine\x1b[0m          \x1b[33m║\x1b[0m`);
    console.log(`\x1b[33m╚${line}╝\x1b[0m\n`);
  });
}

module.exports = app;
