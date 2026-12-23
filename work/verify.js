const fs = require('fs');
const babel = require('@babel/core');

function moduleIds(file) {
  const code = fs.readFileSync(file, 'utf8');
  const ast = babel.parseSync(code, { sourceType: 'script', compact: false });
  const ids = new Set();
  // find ObjectExpression passed to push([[chunk], {...}])
  babel.traverse(ast, {
    ObjectExpression(path) {
      for (const p of path.node.properties) {
        if (p.key && (p.key.type === 'NumericLiteral' || p.key.type === 'StringLiteral')) {
          ids.add(String(p.key.value));
        }
      }
    },
  });
  return { ast, ids, code };
}

const orig = moduleIds('/workspace/460bd9e6c204e3e54f5c.index.js');
const deob = moduleIds('/workspace/deobfuscated/index.deobf.js');
console.log('orig modules:', orig.ids.size);
console.log('deob modules:', deob.ids.size);
const missing = [...orig.ids].filter((x) => !deob.ids.has(x));
const extra = [...deob.ids].filter((x) => !orig.ids.has(x));
console.log('missing in deob:', missing.length, missing.slice(0, 20));
console.log('extra in deob:', extra.length, extra.slice(0, 20));

// syntax validity
try { new Function(fs.readFileSync('/workspace/deobfuscated/index.deobf.js','utf8')); console.log('SYNTAX OK'); }
catch (e) { console.log('SYNTAX FAIL:', e.message); }
