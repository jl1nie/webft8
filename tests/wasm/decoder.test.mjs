// SPDX-License-Identifier: GPL-3.0-only
// Exercise the generated JS/WASM pair, including its callbacks, in Node.
// Build first: wasm-pack build --target web --release ft8-web
// Run: node --test tests/wasm/decoder.test.mjs
// WASM_PKG_DIR=docs selects the committed bundle for before/after checks.

import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = fileURLToPath(new URL('../..', import.meta.url));
const pkg = resolve(root, process.env.WASM_PKG_DIR || 'ft8-web/pkg');
const decoder = await import(pathToFileURL(resolve(pkg, 'ft8_web.js')).href);
await decoder.default({ module_or_path: await readFile(resolve(pkg, 'ft8_web_bg.wasm')) });

const rate = 12_000;
const cq = 'CQ K1ABC FN42';

function slot(wave, seconds, offsetSeconds = 0.5) {
  const audio = new Float32Array(rate * seconds);
  const offset = Math.round(rate * offsetSeconds);
  assert.ok(wave.length + offset <= audio.length, 'waveform fits the receive slot');
  audio.set(wave, offset);
  return audio;
}

function plain(row) {
  try {
    const result = {
      message: row.message,
      freq_hz: row.freq_hz,
      dt_sec: row.dt_sec,
      snr_db: row.snr_db,
      hard_errors: row.hard_errors,
      pass: row.pass,
    };
    for (const field of ['freq_hz', 'dt_sec', 'snr_db', 'hard_errors', 'pass']) {
      assert.ok(Number.isFinite(result[field]), `${field} is finite`);
    }
    return result;
  } finally {
    row.free();
  }
}

function hasMessage(rows, message = cq) {
  assert.ok(rows.some(row => row.message === message), JSON.stringify(rows));
}

test('FT8 PCM16 and Float32 encode/decode keep the browser result contract', () => {
  const audio = slot(decoder.encode_ft8('CQ', 'K1ABC', 'FN42', 1500), 15);
  const i16 = Int16Array.from(audio, value => Math.max(-32768, Math.min(32767, value * 32767)));
  hasMessage(decoder.decode_wav(i16, 1, rate).map(plain));
  hasMessage(decoder.decode_wav_f32(audio, 1, rate).map(plain));
});

test('FT8 phase callbacks match final rows and phase 2 suppresses phase 1 rows', () => {
  const audio = slot(decoder.encode_ft8('CQ', 'K1ABC', 'FN42', 1500), 15);
  const streamed = [];
  const first = decoder.decode_phase1_streaming_f32(audio, rate, row => streamed.push(plain(row))).map(plain);
  hasMessage(first);
  assert.deepEqual(streamed, first);
  const later = [];
  const second = decoder.decode_phase2_streaming_f32(2, row => later.push(plain(row))).map(plain);
  assert.deepEqual(later, second);
  assert.ok(second.every(row => !first.some(previous => previous.message === row.message)));
});

test('FT4 encode/decode through the generated WASM', () => {
  const audio = slot(decoder.encode_ft4('CQ', 'K1ABC', 'FN42', 1500), 7.5, 0.3);
  hasMessage(decoder.decode_ft4_wav_f32(audio, 1, rate).map(plain));
});

test('FST4-15 encode/decode through the generated WASM', () => {
  const audio = slot(decoder.encode_fst4('CQ', 'K1ABC', 'FN42', 1500, 0), 15);
  hasMessage(decoder.decode_fst4_wav_f32(audio, 0, 1, rate).map(plain));
});

test('WSPR encode/decode also exercises wasm32 clock handling', () => {
  const audio = slot(decoder.encode_wspr('K1ABC', 'FN42', 37, 1500), 120, 1);
  hasMessage(decoder.decode_wspr_wav_f32(audio, rate).map(plain), 'K1ABC FN42 37');
});

test('Q65-30A encode/decode through the generated WASM', () => {
  const audio = slot(decoder.encode_q65('CQ', 'K1ABC', 'FN42', 1500, 0), 30, 1);
  hasMessage(decoder.decode_q65_wav_f32(audio, 0, rate).map(plain));
});
