
const fs = require('fs');
const fetch = require('node-fetch');
require('dotenv').config();

async function testGPT4o() {
  const apiKey = process.env.OPENAI_API_KEY;
  const imgPath = 'C:/Users/kpava/Downloads/connectivity-satyaparkash-commuters-hindustan-initially-transport-innovative_4d921dca-2765-11e6-a271-92fd27615944.avif';
  
  const sharp = require('sharp');
  const jpegBuffer = await sharp(imgPath).jpeg({ quality: 95 }).toBuffer();
  const base64 = jpegBuffer.toString('base64');
  console.log(`Image size: ${Math.round(base64.length / 1024)} KB`);

  // STEP 1: First ask GPT-4o to just DESCRIBE the image in detail
  const describeRes = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + apiKey },
    body: JSON.stringify({
      model: 'gpt-4o',
      max_tokens: 1000,
      messages: [{
        role: 'user',
        content: [
          { type: 'image_url', image_url: { url: `data:image/jpeg;base64,${base64}`, detail: 'high' } },
          { type: 'text', text: 'Describe this image in detail. List every vehicle you see and read each license plate number EXACTLY character by character.' }
        ]
      }]
    })
  });

  const d = await describeRes.json();
  console.log('\n=== GPT-4o DESCRIPTION ===');
  console.log(d.choices?.[0]?.message?.content || d.error?.message);
}

testGPT4o().catch(console.error);
