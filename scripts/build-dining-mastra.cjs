'use strict';

const { buildSync } = require('esbuild');
const { resolve } = require('node:path');

if (!process.argv[2]) throw Error('Provide a private bundle output path');
buildSync({
  absWorkingDir: resolve(__dirname,'..'),
  entryPoints: ['server/dining-mastra.cjs'],
  outfile: resolve(process.argv[2]),
  bundle: true,
  format: 'cjs',
  platform: 'node',
  target: 'node24',
  external: ['./dining-rag.cjs','./dining-index.cjs','../site/assets/dining-knowledge.js'],
});
