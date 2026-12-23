const { webcrack } = require('webcrack');
const fs = require('fs');
(async () => {
  const code = fs.readFileSync('460bd9e6c204e3e54f5c.index.js', 'utf8');
  let result;
  try {
    result = await webcrack(code, { deobfuscate: true, mangle: true });
    console.log('full ok');
  } catch (e) {
    console.log('full failed:', e.message.slice(0,120));
    try {
      result = await webcrack(code, { deobfuscate: false, mangle: true });
      console.log('transform-only ok');
    } catch (e2) {
      console.log('transform failed too:', e2.message.slice(0,120));
      result = await webcrack(code, { transform: false, deobfuscate: false, mangle: false });
      console.log('parse-only ok');
    }
  }
  fs.mkdirSync('deobfuscated', { recursive: true });
  fs.writeFileSync('deobfuscated/index.deobf.js', result.code);
})().catch(e => { console.error("FATAL", e.stack.slice(0,500)); process.exit(1); });
