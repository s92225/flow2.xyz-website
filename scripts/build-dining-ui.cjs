const { build } = require('esbuild');
const { readFileSync, readdirSync, writeFileSync } = require('node:fs');
const path = require('node:path');

const project = path.resolve(__dirname, '..');

function packageFolder(file) {
  const parts = file.split('/');
  const start = parts.lastIndexOf('node_modules') + 1;
  if (!start) return null;
  return parts.slice(0, start + (parts[start].startsWith('@') ? 2 : 1)).join('/');
}

async function bundleDiningAssistant() {
  const result = await build({
    absWorkingDir: project,
    entryPoints: ['src/dining-assistant-ui.jsx'],
    outfile: 'site/assets/dining-assistant-ui.bundle.js',
    bundle: true,
    minify: true,
    format: 'esm',
    jsx: 'automatic',
    target: ['es2022'],
    legalComments: 'eof',
    metafile: true,
    write: false,
  });
  const [{ inputs }] = Object.values(result.metafile.outputs);
  const dependencies = new Set(Object.entries(inputs).filter(([, file]) => file.bytesInOutput > 0).map(([file]) => packageFolder(file)).filter(Boolean));
  const licenseNotices = [];
  for (const folder of [...dependencies].sort()) {
    for (const file of readdirSync(path.join(project, folder)).filter(file => /^licen[cs]e(?:\.|$)/i.test(file))) {
      const license = readFileSync(path.join(project, folder, file), 'utf8').trim();
      licenseNotices.push(folder.split('node_modules/').at(-1) + ':\n' + license);
    }
  }
  const output = result.outputFiles[0];
  const notices = licenseNotices.join('\n\n').replaceAll('*/', '* /');
  writeFileSync(output.path, output.text + '\n/*! Third-party licenses\n' + notices + '\n*/\n');
}

bundleDiningAssistant().catch(error => { console.error(error); process.exitCode = 1; });
