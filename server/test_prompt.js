
const fetch = require('node-fetch');
const fs = require('fs');
require('dotenv').config();

async function testOCR() {
  const apiKey = process.env.GROQ_API_KEY;
  // create a dummy 1x1 image base64
  const base64 = "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8/5+hHgAHggJ/PchI7wAAAABJRU5ErkJggg==";
  
  const prompt = `You are an expert OCR engine. Read the license plate text.
Output JSON only: {"plates":[{"plate":"literal content read"}]}`;

  const groqRes = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + apiKey },
    body: JSON.stringify({
      model: 'meta-llama/llama-4-scout-17b-16e-instruct',
      max_tokens: 200,
      temperature: 0.0,
      messages: [{
        role: 'user',
        content: [
          { type: 'text', text: prompt },
          { type: 'image_url', image_url: { url: `data:image/jpeg;base64,${base64}` } }
        ]
      }]
    })
  });
  const data = await groqRes.json();
  console.log('--- OUTPUT ---');
  console.log(data.choices?.[0]?.message?.content || data);
}

testOCR();
