# WebFT8 — FT8 in Your Browser

**[日本語版](README.jp.md)** | **[Open App](https://jl1nie.github.io/webft8/)** | **[Manual](docs/manual.en.md)** | **[Library reference](docs/LIBRARY.md)**

> Pure Rust FT8 decoder running as a WASM PWA.
> No install, no Java — just open and operate.

## Features

- **Multi-mode** — decodes FT8 / FT4 / FST4 / WSPR / Q65. **FT8 / FT4 / FST4 / Q65 support full QSO** (auto-sequence: IDLE → CALLING → REPORT → FINAL) — WSPR runs as a receive-only monitor (one-way beacon)
- **Sniper mode** — 500 Hz hardware BPF + adaptive equalizer for extreme weak-signal DX (FT8)
- **Pipelined decode** — Phase 1 results shown instantly, Phase 2 adds subtract signals
- **CAT control** — Yaesu / Icom PTT via Web Serial API or Bluetooth LE
- **Works everywhere** — PC, tablet, smartphone. Chrome, Edge, Safari
- **Offline-capable PWA** — install to home screen, works without network
- **WAV analysis / live recording** — drag & drop any WAV for offline decode, or record received audio live per-slot (Chrome/Edge)

## Quick Start

1. **[Open WebFT8](https://jl1nie.github.io/webft8/)**
2. Allow microphone access
3. Enter your callsign and grid in Settings (gear icon)
4. Select audio input/output → **Start Audio**
5. Connect radio via USB or BLE for CAT control (optional)

**Offline trial:** drag & drop a [test WAV](https://github.com/jl1nie/webft8/raw/main/ft8-bench/testdata/sim_busy_band.wav) onto the waterfall.

## Two Modes

| Mode | Purpose | Use case |
|------|---------|----------|
| **Scout** | Chat-style UI, tap to call | Casual CQ, portable, mobile |
| **Snipe** | DX hunting, target lock | DXpedition pileup, weak signal |

## Sniper Mode — The Differentiator

Standard FT8 apps (WSJT-X, JTDX) decode across a 3 kHz band. When a +40 dB station is present, the 16-bit ADC buries weak signals in quantization noise.

WebFT8's sniper mode uses the transceiver's **500 Hz hardware narrow filter** to physically remove strong interference *before* the ADC, then applies:

1. **Adaptive equalizer** — corrects BPF edge distortion using Costas pilot tones
2. **Successive interference cancellation** — 3-pass subtract with QSB gate
3. **A Priori decoding** — locks known callsign bits (up to 77-bit full lock)

## vs WSJT-X

| Feature | WSJT-X | WebFT8 |
|---------|--------|--------|
| Platform | Desktop (Java/Fortran) | **Browser (Rust/WASM)** |
| BPF integration | None | **500 Hz sniper mode** |
| Equalizer | None | **Costas Wiener adaptive EQ** |
| Parallelism | Serial | **Rayon par_iter (7.7x)** |
| Subtract | 4-pass | **3-pass + QSB gate** |
| Binary size | ~120 MB | **1.51 MB / 432 KB gzip (full PWA)** |

### Decode Comparison (15 crowd stations + weak target)

| Scenario | WSJT-X | WebFT8 |
|----------|--------|--------|
| crowd +5 dB, target −12 dB | 7 decoded | **16 decoded** |
| crowd +40 dB, target −14 dB (54 dB gap) | 0% | **100% with 500 Hz HW BPF** |
| BPF edge −18 dB, no AP | — | **100% (EQ)** |
| BPF edge −20 dB, EQ + AP | — | **100%** |
| Butterworth vs Elliptic 4-pole (center, −20 dB) | — | **100% both** |

Numbers re-verified 2026-08-02 against mfsk-core 0.8.1 (unchanged); see [docs/bench.md](docs/bench.md) for details and the decode-engine history.

Full benchmark data (all scenarios, SNR sweeps, filter comparison): **[docs/bench.md](docs/bench.md)**

## For Developers

```
webft8/
├── ft8-bench/     Benchmark & simulation suite
├── ft8-web/       WASM bindings + PWA frontend (decode engine: mfsk-core, github.com/jl1nie/mfsk-core)
├── ft8-desktop/   Tauri native wrapper
└── docs/          GitHub Pages deployment
```

### Build

The workspace and desktop app use the published **mfsk-core 0.16.2** release.
Rust **1.93 or newer** is required; the migration was built with 1.100.0.
For aarch64 release builds, avoid Rust 1.99.x (an upstream compiler hang
documented in mfsk-core's release notes); use 1.100.0 or newer.

```bash
# Native
cargo build --release
cargo run -p ft8-bench --release    # benchmarks + simulation

# WASM
cd ft8-web && wasm-pack build --target web --release
```

Validation commands, run from the repository root:

```bash
cargo check --workspace --all-targets
cargo test -p ft8-bench -p uvpacket-web
node --test 'tests/unit/*.test.mjs'
wasm-pack build --target web --release ft8-web
node --test tests/wasm/decoder.test.mjs
```

The WASM tests exercise the generated bindings for FT8, FT4, FST4, WSPR,
Q65, and FT8 streaming/phase deduplication. CI also checks the excluded
Tauri crate on Windows. These checks do not exercise live radio hardware.
See [the migration record](notes/mfsk-core-0.16.2-migration.md) for results
and the scope of the verification.

## References

- [WSJT-X](https://github.com/saitohirga/WSJT-X) — FT8 reference implementation
- K1JT et al., "The FT4 and FT8 Communication Protocols", QEX, 2020

## License

GPL-3.0-only for the combined distribution, matching the mfsk-core decoder
and its WSJT-X-derived algorithms. Existing source-file license notices
remain applicable.

Native calling examples are available in [examples/mobile-wasm](examples/mobile-wasm/README.md).
They include FT8 encode/decode, real-WASM round-trip tests, and a GitHub Pages distribution.
Their new Swift/Kotlin transport clients are Apache-2.0; the separately hosted
WASM endpoint remains GPL-3.0-only. The examples include licensing and device-testing limitations.
