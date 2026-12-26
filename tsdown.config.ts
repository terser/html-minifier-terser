import nodePolyfills from '@rolldown/plugin-node-polyfills';
import { defineConfig, type UserConfig } from 'tsdown';

// The browser bundles run without a bundler, from a script tag or a module
// import, so they contain every dependency and polyfills for the Node.js
// modules those dependencies use.
const browserBundle: UserConfig = {
  platform: 'browser',
  dts: false,
  plugins: [nodePolyfills()],
  deps: {
    alwaysBundle: [/.*/],
    onlyBundle: false,
  },
};

export default defineConfig([
  {
    ...browserBundle,
    format: ['umd'],
    outputOptions: {
      file: 'dist/htmlminifier.umd.bundle.js',
      name: 'HTMLMinifier',
    },
  },
  {
    ...browserBundle,
    format: ['umd'],
    outputOptions: {
      file: 'dist/htmlminifier.umd.bundle.min.js',
      name: 'HTMLMinifier',
      minify: true,
    },
  },
  {
    ...browserBundle,
    format: ['esm'],
    outputOptions: {
      file: 'dist/htmlminifier.esm.bundle.js',
    },
  },
  {
    format: ['esm', 'cjs'],
    // Type declarations are generated from the JSDoc in the source
    dts: true,
  },
]);
