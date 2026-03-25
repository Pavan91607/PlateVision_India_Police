
const fs = require('fs');
const fetch = require('node-fetch');
require('dotenv').config();

async function fix() {
  const apiKey = process.env.GROQ_API_KEY;
  console.log('Fetching live models from Groq...');
  try {
    const res = await fetch('https://api.groq.com/openai/v1/models', {
      headers: { 'Authorization': 'Bearer ' + apiKey }
    });
    const data = await res.json();
    const visionModels = (data.data || [])
      .filter(m => m.id.toLowerCase().includes('vision'))
      .map(m => m.id);
    
    if (visionModels.length === 0) {
      console.error('CRITICAL: Your Groq API key does not have access to any Vision models!');
      return;
    }

    console.log('Found Vision Models:', visionModels);
    
    const serverPath = './server.js';
    let serverCode = fs.readFileSync(serverPath, 'utf8');
    
    const newArrayStr = `const models = ${JSON.stringify(visionModels, null, 2)};`;
    serverCode = serverCode.replace(/const models = \[[\s\S]*?\];/, newArrayStr);
    
    fs.writeFileSync(serverPath, serverCode);
    console.log('Successfully updated server.js with latest active vision models!');
  } catch (err) {
    console.error('Error during auto-fix:', err.message);
  }
}

fix();
