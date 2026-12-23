// Deobfuscate module 47839: inline all decoded strings, remove string-array machinery.
const fs = require('fs');

let src = fs.readFileSync(__dirname + '/mod47839.js', 'utf8');

// ---- decoder runtime (verified against checksum 151521) ----
function b64toStr(e) {
  for (var t, n, r = "", a = "", i = 0, o = 0; n = e.charAt(o++); ~n && (t = i % 4 ? 64 * t + n : n, i++ % 4) ? r += String.fromCharCode(255 & t >> (-2 * i & 6)) : 0)
    n = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=".indexOf(n);
  for (var s = 0, c = r.length; s < c; s++) a += "%" + ("00" + r.charCodeAt(s).toString(16)).slice(-2);
  return decodeURIComponent(a);
}
function rc4xor(e, t) {
  var n, r, a = [], i = 0, o = "";
  e = b64toStr(e);
  for (r = 0; r < 256; r++) a[r] = r;
  for (r = 0; r < 256; r++) i = (i + a[r] + t.charCodeAt(r % t.length)) % 256, n = a[r], a[r] = a[i], a[i] = n;
  r = 0, i = 0;
  for (var s = 0; s < e.length; s++) i = (i + a[r = (r + 1) % 256]) % 256, n = a[r], a[r] = a[i], a[i] = n, o += String.fromCharCode(e.charCodeAt(s) ^ a[(a[r] + a[i]) % 256]);
  return o;
}
const ctMatch = src.match(/function ct\(\) \{[\s\S]*?\n\}\n/);
const lit = ctMatch[0].match(/var e = (\[[\s\S]*?\]);/)[1];
const iifeIdx = src.lastIndexOf('!function(e) {');
const rotateSrc = src.slice(iifeIdx, src.lastIndexOf('}(ct);') + 6);
const H = { arr: eval(lit) };
function ot(idx) { const v = H.arr[idx - 325]; return v === undefined ? null : v; }
function st(idx) { const v = H.arr[idx - 325]; return v === undefined ? null : b64toStr(v); }
function it(idx, key) { const v = H.arr[idx - 325]; return v === undefined ? null : rc4xor(v, key); }
const ctBody = ctMatch[0].replace('return e;', 'return H.arr;');
new Function('H', 'ot', 'st', 'it', ctBody + '\n' + rotateSrc)(H, ot, st, it);
// H.arr is now in final rotated order

// ---- strip the obfuscator tail from source ----
src = src.slice(0, iifeIdx).replace(/\s+$/, '\n');            // remove rotate IIFE
src = src.replace(/function it\(e, t\) \{[\s\S]*?\n\}\n/, ''); // remove rc4 decoder
src = src.replace(/function ot\(e, t\) \{[\s\S]*?\n\}\n/, ''); // remove plain decoder
src = src.replace(/function st\(e, t\) \{[\s\S]*?\n\}\n/, ''); // remove b64 decoder
src = src.replace(/function ct\(\) \{[\s\S]*?\n\}\n/, '');     // remove string array

// ---- replace decoder calls with literals (handles direct + aliased names) ----
const str = (v) => JSON.stringify(v);

// collect local aliases ONLY inside function ut (module-wide names like i/r collide with legit code)
const aliasRC4 = new Set(), aliasB64 = new Set(), aliasPlain = new Set();
const utStart = src.indexOf('function ut(e) {');
const utBody = utStart >= 0 ? src.slice(utStart) : '';
for (const m of utBody.matchAll(/([A-Za-z_$][\w$]*)\s*=\s*it\b/g)) aliasRC4.add(m[1]);
for (const m of utBody.matchAll(/([A-Za-z_$][\w$]*)\s*=\s*st\b/g)) aliasB64.add(m[1]);
for (const m of utBody.matchAll(/([A-Za-z_$][\w$]*)\s*=\s*ot\b/g)) aliasPlain.add(m[1]);
aliasRC4.add('it'); aliasB64.add('st'); aliasPlain.add('ot');
console.log('rc4 aliases:', [...aliasRC4], 'b64:', [...aliasB64], 'plain:', [...aliasPlain]);

let count = 0;
const esc = (a) => [...a].map(x => x.replace(/\$/g, '\\$')).join('|');

// Resolve variable-held keys/indices: build an env of simple `var NAME = <literal>` declarations.
function buildEnv() {
  const env = {};
  for (const m of src.matchAll(/\b([A-Za-z_$][\w$]*) = ("(?:[^"\\]|\\.)*"|\d+)\b/g)) {
    if (!(m[1] in env)) env[m[1] = m[1]] = m[2];
  }
  return env;
}
let ENV = buildEnv();
const resolveNum = (s) => (/^\d+$/.test(s) ? +s : (ENV[s] !== undefined && /^\d+$/.test(ENV[s]) ? +ENV[s] : null));
const resolveStr = (s) => {
  if (/^"/.test(s)) return JSON.parse(s);
  if (ENV[s] !== undefined && /^"/.test(ENV[s])) return JSON.parse(ENV[s]);
  return null;
};

// iterative passes (env entries may reference each other)
for (let pass = 0; pass < 4; pass++) {
  ENV = buildEnv();
  const before = src;
  // rc4: name(NUM_OR_VAR, "key"_OR_VAR)
  src = src.replace(new RegExp('\\b(?:' + esc(aliasRC4) + ')\\(\\s*([\\w$]+)\\s*,\\s*("[^"]*"|[\\w$]+)\\s*\\)', 'g'),
    (mm, i, k) => { const ii = resolveNum(i), kk = resolveStr(k);
      if (ii === null || kk === null) return mm; const rv = it(ii, kk); if (rv === null) return mm; count++; return str(rv); });
  // b64: name(NUM_OR_VAR[, key])
  src = src.replace(new RegExp('\\b(?:' + esc(aliasB64) + ')\\(\\s*([\\w$]+)\\s*(?:,\\s*"[^"]*")?\\s*\\)', 'g'),
    (mm, i) => { const ii = resolveNum(i); if (ii === null) return mm; const rv = st(ii); if (rv === null) return mm; count++; return str(rv); });
  // plain: name(NUM_OR_VAR[, key])
  src = src.replace(new RegExp('\\b(?:' + esc(aliasPlain) + ')\\(\\s*([\\w$]+)\\s*(?:,\\s*"[^"]*")?\\s*\\)', 'g'),
    (mm, i) => { const ii = resolveNum(i); if (ii === null) return mm; const rv = ot(ii); if (rv === null) return mm; count++; return str(rv); });
  if (src === before) break;
}
console.log('decoder calls replaced:', count);

// remove now-dead alias declarations inside ut(): `, W = st`, `k = it,` etc. handled later by babel dead-code

// ---- simplify the alias tables inside ut() ----
// b[w(345)] = function(e,t){return e>t} etc. -> handled by prettier/babel afterwards; keep semantics.
fs.writeFileSync(__dirname + '/mod47839.step1.js', src);
console.log('written mod47839.step1.js, length', src.length);
