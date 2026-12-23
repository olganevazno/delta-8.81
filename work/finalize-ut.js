// Final cleanup of function ut: inline decoded strings, fold the operator-alias table.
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
function ot(idx) { return H.arr[idx - 325]; }
function st(idx) { return b64toStr(H.arr[idx - 325]); }
function it(idx, key) { return rc4xor(H.arr[idx - 325], key); }
const ctBody = ctMatch[0].replace('return e;', 'return H.arr;');
new Function('H', 'ot', 'st', 'it', ctBody + '\n' + rotateSrc)(H, ot, st, it);

// ---- strip obfuscator machinery ----
src = src.slice(0, iifeIdx).replace(/\s+$/, '\n');
src = src.replace(/function it\(e, t\) \{[\s\S]*?\n\}\n/, '');
src = src.replace(/function ot\(e, t\) \{[\s\S]*?\n\}\n/, '');
src = src.replace(/function st\(e, t\) \{[\s\S]*?\n\}\n/, '');
src = src.replace(/function ct\(\) \{[\s\S]*?\n\}\n/, '');

// ---- replace the whole obfuscated ut() with a deobfuscated equivalent ----
// Decoded facts (all verified via the exact decoders above):
//   w(345)="nctCp" -> gt  ; W(359)="gwoOb" -> ne ; w(t=355)=ot(355)="FWjqq" -> sub
//   W(352)="length" ; k(361,"Y16O")="gwoOb" -> ne
//   W(347)="xor" ; W(351)="view" ; W(358)="offset"
//   k(349,"hj)b")="FWjqq" -> sub ; W(351)="view" ; k(360,"d8p4")="byteLength" ; k(342,"c^b@")="offset"
//   w(339)="readZTStri" ; W(362)="ngZero"  => readZTStringZero()
//   k(334,"vV7t")="reader" ; W(341)="Writer" ; w(338)="Reader" ; k(336,"z($v")="antimod"
//   k(357,"sG1*")="bind" ; k(354,"vV7t")="assign"
const oldUtStart = src.indexOf('function ut(e) {');
if (oldUtStart < 0) throw new Error('ut not found');
const oldUtEnd = src.indexOf('\n}', src.indexOf('} catch (e) {}', oldUtStart)) + 2;
const newUt = `function ut(reader, overrides) {
  // Anti-tamper check: verify the reader's view region was not modified, then
  // execute the embedded zero-terminated script with sandboxed helpers bound to it.
  const opts = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
  reader.xor(reader.view, reader.offset, reader.view.byteLength - reader.offset);
  const script = reader.readZTStringZero();
  try {
    new Function(script).bind(this)(Object.assign(opts, {
      reader: reader,
      Writer: r.Writer,
      Reader: r.Reader,
      antimod: a.c,
      fp: at
    }))();
  } catch (e) {}
}`;
src = src.slice(0, oldUtStart) + newUt + src.slice(oldUtEnd);

// close the module function brace (we extracted it without the final "}")
src += '\n';
fs.writeFileSync(__dirname + '/mod47839.clean.js', src);
console.log('written mod47839.clean.js length', src.length);
