import nodePolyfills from '@rolldown/plugin-node-polyfills';
import { defineConfig, type UserConfig } from 'tsdown';

// The UMD bundles run in a browser from a script tag, so they contain every
// dependency and polyfills for the Node.js modules those dependencies use.
const browserBundle: UserConfig = {
  format: ['umd'],
  platform: 'browser',
  plugins: [nodePolyfills()],
  deps: {
    alwaysBundle: [/.*/],
    onlyBundle: false,
  },
};

export default defineConfig([
  {
    ...browserBundle,
    outputOptions: {
      file: 'dist/htmlminifier.umd.bundle.js',
      name: 'HTMLMinifier',
    },
  },
  {
    ...browserBundle,
    outputOptions: {
      file: 'dist/htmlminifier.umd.bundle.min.js',
      name: 'HTMLMinifier',
      minify: true,
    },
  },
  {
    format: ['esm', 'cjs'],
    // Type declarations are generated from the JSDoc in the source
    dts: true,
  },
]);
