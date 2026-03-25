
const fetch = require('node-fetch');
require('dotenv').config();

async function run() {
  const key = process.env.GROQ_API_KEY;
  if (!key) { console.log('NO KEY IN .ENV'); return; }
  try {
    const res = await fetch('https://api.groq.com/openai/v1/models', {
      headers: { 'Authorization': 'Bearer ' + key }
    });
    const data = await res.json();
    if (data.error) { console.log('API ERROR:', data.error.message); return; }
    const vision = (data.data || []).map(m => m.id);
    console.log('--- ALL AVAILABLE MODELS ---');
    vision.forEach(m => {
       if (m.toLowerCase().includes('vision') || m.toLowerCase().includes('llava')) {
           console.log(' * VISION: ' + m);
       } else {
           console.log(' - ' + m);
       }
    });
  } catch (err) {
    console.log('NODE ERROR:', err.message);
  }
}
run();
