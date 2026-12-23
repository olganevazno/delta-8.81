// Rebuild mod47839.clean.js from the syntax-valid mod47839f.js:
//  - strip obfuscator tail (rotate IIFE) and decoder functions/string array
//  - replace obfuscated ut() with decoded, readable equivalent
//  - rename export target to `ut` so n.d(t,{a:()=>ut}) resolves
const fs = require('fs');
const parser = require('@babel/parser');

let src = fs.readFileSync(__dirname + '/mod47839f.js', 'utf8').trim();

// locate the tail rotate IIFE: "!function(e) {" ... "}(ct);"
const iifeIdx = src.lastIndexOf('!function(e) {');
if (iifeIdx < 0) throw new Error('rotate IIFE not found');
src = src.slice(0, iifeIdx).replace(/\s+$/, '\n');

// remove decoder machinery functions using brace-balanced scanning
function stripFn(source, name) {
  let idx = source.indexOf('function ' + name + '(');
  while (idx >= 0) {
    const open = source.indexOf('{', idx);
    let depth = 0, i = open;
    for (; i < source.length; i++) {
      if (source[i] === '{') depth++;
      else if (source[i] === '}') { depth--; if (depth === 0) break; }
    }
    // only remove if it's a top-level-ish short decoder (contains no legit module code markers)
    const body = source.slice(idx, i + 1);
    if (body.length < 4000 && !body.includes('hashComponents')) {
      source = source.slice(0, idx) + source.slice(i + 1).replace(/^\n/, '');
      console.log('removed function', name, '(len', body.length + ')');
      idx = source.indexOf('function ' + name + '(');
    } else {
      console.log('kept function', name, '(looks legit, len', body.length + ')');
      break;
    }
  }
  return source;
}
for (const name of ['it', 'ot', 'st', 'ct']) src = stripFn(src, name);

// find ut function start
const utStart = src.indexOf('function ut(');
if (utStart < 0) throw new Error('ut not found');

// balance-brace end
let depth = 0, i = src.indexOf('{', utStart), end = -1;
for (; i < src.length; i++) {
  if (src[i] === '{') depth++;
  else if (src[i] === '}') { depth--; if (depth === 0) { end = i + 1; break; } }
}
if (end < 0) throw new Error('unbalanced braces in ut');
console.log('old ut snippet:', JSON.stringify(src.slice(utStart, utStart + 60)));

const newUt = `function ut(reader, overrides) {
  // Anti-tamper check: XOR-decrypt the embedded payload region, then execute the
  // zero-terminated script with sandboxed helpers bound to it.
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

src = src.slice(0, utStart) + newUt + src.slice(end);

// ensure module closes with "}"
if (!src.trimEnd().endsWith('}')) src += '\n}\n';

// export alias fix: n.d(t,{a:()=>X}) -> point to ut
const dMatch = src.match(/n\.d\(t,\s*\{\s*a:\s*\(\)\s*=>\s*([A-Za-z_$][\w$]*)/);
if (dMatch && dMatch[1] !== 'ut') {
  src = src.replace(dMatch[0], dMatch[0].replace(dMatch[1], 'ut'));
  console.log('export renamed', dMatch[1], '-> ut');
}

// validate parse as function expression
try {
  parser.parse('(' + src.replace(/^47839/, 'function _m') + ')', { sourceType: 'script' });
  console.log('PARSE OK');
} catch (e) {
  console.error('PARSE FAIL:', e.message);
  process.exit(1);
}

fs.writeFileSync(__dirname + '/mod47839.clean.js', src);
console.log('written mod47839.clean.js, length', src.length);
