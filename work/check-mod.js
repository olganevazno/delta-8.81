// Validate work/mod47839.clean.js as an object method and find its first syntax error
const fs = require('fs');
const src = fs.readFileSync('/workspace/work/mod47839.clean.js', 'utf8').trim();
const wrapped = '({' + src + '})';
try {
  new Function(wrapped);
  console.log('MODULE OK');
} catch (e) {
  console.log('MODULE FAIL:', e.message);
  // binary search: try prefixes to locate error line roughly
  const lines = src.split('\n');
  let lo = 1, hi = lines.length;
  // not reliable due to brace balance; just report total lines
  console.log('total module lines:', lines.length);
}
