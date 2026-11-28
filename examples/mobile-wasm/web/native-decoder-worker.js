// SPDX-License-Identifier: GPL-3.0-only
// Uses the same generated wasm-bindgen module as the PWA, without its GUI.
import init, { decode_wav } from './ft8_web.js';

const MAX_PCM_BYTES = 12_000 * 17 * 2;
let initializationError = null;
const initialized = init().then(() => {
  self.postMessage({ event: 'ready', apiVersion: 1, modes: ['FT8'] });
}).catch(error => {
  initializationError = error;
  self.postMessage({ event: 'error', error: { code: 'INITIALIZATION_FAILED', message: String(error.message || error) } });
});

function reject(code, message) {
  const error = new Error(message);
  error.code = code;
  throw error;
}

function pcm(request) {
  if (request.mode !== 'FT8' || request.sampleRateHz !== 12_000 || request.channels !== 1 || request.format !== 's16le') {
    reject('UNSUPPORTED_FORMAT', 'Reference endpoint accepts FT8, mono 12000 Hz signed PCM16 little endian');
  }
  if (!Number.isSafeInteger(request.slotStartUnixMs) || request.slotStartUnixMs < 0) {
    reject('INVALID_SLOT', 'slotStartUnixMs must be the capture slot start, in Unix milliseconds');
  }
  const base64 = request.pcmBase64;
  if (typeof base64 !== 'string' || base64.length > Math.ceil(MAX_PCM_BYTES / 3) * 4 || base64.length % 4 !== 0) {
    reject('INVALID_AUDIO', 'Invalid or oversized base64 PCM');
  }
  let bytes;
  try { bytes = atob(base64); } catch { reject('INVALID_AUDIO', 'Malformed base64 PCM'); }
  if (!bytes.length || bytes.length % 2 || bytes.length > MAX_PCM_BYTES) reject('INVALID_AUDIO', 'PCM must contain whole 16-bit samples, at most 17 seconds');
  const audio = new Int16Array(bytes.length / 2);
  for (let i = 0; i < audio.length; i++) {
    const value = bytes.charCodeAt(2 * i) | bytes.charCodeAt(2 * i + 1) << 8;
    audio[i] = value >= 0x8000 ? value - 0x10000 : value;
  }
  return audio;
}

self.onmessage = async ({ data: request }) => {
  try {
    await initialized;
    if (initializationError) reject('INITIALIZATION_FAILED', String(initializationError.message || initializationError));
    if (request.op === 'initialize') {
      self.postMessage({ id: request.id, ok: true, apiVersion: 1, modes: ['FT8'] });
      return;
    }
    if (request.op !== 'decode') reject('UNSUPPORTED_OPERATION', 'Only initialize and decode are supported by this worker');
    const rows = decode_wav(pcm(request), 1, 12_000); // Normal, single pass.
    const messages = rows.map(row => {
      try {
        return { message: row.message, freq_hz: row.freq_hz, dt_sec: row.dt_sec,
          snr_db: row.snr_db, hard_errors: row.hard_errors, pass: row.pass };
      } finally { row.free(); }
    });
    self.postMessage({ id: request.id, ok: true, slotStartUnixMs: request.slotStartUnixMs, messages });
  } catch (error) {
    self.postMessage({ id: request?.id ?? null, ok: false,
      error: { code: error.code || 'DECODE_FAILED', message: String(error.message || error) } });
  }
};
