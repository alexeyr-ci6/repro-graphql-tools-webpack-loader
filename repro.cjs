const fs = require('node:fs');

const loaders = [
  ['8.0.1', require('loader-801').default],
  ['8.1.0', require('loader-810').default],
];
const source = 'query Viewer { viewer { id } }';

fs.mkdirSync('output', { recursive: true });

for (const [version, loader] of loaders) {
  for (const esModule of [false, true]) {
    const code = loader.call({
      cacheable() {},
      query: {
        esModule,
        importHelpers: true,
        noDescription: true,
        noEmptyNodes: true,
        noLoc: true,
      },
    }, source);

    const file = `output/${version}-${esModule ? 'esm' : 'commonjs'}.js`;
    fs.writeFileSync(file, code);
    console.log({
      file,
      buildsNamedDocuments: code.includes('$gqlOneQuery'),
      bytes: Buffer.byteLength(code),
    });
  }
}
