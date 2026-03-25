const fs = require('fs');
const origHtml = fs.readFileSync('C:/Users/kpava/Downloads/plate_vision_3d_hero (1).html', 'utf8');
let targetHtml = fs.readFileSync('C:/Users/kpava/Downloads/PlateVision_v12_FIXED (3)/PlateVision_v12_FIXED/server/public/index.html', 'utf8');
const sIdx = origHtml.indexOf('// -- THREE SCENE --');
const eIdx = origHtml.lastIndexOf('</script>');
if (sIdx !== -1 && eIdx !== -1) {
    let threeCode = origHtml.substring(sIdx, eIdx);
    threeCode = threeCode.replace(/document\.getElementById\('c'\)/, "document.getElementById('heroCanvas')");
    const heroCode = '// ---- 3D Hero Background ----\nlet heroInited=false;\nfunction initHero3D(){\n  if(heroInited)return;\n  heroInited=true;\n' + threeCode + '\n}\n\n';
    const tsIdx = targetHtml.indexOf('// ---- 3D Hero Background ----');
    const teIdx = targetHtml.indexOf('// ---- NAV ----');
    if (tsIdx !== -1 && teIdx !== -1) {
        targetHtml = targetHtml.substring(0, tsIdx) + heroCode + targetHtml.substring(teIdx);
        fs.writeFileSync('C:/Users/kpava/Downloads/PlateVision_v12_FIXED (3)/PlateVision_v12_FIXED/server/public/index.html', targetHtml, 'utf8');
        console.log('Successfully patched index.html with original 3D hero code!');
    } else {
        console.log('Could not find boundaries in index.html to patch.');
    }
} else {
    console.log('Could not find boundaries in the original file.');
}
