const fs = require('fs');

const origHtml = fs.readFileSync('C:/Users/kpava/Downloads/plate_vision_3d_hero (1).html', 'utf8');
const targetHtml = fs.readFileSync('C:/Users/kpava/Downloads/PlateVision_v12_FIXED (3)/PlateVision_v12_FIXED/server/public/index.html', 'utf8');

const threeScriptMatch = origHtml.match(/\/\/ â”€â”€ THREE SCENE â”€â”€[\s\S]*?(?=<\/script>)/);
let threeCode = threeScriptMatch ? threeScriptMatch[0] : '';

if(!threeCode) {
    // maybe encoding issue, try simpler regex
    const altMatch = origHtml.match(/\/\/ [\s\S]*THREE SCENE[\s\S]*?(?=<\/script>)/);
    if(altMatch) threeCode = altMatch[0];
}

console.log("Extracted code length:", threeCode.length);

if(threeCode.length > 0) {
    // remove the initial canvas and renderer setup, since index.html has it encapsulated in initHero3D
    // actually, let's just make it a function initHero3D()
    // It uses 'canvas = document.getElementById('c')'
    threeCode = threeCode.replace(/document\.getElementById\('c'\)/, "document.getElementById('heroCanvas')");
    
    // Create new initHero3D function body
    const finalThreeCode = "let heroInited=false;\nfunction initHero3D(){\n  if(heroInited)return;\n  heroInited=true;\n" + threeCode + "\n}\n";
    
    // Replace in target
    const targetReplaced = targetHtml.replace(/\/\/ â• â• â• â•  3D Hero Background â• â• â• â• [\s\S]*?(?=\/\/ â• â• â• â•  NAV â• â• â• â• )/, "// â• â• â• â•  3D Hero Background â• â• â• â• \n" + finalThreeCode + "\n");
    
    // If the above replace didn't work because of characters, we'll try something else
    
    fs.writeFileSync('C:/Users/kpava/Downloads/PlateVision_v12_FIXED (3)/PlateVision_v12_FIXED/server/public/index.html', targetReplaced);
    console.log("Successfully patched index.html");
} else {
    console.log("Could not find THREE SCENE in origHtml");
}
