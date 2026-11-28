// SPDX-License-Identifier: GPL-3.0-only
// Real generated WASM + the sample page's JSON routing + its browser Worker.
// Native WebView APIs and device lifetime still require device verification.
import assert from 'node:assert/strict';
import { after, test } from 'node:test';
import { Worker as NodeWorker } from 'node:worker_threads';
import { readFile } from 'node:fs/promises';

const endpoint = new URL('../../examples/mobile-wasm/dist/native-decoder.js', import.meta.url);
const outstanding = new Map();
const workers = [];
let nextId = 0;
let readyResolve, readyReject;
const ready = new Promise((resolve, reject) => { readyResolve = resolve; readyReject = reject; });
const port = {
  postMessage(text) {
    const message = JSON.parse(text);
    if (message.event === 'ready') readyResolve(message);
    if (message.event === 'error') readyReject(new Error(message.error.message));
    const request = outstanding.get(message.id);
    if (request) { outstanding.delete(message.id); clearTimeout(request.timer); request.resolve(message); }
  },
};
class BrowserWorker {
  constructor(entry) {
    this.worker = new NodeWorker(new URL('./helpers/browser-worker.mjs', import.meta.url), { workerData: { entry: entry.href } });
    this.worker.on('message', data => this.onmessage?.({ data }));
    this.worker.on('error', error => { readyReject(error); this.onerror?.(error); });
    workers.push(this.worker);
  }
  postMessage(data) { this.worker.postMessage(data); }
  terminate() { return this.worker.terminate(); }
}
globalThis.Worker = BrowserWorker;
globalThis.window = { webft8Native: port, addEventListener() {} };
await import(endpoint.href);
const startupTimeout = setTimeout(() => readyReject(new Error('Endpoint did not become ready')), 30_000);
const hello = await ready.finally(() => clearTimeout(startupTimeout));

function request(args, iosEntry = false) {
  const id = `reference-${++nextId}`;
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => { outstanding.delete(id); reject(new Error(`No reply for ${id}`)); }, 30_000);
    outstanding.set(id, { resolve, timer });
    const text = JSON.stringify({ id, ...args });
    if (iosEntry) window.webft8Decoder.receive(text);
    else port.onmessage({ data: text });
  });
}
after(async () => {
  for (const pending of outstanding.values()) clearTimeout(pending.timer);
  await Promise.all(workers.map(worker => worker.terminate()));
  delete globalThis.window;
  delete globalThis.Worker;
});

const wasm = await import(new URL('../../examples/mobile-wasm/dist/ft8_web.js', import.meta.url));
await wasm.default({ module_or_path: await readFile(new URL('../../examples/mobile-wasm/dist/ft8_web_bg.wasm', import.meta.url)) });
const wave = wasm.encode_ft8('CQ', 'K1ABC', 'FN42', 1500);
const pcm = Buffer.alloc(12_000 * 15 * 2);
for (let i = 0; i < wave.length; i++) pcm.writeInt16LE(Math.round(Math.max(-32768, Math.min(32767, wave[i] * 32767))), (6000 + i) * 2);
const audio = { op: 'decode', mode: 'FT8', format: 's16le', sampleRateHz: 12_000, channels: 1,
  slotStartUnixMs: 1_795_896_000_000, pcmBase64: pcm.toString('base64') };

test('endpoint advertises the reference protocol and initializes', async () => {
  assert.equal(hello.apiVersion, 1);
  assert.deepEqual(hello.modes, ['FT8']);
  const response = await request({ op: 'initialize' });
  assert.equal(response.ok, true);
  assert.equal(response.apiVersion, 1);
});
test('both native entry paths carry PCM through the real WASM and preserve UTC slot time', async () => {
  for (const iosEntry of [false, true]) {
    const response = await request(audio, iosEntry);
    assert.equal(response.ok, true, JSON.stringify(response));
    assert.equal(response.slotStartUnixMs, audio.slotStartUnixMs);
    assert.ok(response.messages.some(row => row.message === 'CQ K1ABC FN42'));
  }
});
test('overlapping requests get BUSY instead of an unbounded decoder queue', async () => {
  const first = request(audio);
  const second = request(audio);
  assert.equal((await second).error.code, 'BUSY');
  assert.equal((await first).ok, true);
});
test('unsupported formats, malformed PCM, oversize audio and invalid slot times fail explicitly', async () => {
  for (const [change, code] of [
    [{ sampleRateHz: 48_000 }, 'UNSUPPORTED_FORMAT'],
    [{ mode: 'FT4' }, 'UNSUPPORTED_FORMAT'],
    [{ pcmBase64: '!@#?' }, 'INVALID_AUDIO'],
    [{ pcmBase64: 'AAAA' }, 'INVALID_AUDIO'],
    [{ pcmBase64: Buffer.alloc(12_000 * 17 * 2 + 2).toString('base64') }, 'INVALID_AUDIO'],
    [{ slotStartUnixMs: -1 }, 'INVALID_SLOT'],
  ]) {
    const response = await request({ ...audio, ...change });
    assert.equal(response.ok, false);
    assert.equal(response.error.code, code);
  }
  assert.equal((await request({ op: 'arbitraryFunctionName' })).error.code, 'UNSUPPORTED_OPERATION');
});
test('disposal cancels the in-flight request and rejects later calls', async () => {
  const pending = request(audio);
  const disposed = await request({ op: 'dispose' });
  assert.equal(disposed.ok, true);
  assert.equal((await pending).error.code, 'CLOSED');
  assert.equal((await request(audio)).error.code, 'CLOSED');
});
