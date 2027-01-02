import { minify } from '../../src/htmlminifier.js';
import assert from 'node:assert/strict';

const vector = process.argv[2];
const size = 65536;
const spaces = ' '.repeat(size);
let input;
let expected;
let options = {};
switch (vector) {
  case 'srcset':
    input = `<img srcset="a${spaces}b">`;
    expected = input;
    break;
  case 'style':
    input = `<p style="color:red${spaces};">x</p>`;
    expected = '<p style="color:red;">x</p>';
    break;
  case 'script-type':
    input = `<script type="text/javascript${spaces};charset=UTF-8">x</script>`;
    expected = '<script type="text/javascript;charset=UTF-8">x</script>';
    break;
  case 'viewport':
    input = `<meta name="viewport" content="${'1'.repeat(size)}">`;
    expected = input;
    break;
  case 'non-breaking-space':
    input = `<p>${'\u00a0'.repeat(size)} </p>`;
    expected = `<p>${'\u00a0'.repeat(size)}</p>`;
    options = { collapseWhitespace: true };
    break;
  default:
    throw new Error('Unknown regression vector');
}
const output = await minify(input, options);
assert.ok(output === expected, `Unexpected output for ${vector}: length ${output.length}, expected ${expected.length}`);
console.log(JSON.stringify({ vector, outputMatches: true, inputLength: size }));
