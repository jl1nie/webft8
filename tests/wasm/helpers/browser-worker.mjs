// SPDX-License-Identifier: GPL-3.0-only
// Run the unmodified browser Worker in Node; all fetches must be local files.
import { parentPort, workerData } from 'node:worker_threads';
import { readFile } from 'node:fs/promises';

globalThis.self = { postMessage: message => parentPort.postMessage(message) };
globalThis.fetch = async input => {
  const url = new URL(input instanceof Request ? input.url : input);
  if (url.protocol !== 'file:') throw new Error(`Network fetch forbidden in this test: ${url.protocol}`);
  return new Response(await readFile(url), { headers: { 'Content-Type': 'application/wasm' } });
};
parentPort.on('message', data => self.onmessage?.({ data }));
await import(workerData.entry);
