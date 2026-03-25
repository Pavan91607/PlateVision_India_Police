const fs = require('fs');
const origHtml = fs.readFileSync('C:/Users/kpava/Downloads/plate_vision_3d_hero (1).html', 'utf8');
let targetHtml = fs.readFileSync('C:/Users/kpava/Downloads/PlateVision_v12_FIXED (3)/PlateVision_v12_FIXED/server/public/index.html', 'utf8');

const matchStart = origHtml.match(/THREE SCENE/);
const eIdx = origHtml.lastIndexOf('</script>');

if (matchStart && eIdx !== -1) {
    const sIdx = matchStart.index;
    // Walk back to find the //
    let actualStart = origHtml.lastIndexOf('//', sIdx);
    if(actualStart === -1) actualStart = sIdx;
    
    let threeCode = origHtml.substring(actualStart, eIdx);
    
    // The original canvas is c. Let's make sure it targets heroCanvas.
    threeCode = threeCode.replace(/document\.getElementById\('c'\)/g, "document.getElementById('heroCanvas')");
    
    const heroCode = '// ---- 3D Hero Background ----\nlet heroInited=false;\nfunction initHero3D(){\n  if(heroInited)return;\n  heroInited=true;\n' + threeCode + '\n}\n\n';
    
    const tsMatch = targetHtml.match(/\/\/[^\n]*3D Hero Background[^\n]*\n/);
    const teMatch = targetHtml.match(/\/\/[^\n]*NAV[^\n]*\n/);
    
    if (tsMatch && teMatch) {
        const tsIdx = tsMatch.index;
        const teIdx = teMatch.index;
        
        targetHtml = targetHtml.substring(0, tsIdx) + heroCode + targetHtml.substring(teIdx);
        fs.writeFileSync('C:/Users/kpava/Downloads/PlateVision_v12_FIXED (3)/PlateVision_v12_FIXED/server/public/index.html', targetHtml, 'utf8');
        console.log('Successfully patched index.html with original 3D hero code!');
    } else {
        console.log('Could not find boundaries in index.html to patch.');
    }
} else {
    console.log('Could not find boundaries in the original file.');
}
