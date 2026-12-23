const { webcrack } = require('webcrack');
const fs = require('fs');
(async () => {
  const code = fs.readFileSync('460bd9e6c204e3e54f5c.index.js', 'utf8');
  const result = await webcrack(code, { deobfuscate: true, mangle: true });
  fs.mkdirSync('deobfuscated', { recursive: true });
  fs.writeFileSync('deobfuscated/index.deobf.js', result.code);
})().catch(e => { console.error("ERR", e.message.slice(0,300)); process.exit(1); });
