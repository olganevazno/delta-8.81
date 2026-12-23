// Merge fully-deobfuscated module 47839 (work/mod47839.clean.js) into deobfuscated/index.deobf.js
const fs = require('fs');

const target = '/workspace/deobfuscated/index.deobf.js';
const lines = fs.readFileSync(target, 'utf8').split('\n');

const startIdx = lines.findIndex((l) => /^  47839\(p\d+/.test(l));
let endIdx = -1;
for (let i = startIdx + 1; i < lines.length; i++) {
  if (/^  \d+\(p\d+, ?p\d+, ?p\d+\) \{/.test(lines[i])) { endIdx = i; break; }
}
if (startIdx < 0 || endIdx < 0) { console.error('module bounds not found'); process.exit(1); }
console.log('replacing lines', startIdx + 1, '..', endIdx, '(exclusive)');

let modSrc = fs.readFileSync('/workspace/work/mod47839.clean.js', 'utf8');
const indented = modSrc.split('\n').map((l) => (l.length ? '  ' + l : l)).join('\n');

lines.splice(startIdx, endIdx - startIdx, indented);
fs.writeFileSync(target, lines.join('\n'), 'utf8');
console.log('merged OK, new line count:', lines.length);
