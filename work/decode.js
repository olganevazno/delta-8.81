const fs = require('fs');

// ---- reimplement the three decoders exactly as in the obfuscated module ----
function b64toStr(e) {
  for (var t, n, r = "", a = "", i = 0, o = 0; n = e.charAt(o++); ~n && (t = i % 4 ? 64 * t + n : n, i++ % 4) ? r += String.fromCharCode(255 & t >> (-2 * i & 6)) : 0)
    n = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=".indexOf(n);
  for (var s = 0, c = r.length; s < c; s++) a += "%" + ("00" + r.charCodeAt(s).toString(16)).slice(-2);
  return decodeURIComponent(a);
}
function rc4xor(e, t) { // it.StlHeD
  var n, r, a = [], i = 0, o = "";
  e = b64toStr(e);
  for (r = 0; r < 256; r++) a[r] = r;
  for (r = 0; r < 256; r++) i = (i + a[r] + t.charCodeAt(r % t.length)) % 256, n = a[r], a[r] = a[i], a[i] = n;
  r = 0, i = 0;
  for (var s = 0; s < e.length; s++) i = (i + a[r = (r + 1) % 256]) % 256, n = a[r], a[r] = a[i], a[i] = n, o += String.fromCharCode(e.charCodeAt(s) ^ a[(a[r] + a[i]) % 256]);
  return o;
}

let src = fs.readFileSync(__dirname + '/mod47839.js', 'utf8');
const ctMatch = src.match(/function ct\(\) \{[\s\S]*?\n\}\n/);
if (!ctMatch) throw new Error('ct not found');
const iifeIdx = src.lastIndexOf('!function(e) {');
const rotateSrc = src.slice(iifeIdx, src.lastIndexOf('}(ct);') + 6);

// live array holder so push/shift from the rotate loop mutate what decoders see
const H = { arr: null };
function ot(idx) { return H.arr[idx - 325]; }
function st(idx) { return b64toStr(H.arr[idx - 325]); }
function it(idx, key) { return rc4xor(H.arr[idx - 325], key); }

const ctBody = ctMatch[0].replace('return e;', 'return H.arr;');
const runner = new Function('H', 'ot', 'st', 'it', ctBody + '\n' + rotateSrc + '\nreturn H.arr;');
// initialize array by extracting the literal from ct body
const lit = ctMatch[0].match(/var e = (\[[\s\S]*?\]);/)[1];
H.arr = eval(lit);
const ARR = runner(H, ot, st, it);

module.exports = { ot, st, it, ARR, BASE: 325, H };
