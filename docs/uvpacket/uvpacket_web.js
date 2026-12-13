/* @ts-self-types="./uvpacket_web.d.ts" */

export class AdvInput {
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        AdvInputFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_advinput_free(ptr, 0);
    }
    constructor() {
        const ret = wasm.advinput_new();
        this.__wbg_ptr = ret;
        AdvInputFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
    /**
     * @param {string} v
     */
    set_address(v) {
        const ptr0 = passStringToWasm0(v, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.advinput_set_address(this.__wbg_ptr, ptr0, len0);
    }
    /**
     * @param {string} v
     */
    set_bio(v) {
        const ptr0 = passStringToWasm0(v, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.advinput_set_bio(this.__wbg_ptr, ptr0, len0);
    }
    /**
     * @param {string} v
     */
    set_fr(v) {
        const ptr0 = passStringToWasm0(v, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.advinput_set_fr(this.__wbg_ptr, ptr0, len0);
    }
    /**
     * @param {string} v
     */
    set_name(v) {
        const ptr0 = passStringToWasm0(v, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.advinput_set_name(this.__wbg_ptr, ptr0, len0);
    }
}
if (Symbol.dispose) AdvInput.prototype[Symbol.dispose] = AdvInput.prototype.free;

export class DecodedSignedFrame {
    static __wrap(ptr) {
        const obj = Object.create(DecodedSignedFrame.prototype);
        obj.__wbg_ptr = ptr;
        DecodedSignedFrameFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        DecodedSignedFrameFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_decodedsignedframe_free(ptr, 0);
    }
    /**
     * @returns {string}
     */
    get addr_m() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.decodedsignedframe_addr_m(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * @returns {string}
     */
    get addr_mona1() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.decodedsignedframe_addr_mona1(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * @returns {string}
     */
    get addr_p() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.decodedsignedframe_addr_p(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * @returns {number}
     */
    get app_type() {
        const ret = wasm.decodedsignedframe_app_type(this.__wbg_ptr);
        return ret;
    }
    /**
     * Detected audio centre frequency (Hz). For the single-station FM
     * decode path this matches the input centre; for the multichannel
     * SSB path it is the centre picked by the coarse-grid scan.
     * @returns {number}
     */
    get audio_centre_hz() {
        const ret = wasm.decodedsignedframe_audio_centre_hz(this.__wbg_ptr);
        return ret;
    }
    /**
     * @returns {number}
     */
    get block_count() {
        const ret = wasm.decodedsignedframe_block_count(this.__wbg_ptr);
        return ret;
    }
    /**
     * @returns {string}
     */
    get card_kind() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.decodedsignedframe_card_kind(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * @returns {string}
     */
    get json() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.decodedsignedframe_json(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * @returns {number}
     */
    get mode_code() {
        const ret = wasm.decodedsignedframe_mode_code(this.__wbg_ptr);
        return ret;
    }
    /**
     * @returns {number}
     */
    get sequence() {
        const ret = wasm.decodedsignedframe_sequence(this.__wbg_ptr);
        return ret;
    }
    /**
     * @returns {string}
     */
    get sig_b64() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.decodedsignedframe_sig_b64(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * WSJT-X-compatible SNR estimate (dB, 2.5 kHz reference).
     * Floored at −30 dB.
     * @returns {number}
     */
    get snr_db() {
        const ret = wasm.decodedsignedframe_snr_db(this.__wbg_ptr);
        return ret;
    }
    /**
     * @returns {boolean}
     */
    get verified() {
        const ret = wasm.decodedsignedframe_verified(this.__wbg_ptr);
        return ret !== 0;
    }
}
if (Symbol.dispose) DecodedSignedFrame.prototype[Symbol.dispose] = DecodedSignedFrame.prototype.free;

export class KeyInfo {
    static __wrap(ptr) {
        const obj = Object.create(KeyInfo.prototype);
        obj.__wbg_ptr = ptr;
        KeyInfoFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        KeyInfoFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_keyinfo_free(ptr, 0);
    }
    /**
     * @returns {string}
     */
    get addr_m() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.keyinfo_addr_m(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * @returns {string}
     */
    get addr_mona1() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.keyinfo_addr_mona1(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * @returns {string}
     */
    get addr_p() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.keyinfo_addr_p(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * @returns {string}
     */
    get pubkey_hex() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.keyinfo_pubkey_hex(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * @returns {string}
     */
    get secret_hex() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.keyinfo_secret_hex(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
}
if (Symbol.dispose) KeyInfo.prototype[Symbol.dispose] = KeyInfo.prototype.free;

export class QslInput {
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        QslInputFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_qslinput_free(ptr, 0);
    }
    constructor() {
        const ret = wasm.qslinput_new();
        this.__wbg_ptr = ret;
        QslInputFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
    /**
     * @param {string} v
     */
    set_date(v) {
        const ptr0 = passStringToWasm0(v, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.qslinput_set_date(this.__wbg_ptr, ptr0, len0);
    }
    /**
     * @param {string} v
     */
    set_fr(v) {
        const ptr0 = passStringToWasm0(v, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.qslinput_set_fr(this.__wbg_ptr, ptr0, len0);
    }
    /**
     * @param {string} v
     */
    set_freq(v) {
        const ptr0 = passStringToWasm0(v, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.qslinput_set_freq(this.__wbg_ptr, ptr0, len0);
    }
    /**
     * @param {string} v
     */
    set_mode(v) {
        const ptr0 = passStringToWasm0(v, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.qslinput_set_mode(this.__wbg_ptr, ptr0, len0);
    }
    /**
     * @param {string} v
     */
    set_qth(v) {
        const ptr0 = passStringToWasm0(v, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.qslinput_set_qth(this.__wbg_ptr, ptr0, len0);
    }
    /**
     * @param {string} v
     */
    set_rs(v) {
        const ptr0 = passStringToWasm0(v, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.qslinput_set_rs(this.__wbg_ptr, ptr0, len0);
    }
    /**
     * @param {string} v
     */
    set_time(v) {
        const ptr0 = passStringToWasm0(v, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.qslinput_set_time(this.__wbg_ptr, ptr0, len0);
    }
    /**
     * @param {string} v
     */
    set_to(v) {
        const ptr0 = passStringToWasm0(v, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.qslinput_set_to(this.__wbg_ptr, ptr0, len0);
    }
}
if (Symbol.dispose) QslInput.prototype[Symbol.dispose] = QslInput.prototype.free;

/**
 * Single-station decode at a known audio centre. Suitable for **NFM**
 * receive (one station per RF channel, audio centre fixed at e.g.
 * 1500 Hz). Internally calls `mfsk_core::uvpacket::rx::decode`.
 * @param {Float32Array | number[]} samples
 * @param {number} audio_centre_hz
 * @returns {DecodedSignedFrame[]}
 */
export function decode_uvpacket(samples, audio_centre_hz) {
    const val2 = +audio_centre_hz;
    const ptr0 = passArrayF32ToWasm0(samples, wasm.__wbindgen_malloc);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm.decode_uvpacket(ptr0, len0, val2);
    var v3 = getArrayJsValueFromWasm0(ret[0], ret[1]);
    wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
    return v3;
}

/**
 * SSB slot-centred decode. Calls the single-station `rx::decode` at
 * each centre in `centres_hz` and concatenates the results. This is
 * the cheap path for SSB receive when the group uses a fixed slot
 * grid (e.g. 900 / 2100 Hz at 1200 Hz spacing) — replaces the wide
 * `decode_uvpacket_multichannel` sweep when slots are known, costing
 * ~`centres × FM-decode` instead of `49 × FM-decode` for a 50 Hz
 * coarse step over 300–2700 Hz.
 * @param {Float32Array | number[]} samples
 * @param {Float32Array | number[]} centres_hz
 * @returns {DecodedSignedFrame[]}
 */
export function decode_uvpacket_at_centres(samples, centres_hz) {
    let ptr0, len0, ptr1, len1;
    try {
        ptr0 = passArrayF32ToWasm0(samples, wasm.__wbindgen_malloc);
        len0 = WASM_VECTOR_LEN;
        ptr1 = passArrayF32ToWasm0(centres_hz, wasm.__wbindgen_malloc);
        len1 = WASM_VECTOR_LEN;
    } catch (e) {
        if (ptr1) { wasm.__wbindgen_free(ptr1, len1 * 4, 4); }
        if (ptr0) { wasm.__wbindgen_free(ptr0, len0 * 4, 4); }
        throw e;
    }
    const ret = wasm.decode_uvpacket_at_centres(ptr0, len0, ptr1, len1);
    var v3 = getArrayJsValueFromWasm0(ret[0], ret[1]);
    wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
    return v3;
}

/**
 * Multi-station decode by sweeping the SSB audio passband. Suitable
 * for **SSB** receive on a private group sharing one RF channel
 * (e.g., 430.090 MHz USB) where every TX picks an audio slot inside
 * the passband. Internally calls
 * `mfsk_core::uvpacket::rx::decode_multichannel`.
 *
 * `band_lo_hz` / `band_hi_hz` define the search window
 * (typical 300–2700 Hz). `coarse_step_hz` defaults to 25 Hz when 0.
 * Returns one entry per detected frame; the detected audio centre is
 * available via `DecodedSignedFrame.audio_centre_hz`.
 * @param {Float32Array | number[]} samples
 * @param {number} band_lo_hz
 * @param {number} band_hi_hz
 * @param {number} coarse_step_hz
 * @param {number} _peak_rel_threshold
 * @param {Uint8Array | number[]} _mode_codes
 * @param {Uint8Array | number[]} _n_blocks
 * @returns {DecodedSignedFrame[]}
 */
export function decode_uvpacket_multichannel(samples, band_lo_hz, band_hi_hz, coarse_step_hz, _peak_rel_threshold, _mode_codes, _n_blocks) {
    const val4 = +band_lo_hz;
    const val5 = +band_hi_hz;
    const val6 = +coarse_step_hz;
    const val7 = +_peak_rel_threshold;
    let ptr0, len0, ptr1, len1, ptr2, len2;
    try {
        ptr0 = passArrayF32ToWasm0(samples, wasm.__wbindgen_malloc);
        len0 = WASM_VECTOR_LEN;
        ptr1 = passArray8ToWasm0(_mode_codes, wasm.__wbindgen_malloc);
        len1 = WASM_VECTOR_LEN;
        ptr2 = passArray8ToWasm0(_n_blocks, wasm.__wbindgen_malloc);
        len2 = WASM_VECTOR_LEN;
    } catch (e) {
        if (ptr2) { wasm.__wbindgen_free(ptr2, len2 * 1, 1); }
        if (ptr1) { wasm.__wbindgen_free(ptr1, len1 * 1, 1); }
        if (ptr0) { wasm.__wbindgen_free(ptr0, len0 * 4, 4); }
        throw e;
    }
    const ret = wasm.decode_uvpacket_multichannel(ptr0, len0, val4, val5, val6, val7, ptr1, len1, ptr2, len2);
    var v8 = getArrayJsValueFromWasm0(ret[0], ret[1]);
    wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
    return v8;
}

/**
 * Single-station decode constrained to a caller-supplied list of
 * `(mode_code, n_blocks)` layouts.
 *
 * **Compatibility shim (0.4.0):** the new mfsk-core uvpacket
 * pipeline reads `(mode, n_blocks)` from the preamble + dedicated
 * header block in 1 + n_blocks LDPC decodes per frame, so the
 * `layouts` constraint is no longer load-bearing — the unconstrained
 * `decode` is already O(n_blocks) per peak. The function signature
 * is preserved for JS-side compatibility; `mode_codes` /
 * `n_blocks` are accepted but ignored.
 * @param {Float32Array | number[]} samples
 * @param {number} audio_centre_hz
 * @param {Uint8Array | number[]} _mode_codes
 * @param {Uint8Array | number[]} _n_blocks
 * @returns {DecodedSignedFrame[]}
 */
export function decode_uvpacket_with_layouts(samples, audio_centre_hz, _mode_codes, _n_blocks) {
    const val4 = +audio_centre_hz;
    let ptr0, len0, ptr1, len1, ptr2, len2;
    try {
        ptr0 = passArrayF32ToWasm0(samples, wasm.__wbindgen_malloc);
        len0 = WASM_VECTOR_LEN;
        ptr1 = passArray8ToWasm0(_mode_codes, wasm.__wbindgen_malloc);
        len1 = WASM_VECTOR_LEN;
        ptr2 = passArray8ToWasm0(_n_blocks, wasm.__wbindgen_malloc);
        len2 = WASM_VECTOR_LEN;
    } catch (e) {
        if (ptr2) { wasm.__wbindgen_free(ptr2, len2 * 1, 1); }
        if (ptr1) { wasm.__wbindgen_free(ptr1, len1 * 1, 1); }
        if (ptr0) { wasm.__wbindgen_free(ptr0, len0 * 4, 4); }
        throw e;
    }
    const ret = wasm.decode_uvpacket_with_layouts(ptr0, len0, val4, ptr1, len1, ptr2, len2);
    var v5 = getArrayJsValueFromWasm0(ret[0], ret[1]);
    wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
    return v5;
}

/**
 * Diagnostic: returns `[global_max, median, ratio, n_scores]` for
 * the differential preamble-correlation distribution that
 * mfsk-core's auto-detect decoder computes internally across the
 * 4-variant preamble catalogue. `ratio = global_max / median` is
 * the quantity the sync gate compares against its internal
 * threshold. Empty vector if the buffer is too short.
 *
 * (0.4.0: replaces the old single-preamble coherence-ratio
 * statistic with the multi-variant differential one. Schema
 * `[max, median, ratio, n_scores]` is unchanged.)
 * @param {Float32Array | number[]} samples
 * @param {number} audio_centre_hz
 * @returns {Float32Array}
 */
export function diag_sync_stats(samples, audio_centre_hz) {
    const val2 = +audio_centre_hz;
    const ptr0 = passArrayF32ToWasm0(samples, wasm.__wbindgen_malloc);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm.diag_sync_stats(ptr0, len0, val2);
    var v3 = getArrayF32FromWasm0(ret[0], ret[1]).slice();
    wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
    return v3;
}

/**
 * Pre-AFC vs post-AFC sync stats + estimated delta_f, packed as
 * `[pre_max, pre_median, pre_ratio, delta_f,
 *   post_max, post_median, post_ratio]`.
 *
 * (0.4.0: rebuilt on the new 4-variant preamble catalogue. The
 * `delta_f` step uses the winning preamble's mode for AFC search;
 * post-AFC stats are evaluated at `audio_centre_hz + delta_f`.)
 *
 * Empty vector if the buffer is too short for a sync evaluation.
 * @param {Float32Array | number[]} samples
 * @param {number} audio_centre_hz
 * @returns {Float32Array}
 */
export function diag_sync_with_afc(samples, audio_centre_hz) {
    const val2 = +audio_centre_hz;
    const ptr0 = passArrayF32ToWasm0(samples, wasm.__wbindgen_malloc);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm.diag_sync_with_afc(ptr0, len0, val2);
    var v3 = getArrayF32FromWasm0(ret[0], ret[1]).slice();
    wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
    return v3;
}

/**
 * @param {AdvInput} card
 * @param {string} secret_hex
 * @param {number} audio_centre_hz
 * @param {number} mode_code
 * @param {number} sequence
 * @returns {Float32Array}
 */
export function encode_adv_v1(card, secret_hex, audio_centre_hz, mode_code, sequence) {
    _assertClass(card, AdvInput);
    const val2 = +audio_centre_hz;
    const val3 = +mode_code;
    const val4 = +sequence;
    const ptr0 = passStringToWasm0(secret_hex, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm.encode_adv_v1(card.__wbg_ptr, ptr0, len0, val2, val3, val4);
    if (ret[3]) {
        throw takeFromExternrefTable0(ret[2]);
    }
    var v5 = getArrayF32FromWasm0(ret[0], ret[1]).slice();
    wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
    return v5;
}

/**
 * @param {QslInput} card
 * @param {string} secret_hex
 * @param {number} audio_centre_hz
 * @param {number} mode_code
 * @param {number} sequence
 * @returns {Float32Array}
 */
export function encode_qsl_v1(card, secret_hex, audio_centre_hz, mode_code, sequence) {
    _assertClass(card, QslInput);
    const val2 = +audio_centre_hz;
    const val3 = +mode_code;
    const val4 = +sequence;
    const ptr0 = passStringToWasm0(secret_hex, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm.encode_qsl_v1(card.__wbg_ptr, ptr0, len0, val2, val3, val4);
    if (ret[3]) {
        throw takeFromExternrefTable0(ret[2]);
    }
    var v5 = getArrayF32FromWasm0(ret[0], ret[1]).slice();
    wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
    return v5;
}

/**
 * Encode a pre-built signed payload (`<JSON><sig_b64>`). Useful when
 * the JS side wants to round-trip a pico_tnc-format payload pasted by
 * the user (e.g. via the `sign recovery` TTY command output).
 * @param {string} payload
 * @param {number} app_type
 * @param {number} audio_centre_hz
 * @param {number} mode_code
 * @param {number} sequence
 * @returns {Float32Array}
 */
export function encode_signed_raw(payload, app_type, audio_centre_hz, mode_code, sequence) {
    const val2 = +app_type;
    const val3 = +audio_centre_hz;
    const val4 = +mode_code;
    const val5 = +sequence;
    const ptr0 = passStringToWasm0(payload, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm.encode_signed_raw(ptr0, len0, val2, val3, val4, val5);
    if (ret[3]) {
        throw takeFromExternrefTable0(ret[2]);
    }
    var v6 = getArrayF32FromWasm0(ret[0], ret[1]).slice();
    wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
    return v6;
}

/**
 * @returns {KeyInfo}
 */
export function generate_key() {
    const ret = wasm.generate_key();
    if (ret[2]) {
        throw takeFromExternrefTable0(ret[1]);
    }
    return KeyInfo.__wrap(ret[0]);
}

/**
 * @param {string} secret_hex
 * @returns {KeyInfo}
 */
export function keyinfo_from_secret_hex(secret_hex) {
    const ptr0 = passStringToWasm0(secret_hex, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm.keyinfo_from_secret_hex(ptr0, len0);
    if (ret[2]) {
        throw takeFromExternrefTable0(ret[1]);
    }
    return KeyInfo.__wrap(ret[0]);
}

/**
 * Per-slot energy survey. Used by the SSB TX path before transmitting:
 * inspect the audio passband, find a slot with low matched-filter
 * energy, transmit there. Internally calls
 * `mfsk_core::uvpacket::rx::measure_slot_energies`.
 *
 * `slot_spacing_hz` defines the slot grid (typical 1200 Hz so a 2.4 kHz
 * SSB passband fits 2 slots at 800/2000 Hz). Returns alternating
 * `[centre_hz, magnitude, centre_hz, magnitude, …]` pairs in a single
 * `Float32Array` for efficient JS interop.
 * @param {Float32Array | number[]} samples
 * @param {number} band_lo_hz
 * @param {number} band_hi_hz
 * @param {number} slot_spacing_hz
 * @returns {Float32Array}
 */
export function measure_slots(samples, band_lo_hz, band_hi_hz, slot_spacing_hz) {
    const val2 = +band_lo_hz;
    const val3 = +band_hi_hz;
    const val4 = +slot_spacing_hz;
    const ptr0 = passArrayF32ToWasm0(samples, wasm.__wbindgen_malloc);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm.measure_slots(ptr0, len0, val2, val3, val4);
    var v5 = getArrayF32FromWasm0(ret[0], ret[1]).slice();
    wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
    return v5;
}

/**
 * Returns "uvpacket-web <ver> / mfsk-core <ver>" so the JS side can
 * confirm which mfsk-core actually got linked into the deployed wasm
 * (avoids the [patch.crates-io] cache-miss class of bug).
 * @returns {string}
 */
export function version_info() {
    let deferred1_0;
    let deferred1_1;
    try {
        const ret = wasm.version_info();
        deferred1_0 = ret[0];
        deferred1_1 = ret[1];
        return getStringFromWasm0(ret[0], ret[1]);
    } finally {
        wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
    }
}
function __wbg_get_imports() {
    const import0 = {
        __proto__: null,
        __wbg___wbindgen_is_function_741ff2bb612836f5: function(arg0) {
            const ret = typeof(arg0) === 'function';
            return ret;
        },
        __wbg___wbindgen_is_object_8b968c3ab8e96595: function(arg0) {
            const val = arg0;
            const ret = typeof(val) === 'object' && val !== null;
            return ret;
        },
        __wbg___wbindgen_is_string_fc456fee5d3317de: function(arg0) {
            const ret = typeof(arg0) === 'string';
            return ret;
        },
        __wbg___wbindgen_is_undefined_be5b34249ff1fc15: function(arg0) {
            const ret = arg0 === undefined;
            return ret;
        },
        __wbg___wbindgen_throw_4c88d8bf264fd984: function(arg0, arg1) {
            throw new Error(getStringFromWasm0(arg0, arg1));
        },
        __wbg_call_a410eb4b59ed5965: function() { return handleError(function (arg0, arg1, arg2) {
            const ret = arg0.call(arg1, arg2);
            return ret;
        }, arguments); },
        __wbg_crypto_23f565a907d30078: function(arg0) {
            const ret = arg0.crypto;
            return ret;
        },
        __wbg_decodedsignedframe_new: function(arg0) {
            const ret = DecodedSignedFrame.__wrap(arg0);
            return ret;
        },
        __wbg_getRandomValues_d2908e0b99612b91: function() { return handleError(function (arg0, arg1) {
            arg0.getRandomValues(arg1);
        }, arguments); },
        __wbg_length_186163212ffe79c3: function(arg0) {
            const ret = arg0.length;
            return ret;
        },
        __wbg_msCrypto_d5f06fad6bf1409b: function(arg0) {
            const ret = arg0.msCrypto;
            return ret;
        },
        __wbg_new_with_length_01b143a7e5dd5a3e: function(arg0) {
            const ret = new Uint8Array(arg0 >>> 0);
            return ret;
        },
        __wbg_node_86166ff8ce1f2002: function(arg0) {
            const ret = arg0.node;
            return ret;
        },
        __wbg_process_91f425a63f58e399: function(arg0) {
            const ret = arg0.process;
            return ret;
        },
        __wbg_prototypesetcall_13162965d1fe7aa3: function(arg0, arg1, arg2) {
            Uint8Array.prototype.set.call(getArrayU8FromWasm0(arg0, arg1), arg2);
        },
        __wbg_randomFillSync_34b023059e3363de: function() { return handleError(function (arg0, arg1) {
            arg0.randomFillSync(arg1);
        }, arguments); },
        __wbg_require_9a7d8cc2e1d275c0: function() { return handleError(function () {
            const ret = module.require;
            return ret;
        }, arguments); },
        __wbg_static_accessor_GLOBAL_THIS_003ee833af9699fc: function() {
            const ret = typeof globalThis === 'undefined' ? undefined : globalThis;
            return isLikeNone(ret) ? 0 : addToExternrefTable0(ret);
        },
        __wbg_static_accessor_GLOBAL_e4293fb22cbe77da: function() {
            const ret = typeof global === 'undefined' ? undefined : global;
            return isLikeNone(ret) ? 0 : addToExternrefTable0(ret);
        },
        __wbg_static_accessor_SELF_53bb20457401453d: function() {
            const ret = typeof self === 'undefined' ? undefined : self;
            return isLikeNone(ret) ? 0 : addToExternrefTable0(ret);
        },
        __wbg_static_accessor_WINDOW_b5e0810bfecb7feb: function() {
            const ret = typeof window === 'undefined' ? undefined : window;
            return isLikeNone(ret) ? 0 : addToExternrefTable0(ret);
        },
        __wbg_subarray_58f388a9247ac0bb: function(arg0, arg1, arg2) {
            const ret = arg0.subarray(arg1 >>> 0, arg2 >>> 0);
            return ret;
        },
        __wbg_versions_6e128a981b0df859: function(arg0) {
            const ret = arg0.versions;
            return ret;
        },
        __wbindgen_generic_0000000000000001: function(arg0, arg1) {
            // Cast intrinsic for `Ref(Slice(U8)) -> NamedExternref("Uint8Array")`.
            const ret = getArrayU8FromWasm0(arg0, arg1);
            return ret;
        },
        __wbindgen_generic_0000000000000002: function(arg0, arg1) {
            // Cast intrinsic for `Ref(String) -> Externref`.
            const ret = getStringFromWasm0(arg0, arg1);
            return ret;
        },
        __wbindgen_init_externref_table: function() {
            const table = wasm.__wbindgen_externrefs;
            table.set(0, undefined);
            table.set(1024, undefined);
            table.set(1025, null);
            table.set(1026, true);
            table.set(1027, false);
        },
    };
    return {
        __proto__: null,
        "./uvpacket_web_bg.js": import0,
    };
}

const AdvInputFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_advinput_free(ptr, 1));
const DecodedSignedFrameFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_decodedsignedframe_free(ptr, 1));
const KeyInfoFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_keyinfo_free(ptr, 1));
const QslInputFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_qslinput_free(ptr, 1));

function addToExternrefTable0(obj) {
    const idx = wasm.__externref_table_alloc();
    wasm.__wbindgen_externrefs.set(idx, obj);
    return idx;
}

function _assertClass(instance, klass) {
    if (!(instance instanceof klass)) {
        throw new Error(`expected instance of ${klass.name}`);
    }
}

function getArrayF32FromWasm0(ptr, len) {
    ptr = ptr >>> 0;
    return getFloat32ArrayMemory0().subarray(ptr / 4, ptr / 4 + len);
}

function getArrayJsValueFromWasm0(ptr, len) {
    ptr = ptr >>> 0;
    const mem = getDataViewMemory0();
    const result = [];
    for (let i = ptr; i < ptr + 4 * len; i += 4) {
        result.push(wasm.__wbindgen_externrefs.get(mem.getUint32(i, true)));
    }
    wasm.__externref_drop_slice(ptr, len);
    return result;
}

function getArrayU8FromWasm0(ptr, len) {
    ptr = ptr >>> 0;
    return getUint8ArrayMemory0().subarray(ptr / 1, ptr / 1 + len);
}

let cachedDataViewMemory0 = null;
function getDataViewMemory0() {
    if (cachedDataViewMemory0 === null || cachedDataViewMemory0.buffer.detached === true || (cachedDataViewMemory0.buffer.detached === undefined && cachedDataViewMemory0.buffer !== wasm.memory.buffer)) {
        cachedDataViewMemory0 = new DataView(wasm.memory.buffer);
    }
    return cachedDataViewMemory0;
}

let cachedFloat32ArrayMemory0 = null;
function getFloat32ArrayMemory0() {
    if (cachedFloat32ArrayMemory0 === null || cachedFloat32ArrayMemory0.byteLength === 0) {
        cachedFloat32ArrayMemory0 = new Float32Array(wasm.memory.buffer);
    }
    return cachedFloat32ArrayMemory0;
}

function getStringFromWasm0(ptr, len) {
    ptr = ptr >>> 0;
    return decodeText(getUint8ArrayMemory0().subarray(ptr, ptr + len));
}

let cachedUint8ArrayMemory0 = null;
function getUint8ArrayMemory0() {
    if (cachedUint8ArrayMemory0 === null || cachedUint8ArrayMemory0.byteLength === 0) {
        cachedUint8ArrayMemory0 = new Uint8Array(wasm.memory.buffer);
    }
    return cachedUint8ArrayMemory0;
}

function handleError(f, args) {
    try {
        return f.apply(this, args);
    } catch (e) {
        const idx = addToExternrefTable0(e);
        wasm.__wbindgen_exn_store(idx);
    }
}

function isLikeNone(x) {
    return x === undefined || x === null;
}

function passArray8ToWasm0(arg, malloc) {
    const ptr = malloc(arg.length * 1, 1) >>> 0;
    getUint8ArrayMemory0().set(arg, ptr / 1);
    WASM_VECTOR_LEN = arg.length;
    return ptr;
}

function passArrayF32ToWasm0(arg, malloc) {
    const ptr = malloc(arg.length * 4, 4) >>> 0;
    getFloat32ArrayMemory0().set(arg, ptr / 4);
    WASM_VECTOR_LEN = arg.length;
    return ptr;
}

function passStringToWasm0(arg, malloc, realloc) {
    if (realloc === undefined) {
        const buf = cachedTextEncoder.encode(arg);
        const ptr = malloc(buf.length, 1) >>> 0;
        getUint8ArrayMemory0().subarray(ptr, ptr + buf.length).set(buf);
        WASM_VECTOR_LEN = buf.length;
        return ptr;
    }

    let len = arg.length;
    let ptr = malloc(len, 1) >>> 0;

    const mem = getUint8ArrayMemory0();

    let offset = 0;

    for (; offset < len; offset++) {
        const code = arg.charCodeAt(offset);
        if (code > 0x7F) break;
        mem[ptr + offset] = code;
    }
    if (offset !== len) {
        if (offset !== 0) {
            arg = arg.slice(offset);
        }
        ptr = realloc(ptr, len, len = offset + arg.length * 3, 1) >>> 0;
        const view = getUint8ArrayMemory0().subarray(ptr + offset, ptr + len);
        const ret = cachedTextEncoder.encodeInto(arg, view);

        offset += ret.written;
        ptr = realloc(ptr, len, offset, 1) >>> 0;
    }

    WASM_VECTOR_LEN = offset;
    return ptr;
}

function takeFromExternrefTable0(idx) {
    const value = wasm.__wbindgen_externrefs.get(idx);
    wasm.__externref_table_dealloc(idx);
    return value;
}

let cachedTextDecoder = new TextDecoder('utf-8', { ignoreBOM: true });
cachedTextDecoder.decode();
const MAX_SAFARI_DECODE_BYTES = 2146435072;
let numBytesDecoded = 0;
function decodeText(bytes) {
    numBytesDecoded += bytes.length;
    if (numBytesDecoded >= MAX_SAFARI_DECODE_BYTES) {
        cachedTextDecoder = new TextDecoder('utf-8', { ignoreBOM: true });
        cachedTextDecoder.decode();
        numBytesDecoded = bytes.length;
    }
    return cachedTextDecoder.decode(bytes);
}

const cachedTextEncoder = new TextEncoder();

if (!('encodeInto' in cachedTextEncoder)) {
    cachedTextEncoder.encodeInto = function (arg, view) {
        const buf = cachedTextEncoder.encode(arg);
        view.set(buf);
        return {
            read: arg.length,
            written: buf.length
        };
    };
}

let WASM_VECTOR_LEN = 0;

let wasmModule, wasmInstance, wasm;
function __wbg_finalize_init(instance, module) {
    wasmInstance = instance;
    wasm = instance.exports;
    wasmModule = module;
    cachedDataViewMemory0 = null;
    cachedFloat32ArrayMemory0 = null;
    cachedUint8ArrayMemory0 = null;
    wasm.__wbindgen_start();
    return wasm;
}

async function __wbg_load(module, imports) {
    if (typeof Response === 'function' && module instanceof Response) {
        if (!module.ok) {
            throw new Error(`failed to fetch Wasm: ${module.status} ${module.statusText} fetching '${module.url}'`);
        }

        if (typeof WebAssembly.instantiateStreaming === 'function') {
            try {
                return await WebAssembly.instantiateStreaming(module, imports);
            } catch (e) {
                const validResponse = expectedResponseType(module.type);

                if (validResponse && module.headers.get('Content-Type') !== 'application/wasm') {
                    console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", e);

                } else { throw e; }
            }
        }

        const bytes = await module.arrayBuffer();
        return await WebAssembly.instantiate(bytes, imports);
    } else {
        const instance = await WebAssembly.instantiate(module, imports);

        if (instance instanceof WebAssembly.Instance) {
            return { instance, module };
        } else {
            return instance;
        }
    }

    function expectedResponseType(type) {
        switch (type) {
            case 'basic': case 'cors': case 'default': return true;
        }
        return false;
    }
}

function initSync(module) {
    if (wasm !== undefined) return wasm;


    if (module !== undefined) {
        if (Object.getPrototypeOf(module) === Object.prototype) {
            ({module} = module)
        } else {
            console.warn('using deprecated parameters for `initSync()`; pass a single object instead')
        }
    }

    const imports = __wbg_get_imports();
    if (!(module instanceof WebAssembly.Module)) {
        module = new WebAssembly.Module(module);
    }
    const instance = new WebAssembly.Instance(module, imports);
    return __wbg_finalize_init(instance, module);
}

let __wbg_init_promise;
async function __wbg_init(module_or_path) {
    if (wasm !== undefined) return wasm;
    if (__wbg_init_promise === undefined) {
        __wbg_init_promise = __wbg_init_once(module_or_path);
        __wbg_init_promise.catch(() => { __wbg_init_promise = undefined; });
    }
    return __wbg_init_promise;
}

async function __wbg_init_once(module_or_path) {

    if (module_or_path !== undefined) {
        if (Object.getPrototypeOf(module_or_path) === Object.prototype) {
            ({module_or_path} = module_or_path)
        } else {
            console.warn('using deprecated parameters for the initialization function; pass a single object instead')
        }
    }

    if (module_or_path === undefined) {
        module_or_path = new URL('uvpacket_web_bg.wasm', import.meta.url);
    }
    const imports = __wbg_get_imports();

    if (typeof module_or_path === 'string' || (typeof Request === 'function' && module_or_path instanceof Request) || (typeof URL === 'function' && module_or_path instanceof URL)) {
        module_or_path = fetch(module_or_path);
    }

    const { instance, module } = await __wbg_load(await module_or_path, imports);

    return __wbg_finalize_init(instance, module);
}

export { initSync, __wbg_init as default };
