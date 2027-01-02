import { test, expect } from 'vitest';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { minify } from '../src/htmlminifier.js';

test('attribute normalization preserves delimiters, descriptors and non-breaking spaces', async () => {
  expect(await minify('<img srcset="a 1x, b 2x">')).toBe('<img srcset="a, b 2x">');
  expect(await minify('<img srcset="data:image/png;base64,AAAA 1x, b 2x">')).toBe(
    '<img srcset="data:image/png;base64,AAAA, b 2x">',
  );
  expect(await minify('<p style=" color:red ; ">x</p>')).toBe('<p style="color:red;">x</p>');
  expect(await minify('<script type=" text/javascript ; charset=UTF-8 ">x</script>')).toBe(
    '<script type="text/javascript;charset=UTF-8">x</script>',
  );
  expect(await minify('<meta name="viewport" content="width=device-width,initial-scale=1.00">')).toBe(
    '<meta name="viewport" content="width=device-width,initial-scale=1">',
  );
  expect(await minify('<p>\u00a0   x   \u00a0</p>', { collapseWhitespace: true })).toBe('<p>\u00a0 x \u00a0</p>');
});

for (const vector of ['srcset', 'style', 'script-type', 'viewport', 'non-breaking-space']) {
  test(`bounded processing of long ${vector} attributes`, () => {
    const result = spawnSync(
      process.execPath,
      [
        '--max-old-space-size=128',
        fileURLToPath(new URL('./fixtures/attribute-performance.mjs', import.meta.url)),
        vector,
      ],
      { timeout: 5000, encoding: 'utf8', maxBuffer: 1024 * 1024 },
    );
    expect(result.error?.message).toBeUndefined();
    expect(result.signal).toBeNull();
    expect(result.status, result.stderr).toBe(0);
    expect(JSON.parse(result.stdout)).toEqual({ vector, outputMatches: true, inputLength: 65536 });
  }, 10000);
}
