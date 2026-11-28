// SPDX-License-Identifier: GPL-3.0-only
// Package a matching, content-addressed JS/WASM snapshot for GitHub Pages.
import { createHash } from 'node:crypto';
import { readFile, writeFile, mkdir, cp, readdir } from 'node:fs/promises';

const example = new URL('./', import.meta.url);
const dist = new URL('dist/', example);
const files = (await readdir(dist)).filter(name => name !== 'manifest.json').sort();
const hash = createHash('sha256');
for (const name of files) {
  const data = await readFile(new URL(name, dist));
  hash.update(`${name}\0${data.length}\0`);
  hash.update(data);
}
const buildId = hash.digest('hex');
const digest = async name => createHash('sha256').update(await readFile(new URL(name, dist))).digest('hex');
const cargo = await readFile(new URL('../../Cargo.toml', example), 'utf8');
const coreVersion = cargo.match(/mfsk-core\s*=\s*\{[^}]*version\s*=\s*"([^"]+)"/)?.[1];
if (!coreVersion) throw new Error('Expected a versioned mfsk-core dependency');
const manifest = {
  apiVersion: 1, modes: ['FT8'], operations: ['initialize', 'encode', 'decode', 'dispose'],
  buildId, mfskCoreVersion: coreVersion, license: 'GPL-3.0-only',
  wasmSha256: await digest('ft8_web_bg.wasm'), jsSha256: await digest('ft8_web.js'),
  sourceRepository: 'https://github.com/jl1nie/webft8',
  mfskCoreSource: `https://github.com/jl1nie/mfsk-core/tree/v${coreVersion}`,
  endpoint: './native-decoder.html',
};
const json = value => `${JSON.stringify(value, null, 2)}\n`;
await writeFile(new URL('manifest.json', dist), json(manifest));

if (process.argv.includes('--pages')) {
  const pages = new URL('../../docs/mobile-wasm/', example);
  const directory = `v1-${buildId.slice(0, 16)}`;
  await mkdir(pages, { recursive: true });
  await cp(dist, new URL(`${directory}/`, pages), { recursive: true });
  const endpoint = `./${directory}/native-decoder.html`;
  const endpointURL = `https://jl1nie.github.io/webft8/mobile-wasm/${directory}/native-decoder.html`;
  await writeFile(new URL('index.json', pages), json({ ...manifest, endpoint, endpointURL }));
  console.log(`Pages snapshot prepared: ${endpointURL}`);
}
