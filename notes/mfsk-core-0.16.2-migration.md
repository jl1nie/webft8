# WebFT8 0.10.1 / mfsk-core 0.16.2

The workspace and the excluded Tauri crate now require the published
`mfsk-core = "0.16.2"` release. Validation resolves 0.16.2, using Rust 1.100.0
and wasm-pack 0.15.1. The previous dependency notes are retained in
[`mfsk-core-pin-log-archive.md`](mfsk-core-pin-log-archive.md).

## Adapter changes

- `DecodeStrictness` comes from `engine::frame`; resampling comes from
  `engine::dsp::resample`; the benchmark's message codec is `msg::wsjt77`.
- Growing option structs are built from `Default`, then assigned, rather
  than constructed with literals. The existing explicit settings remain.
- `RowDetail::hard_errors` is now optional. The legacy frontend field stays
  numeric, with `0` when unavailable. This fallback is not a measured zero.
- uvpacket uses `UvMode` and default-initialized `MultiChannelOpts`.
- Benchmark diagnostics explicitly use the unstable `__internal` request
  builders under `internal-testing`; the WASM and desktop adapters use the
  public `Decoder` API. The diagnostic OSD fallback uses the current
  CRC-checked `osd174_91` with `NDEEP2_174_91`.

The JS export signatures and the existing FT8 whole-slot Phase 1 / Phase 2
contract are retained. The newer `decode_prefix` API would be a separate
integration. Decoder ownership, TX scheduling, and the GUI are unchanged.

## Delivery and licensing

`deploy.sh` regenerates matching JS/WASM pairs, package metadata and licenses
for both PWAs, and updates the service-worker cache key. WebFT8/Tauri's app
version is 0.10.1; uvpacket-web is 0.2.9.

Package metadata and the combined-distribution notice state GPL-3.0-only,
matching mfsk-core. Existing source-file notices remain in place. An
Apache-licensed frontend and a separately distributed GPL engine would
require a separate architecture and rights assessment, building on the
[external-decoder proposal in issue #14](https://github.com/jl1nie/webft8/issues/14).
This dependency update retains the existing integration.

## Verification

- `cargo check --workspace --all-targets`: passed.
- `cargo test -p ft8-bench -p uvpacket-web`: 19 passed; two real-recording
  tests remain ignored because their external WAV fixtures are not present.
- `node --test 'tests/unit/*.test.mjs'`: 60 passed.
- `bash deploy.sh`: both optimized JS/WASM pairs regenerated successfully.
- `node --test tests/wasm/decoder.test.mjs`: six passed on both the previous
  committed bundle and the newly built 0.16.2 bundle. They cover clean FT8 (PCM16 and
  Float32), FT8 callbacks and phase deduplication, FT4, FST4-15, WSPR, Q65-30A,
  finite result fields, and releasing WASM-backed result objects.
- All 51 generated FT8 JS export names match the previous bundle.

The same WASM tests are part of CI after building the new wrapper. CI also
checks the excluded Tauri crate on Windows; the local Linux environment
does not have the WebKit/ALSA development libraries for a desktop build.

These are functional compatibility checks, not a repeat of the upstream
sensitivity/noise sweeps or the historical performance measurements in the
README. Upstream fixes can change decoded sets, DT, SNR, and error counts;
see [mfsk-core's 0.16.2 release notes](https://github.com/jl1nie/mfsk-core/blob/v0.16.2/CHANGELOG.md).
Live browser audio, mobile devices, radio hardware, and store review have
not been exercised here.
