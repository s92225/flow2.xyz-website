import {fileURLToPath} from 'node:url';
const output = fileURLToPath(new URL('../../site/demo/aurelle', import.meta.url));
export default {
  base: '/demo/aurelle/',
  publicDir: output,
  build: { outDir: output, emptyOutDir: false, copyPublicDir: false, assetsDir: 'bundle', target: 'es2022', chunkSizeWarningLimit: 800 },
};
