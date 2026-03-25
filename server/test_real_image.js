
const fs = require('fs');
const fetch = require('node-fetch');
require('dotenv').config();

async function testOCROnFile() {
  const apiKey = process.env.GROQ_API_KEY;
  const imgPath = 'C:/Users/kpava/Downloads/connectivity-satyaparkash-commuters-hindustan-initially-transport-innovative_4d921dca-2765-11e6-a271-92fd27615944.avif';
  
  const sharp = require('sharp');
  const jpegBuffer = await sharp(imgPath).jpeg({ quality: 90 }).toBuffer();
  const base64 = jpegBuffer.toString('base64');
  const mimeType = 'image/jpeg';
  console.log(`Image size: ${Math.round(base64.length / 1024)} KB`);
  
  const prompt = `You are a forensic Data Extraction Vision Bot.
Task: Scan the image for vehicle license plates and transcribe them EXACTLY.
Read the pixels of each character ONE BY ONE. Do not guess. 
Return ONLY JSON: {"plates":[{"plate":"EXACT_TEXT","confidence":0.85,"bbox":[ymin,xmin,ymax,xmax]}]}`;

  const groqRes = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + apiKey },
    body: JSON.stringify({
      model: 'meta-llama/llama-4-scout-17b-16e-instruct',
      max_tokens: 1024,
      temperature: 0.0,
      messages: [{
        role: 'user',
        content: [
          { type: 'image_url', image_url: { url: `data:${mimeType};base64,${base64}` } },
          { type: 'text', text: prompt }
        ]
      }]
    })
  });
  
  const data = await groqRes.json();
  console.log('HTTP Status:', groqRes.status);
  const raw = data.choices?.[0]?.message?.content;
  console.log('\nRAW AI OUTPUT:\n' + (raw || JSON.stringify(data.error)));
}

testOCROnFile().catch(console.error);
