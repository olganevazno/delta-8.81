const fs = require('fs');
const code = fs.readFileSync('/workspace/deobfuscated/index.deobf.js', 'utf8');
const tests = {
  'hex idents _0x': (code.match(/_0x[0-9a-f]{4,}/gi) || []).length,
  atob: (code.match(/\batob\b/g) || []).length,
  fromCharCode: (code.match(/fromCharCode/g) || []).length,
  base36_markers: (code.match(/toString\(36\)|parseInt\([^)]{1,20}, ?36\)/g) || []).length,
  debugger_loop: (code.match(/while\s*\(\s*!!\[\]/g) || []).length,
  long_hex_strings: (code.match(/['"][0-9a-f]{16,}['"]/g) || []).length,
  rotate_array_fn: (code.match(/Array\.prototype\.push|rc4|rotator/i) || []).length,
};
for (const k in tests) console.log(k, tests[k]);

const idx = code.indexOf('47839');
console.log('--- around 47839 ---');
console.log(code.slice(idx, idx + 800));

// find the anti-cheat export ut / fingerprint markers
console.log('--- fingerprintjs markers ---');
console.log((code.match(/fp_v4|visitorId|FingerprintJS|components/gi) || []).slice(0, 10).join(','));
console.log('ut export occurrences:', (code.match(/\but:/g) || []).length);
