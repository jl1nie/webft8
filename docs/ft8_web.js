/* @ts-self-types="./ft8_web.d.ts" */

export class DecodedMessage {
    static __wrap(ptr) {
        const obj = Object.create(DecodedMessage.prototype);
        obj.__wbg_ptr = ptr;
        DecodedMessageFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        DecodedMessageFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_decodedmessage_free(ptr, 0);
    }
    /**
     * @returns {string}
     */
    get message() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.decodedmessage_message(this.__wbg_ptr);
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
    get dt_sec() {
        const ret = wasm.__wbg_get_decodedmessage_dt_sec(this.__wbg_ptr);
        return ret;
    }
    /**
     * @returns {number}
     */
    get freq_hz() {
        const ret = wasm.__wbg_get_decodedmessage_freq_hz(this.__wbg_ptr);
        return ret;
    }
    /**
     * @returns {number}
     */
    get hard_errors() {
        const ret = wasm.__wbg_get_decodedmessage_hard_errors(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @returns {number}
     */
    get pass() {
        const ret = wasm.__wbg_get_decodedmessage_pass(this.__wbg_ptr);
        return ret;
    }
    /**
     * @returns {number}
     */
    get snr_db() {
        const ret = wasm.__wbg_get_decodedmessage_snr_db(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set dt_sec(arg0) {
        wasm.__wbg_set_decodedmessage_dt_sec(this.__wbg_ptr, arg0);
    }
    /**
     * @param {number} arg0
     */
    set freq_hz(arg0) {
        wasm.__wbg_set_decodedmessage_freq_hz(this.__wbg_ptr, arg0);
    }
    /**
     * @param {number} arg0
     */
    set hard_errors(arg0) {
        wasm.__wbg_set_decodedmessage_hard_errors(this.__wbg_ptr, arg0);
    }
    /**
     * @param {number} arg0
     */
    set pass(arg0) {
        wasm.__wbg_set_decodedmessage_pass(this.__wbg_ptr, arg0);
    }
    /**
     * @param {number} arg0
     */
    set snr_db(arg0) {
        wasm.__wbg_set_decodedmessage_snr_db(this.__wbg_ptr, arg0);
    }
}
if (Symbol.dispose) DecodedMessage.prototype[Symbol.dispose] = DecodedMessage.prototype.free;

/**
 * i16 variant of [`bootstrap_dt_f32`].
 * @param {Int16Array | number[]} samples
 * @param {number} sample_rate
 * @returns {number | undefined}
 */
export function bootstrap_dt(samples, sample_rate) {
    const val2 = +sample_rate;
    const ptr0 = passArray16ToWasm0(samples, wasm.__wbindgen_malloc);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm.bootstrap_dt(ptr0, len0, val2);
    return ret === Number.MAX_SAFE_INTEGER ? undefined : ret;
}

/**
 * Cold-start DT estimate from `coarse_sync` candidates: the DT median of the
 * top-5 candidates by score. Useful for seeding the JS-side period manager
 * when the device clock is skewed >2 s from UTC.
 *
 * Returns `None` (→ `undefined` in JS) when no candidates are found.
 * @param {Float32Array | number[]} samples
 * @param {number} sample_rate
 * @returns {number | undefined}
 */
export function bootstrap_dt_f32(samples, sample_rate) {
    const val2 = +sample_rate;
    const ptr0 = passArrayF32ToWasm0(samples, wasm.__wbindgen_malloc);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm.bootstrap_dt_f32(ptr0, len0, val2);
    return ret === Number.MAX_SAFE_INTEGER ? undefined : ret;
}

/**
 * Decode an FST4 slot (wide-band scan). `submode` 0..=4 picks the T/R
 * period; `profile` (0=Fast/1=Normal/2=Deep) maps to `DecodeStrictness`.
 * @param {Int16Array | number[]} samples
 * @param {number} submode
 * @param {number} profile
 * @param {number} sample_rate
 * @returns {DecodedMessage[]}
 */
export function decode_fst4_wav(samples, submode, profile, sample_rate) {
    const val2 = +submode;
    const val3 = +profile;
    const val4 = +sample_rate;
    const ptr0 = passArray16ToWasm0(samples, wasm.__wbindgen_malloc);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm.decode_fst4_wav(ptr0, len0, val2, val3, val4);
    var v5 = getArrayJsValueFromWasm0(ret[0], ret[1]);
    wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
    return v5;
}

/**
 * f32 variant of [`decode_fst4_wav`].
 * @param {Float32Array | number[]} samples
 * @param {number} submode
 * @param {number} profile
 * @param {number} sample_rate
 * @returns {DecodedMessage[]}
 */
export function decode_fst4_wav_f32(samples, submode, profile, sample_rate) {
    const val2 = +submode;
    const val3 = +profile;
    const val4 = +sample_rate;
    const ptr0 = passArrayF32ToWasm0(samples, wasm.__wbindgen_malloc);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm.decode_fst4_wav_f32(ptr0, len0, val2, val3, val4);
    var v5 = getArrayJsValueFromWasm0(ret[0], ret[1]);
    wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
    return v5;
}

/**
 * Streaming sibling of [`decode_fst4_wav`] — most valuable here, since FST4
 * slots run 15-300 s.
 * @param {Int16Array | number[]} samples
 * @param {number} submode
 * @param {number} profile
 * @param {number} sample_rate
 * @param {Function} on_result
 * @returns {DecodedMessage[]}
 */
export function decode_fst4_wav_streaming(samples, submode, profile, sample_rate, on_result) {
    const val2 = +submode;
    const val3 = +profile;
    const val4 = +sample_rate;
    const ptr0 = passArray16ToWasm0(samples, wasm.__wbindgen_malloc);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm.decode_fst4_wav_streaming(ptr0, len0, val2, val3, val4, on_result);
    var v5 = getArrayJsValueFromWasm0(ret[0], ret[1]);
    wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
    return v5;
}

/**
 * f32 variant of [`decode_fst4_wav_streaming`].
 * @param {Float32Array | number[]} samples
 * @param {number} submode
 * @param {number} profile
 * @param {number} sample_rate
 * @param {Function} on_result
 * @returns {DecodedMessage[]}
 */
export function decode_fst4_wav_streaming_f32(samples, submode, profile, sample_rate, on_result) {
    const val2 = +submode;
    const val3 = +profile;
    const val4 = +sample_rate;
    const ptr0 = passArrayF32ToWasm0(samples, wasm.__wbindgen_malloc);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm.decode_fst4_wav_streaming_f32(ptr0, len0, val2, val3, val4, on_result);
    var v5 = getArrayJsValueFromWasm0(ret[0], ret[1]);
    wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
    return v5;
}

/**
 * FT4 sniper-mode decode at a target frequency with optional AP hints.
 * @param {Int16Array | number[]} samples
 * @param {number} target_freq
 * @param {string} callsign
 * @param {string} mycall
 * @param {boolean} eq_on
 * @param {number} sample_rate
 * @returns {DecodedMessage[]}
 */
export function decode_ft4_sniper(samples, target_freq, callsign, mycall, eq_on, sample_rate) {
    const val4 = +target_freq;
    const val5 = +eq_on;
    const val6 = +sample_rate;
    let ptr0, len0, ptr1, len1, ptr2, len2;
    try {
        ptr0 = passArray16ToWasm0(samples, wasm.__wbindgen_malloc);
        len0 = WASM_VECTOR_LEN;
        ptr1 = passStringToWasm0(callsign, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        len1 = WASM_VECTOR_LEN;
        ptr2 = passStringToWasm0(mycall, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        len2 = WASM_VECTOR_LEN;
    } catch (e) {
        if (ptr2) { wasm.__wbindgen_free(ptr2, len2 * 1, 1); }
        if (ptr1) { wasm.__wbindgen_free(ptr1, len1 * 1, 1); }
        if (ptr0) { wasm.__wbindgen_free(ptr0, len0 * 2, 2); }
        throw e;
    }
    const ret = wasm.decode_ft4_sniper(ptr0, len0, val4, ptr1, len1, ptr2, len2, val5, val6);
    var v7 = getArrayJsValueFromWasm0(ret[0], ret[1]);
    wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
    return v7;
}

/**
 * f32 variant of [`decode_ft4_sniper`].
 * @param {Float32Array | number[]} samples
 * @param {number} target_freq
 * @param {string} callsign
 * @param {string} mycall
 * @param {boolean} eq_on
 * @param {number} sample_rate
 * @returns {DecodedMessage[]}
 */
export function decode_ft4_sniper_f32(samples, target_freq, callsign, mycall, eq_on, sample_rate) {
    const val4 = +target_freq;
    const val5 = +eq_on;
    const val6 = +sample_rate;
    let ptr0, len0, ptr1, len1, ptr2, len2;
    try {
        ptr0 = passArrayF32ToWasm0(samples, wasm.__wbindgen_malloc);
        len0 = WASM_VECTOR_LEN;
        ptr1 = passStringToWasm0(callsign, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        len1 = WASM_VECTOR_LEN;
        ptr2 = passStringToWasm0(mycall, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        len2 = WASM_VECTOR_LEN;
    } catch (e) {
        if (ptr2) { wasm.__wbindgen_free(ptr2, len2 * 1, 1); }
        if (ptr1) { wasm.__wbindgen_free(ptr1, len1 * 1, 1); }
        if (ptr0) { wasm.__wbindgen_free(ptr0, len0 * 4, 4); }
        throw e;
    }
    const ret = wasm.decode_ft4_sniper_f32(ptr0, len0, val4, ptr1, len1, ptr2, len2, val5, val6);
    var v7 = getArrayJsValueFromWasm0(ret[0], ret[1]);
    wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
    return v7;
}

/**
 * Decode a 7.5-second FT4 slot (wide-band scan, single pass).
 * @param {Int16Array | number[]} samples
 * @param {number} strictness
 * @param {number} sample_rate
 * @returns {DecodedMessage[]}
 */
export function decode_ft4_wav(samples, strictness, sample_rate) {
    const val2 = +strictness;
    const val3 = +sample_rate;
    const ptr0 = passArray16ToWasm0(samples, wasm.__wbindgen_malloc);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm.decode_ft4_wav(ptr0, len0, val2, val3);
    var v4 = getArrayJsValueFromWasm0(ret[0], ret[1]);
    wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
    return v4;
}

/**
 * f32 variant of [`decode_ft4_wav`].
 * @param {Float32Array | number[]} samples
 * @param {number} strictness
 * @param {number} sample_rate
 * @returns {DecodedMessage[]}
 */
export function decode_ft4_wav_f32(samples, strictness, sample_rate) {
    const val2 = +strictness;
    const val3 = +sample_rate;
    const ptr0 = passArrayF32ToWasm0(samples, wasm.__wbindgen_malloc);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm.decode_ft4_wav_f32(ptr0, len0, val2, val3);
    var v4 = getArrayJsValueFromWasm0(ret[0], ret[1]);
    wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
    return v4;
}

/**
 * FT4 multi-pass subtract decode (SIC) for crowded slots. `profile`
 * (0=Fast/1=Normal/2=Deep) picks both strictness and SIC round count.
 * @param {Int16Array | number[]} samples
 * @param {number} profile
 * @param {number} sample_rate
 * @returns {DecodedMessage[]}
 */
export function decode_ft4_wav_subtract(samples, profile, sample_rate) {
    const val2 = +profile;
    const val3 = +sample_rate;
    const ptr0 = passArray16ToWasm0(samples, wasm.__wbindgen_malloc);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm.decode_ft4_wav_subtract(ptr0, len0, val2, val3);
    var v4 = getArrayJsValueFromWasm0(ret[0], ret[1]);
    wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
    return v4;
}

/**
 * f32 variant of [`decode_ft4_wav_subtract`].
 * @param {Float32Array | number[]} samples
 * @param {number} profile
 * @param {number} sample_rate
 * @returns {DecodedMessage[]}
 */
export function decode_ft4_wav_subtract_f32(samples, profile, sample_rate) {
    const val2 = +profile;
    const val3 = +sample_rate;
    const ptr0 = passArrayF32ToWasm0(samples, wasm.__wbindgen_malloc);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm.decode_ft4_wav_subtract_f32(ptr0, len0, val2, val3);
    var v4 = getArrayJsValueFromWasm0(ret[0], ret[1]);
    wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
    return v4;
}

/**
 * Streaming sibling of [`decode_ft4_wav_subtract`]: `on_result(msg)` once per
 * accepted candidate as it is found.
 * @param {Int16Array | number[]} samples
 * @param {number} profile
 * @param {number} sample_rate
 * @param {Function} on_result
 * @returns {DecodedMessage[]}
 */
export function decode_ft4_wav_subtract_streaming(samples, profile, sample_rate, on_result) {
    const val2 = +profile;
    const val3 = +sample_rate;
    const ptr0 = passArray16ToWasm0(samples, wasm.__wbindgen_malloc);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm.decode_ft4_wav_subtract_streaming(ptr0, len0, val2, val3, on_result);
    var v4 = getArrayJsValueFromWasm0(ret[0], ret[1]);
    wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
    return v4;
}

/**
 * f32 variant of [`decode_ft4_wav_subtract_streaming`].
 * @param {Float32Array | number[]} samples
 * @param {number} profile
 * @param {number} sample_rate
 * @param {Function} on_result
 * @returns {DecodedMessage[]}
 */
export function decode_ft4_wav_subtract_streaming_f32(samples, profile, sample_rate, on_result) {
    const val2 = +profile;
    const val3 = +sample_rate;
    const ptr0 = passArrayF32ToWasm0(samples, wasm.__wbindgen_malloc);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm.decode_ft4_wav_subtract_streaming_f32(ptr0, len0, val2, val3, on_result);
    var v4 = getArrayJsValueFromWasm0(ret[0], ret[1]);
    wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
    return v4;
}

/**
 * Phase 1 decode (i16): fast single-pass decode. Caches the audio for
 * [`decode_phase2`]. Panics in Phase 2 if this was not called first.
 * @param {Int16Array | number[]} samples
 * @param {number} sample_rate
 * @returns {DecodedMessage[]}
 */
export function decode_phase1(samples, sample_rate) {
    const val2 = +sample_rate;
    const ptr0 = passArray16ToWasm0(samples, wasm.__wbindgen_malloc);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm.decode_phase1(ptr0, len0, val2);
    var v3 = getArrayJsValueFromWasm0(ret[0], ret[1]);
    wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
    return v3;
}

/**
 * f32 variant of [`decode_phase1`] for the live AudioWorklet path.
 * @param {Float32Array | number[]} samples
 * @param {number} sample_rate
 * @returns {DecodedMessage[]}
 */
export function decode_phase1_f32(samples, sample_rate) {
    const val2 = +sample_rate;
    const ptr0 = passArrayF32ToWasm0(samples, wasm.__wbindgen_malloc);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm.decode_phase1_f32(ptr0, len0, val2);
    var v3 = getArrayJsValueFromWasm0(ret[0], ret[1]);
    wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
    return v3;
}

/**
 * Streaming Phase 1 (i16): `on_result(msg)` once per accepted candidate as
 * found, in addition to returning the full batch.
 * @param {Int16Array | number[]} samples
 * @param {number} sample_rate
 * @param {Function} on_result
 * @returns {DecodedMessage[]}
 */
export function decode_phase1_streaming(samples, sample_rate, on_result) {
    const val2 = +sample_rate;
    const ptr0 = passArray16ToWasm0(samples, wasm.__wbindgen_malloc);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm.decode_phase1_streaming(ptr0, len0, val2, on_result);
    var v3 = getArrayJsValueFromWasm0(ret[0], ret[1]);
    wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
    return v3;
}

/**
 * Streaming Phase 1 (f32), for the live AudioWorklet path.
 * @param {Float32Array | number[]} samples
 * @param {number} sample_rate
 * @param {Function} on_result
 * @returns {DecodedMessage[]}
 */
export function decode_phase1_streaming_f32(samples, sample_rate, on_result) {
    const val2 = +sample_rate;
    const ptr0 = passArrayF32ToWasm0(samples, wasm.__wbindgen_malloc);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm.decode_phase1_streaming_f32(ptr0, len0, val2, on_result);
    var v3 = getArrayJsValueFromWasm0(ret[0], ret[1]);
    wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
    return v3;
}

/**
 * Phase 2 decode: SIC, strength picked by the GUI decode-profile level
 * (see `ft8_sic`). Returns only messages Phase 1 did not find.
 * @param {number} profile
 * @returns {DecodedMessage[]}
 */
export function decode_phase2(profile) {
    const ret = wasm.decode_phase2(profile);
    var v1 = getArrayJsValueFromWasm0(ret[0], ret[1]);
    wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
    return v1;
}

/**
 * f32 variant of [`decode_phase2`].
 * @param {number} profile
 * @returns {DecodedMessage[]}
 */
export function decode_phase2_f32(profile) {
    const ret = wasm.decode_phase2_f32(profile);
    var v1 = getArrayJsValueFromWasm0(ret[0], ret[1]);
    wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
    return v1;
}

/**
 * Streaming Phase 2: `on_result(msg)` once per newly found SIC candidate.
 * @param {number} profile
 * @param {Function} on_result
 * @returns {DecodedMessage[]}
 */
export function decode_phase2_streaming(profile, on_result) {
    const ret = wasm.decode_phase2_streaming(profile, on_result);
    var v1 = getArrayJsValueFromWasm0(ret[0], ret[1]);
    wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
    return v1;
}

/**
 * Streaming Phase 2 (f32 twin of [`decode_phase2_streaming`]).
 * @param {number} profile
 * @param {Function} on_result
 * @returns {DecodedMessage[]}
 */
export function decode_phase2_streaming_f32(profile, on_result) {
    const ret = wasm.decode_phase2_streaming_f32(profile, on_result);
    var v1 = getArrayJsValueFromWasm0(ret[0], ret[1]);
    wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
    return v1;
}

/**
 * Plain Q65 BP decode. i16 audio variant.
 * @param {Int16Array | number[]} samples
 * @param {number} submode
 * @param {number} sample_rate
 * @returns {DecodedMessage[]}
 */
export function decode_q65_wav(samples, submode, sample_rate) {
    const val2 = +submode;
    const val3 = +sample_rate;
    const ptr0 = passArray16ToWasm0(samples, wasm.__wbindgen_malloc);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm.decode_q65_wav(ptr0, len0, val2, val3);
    var v4 = getArrayJsValueFromWasm0(ret[0], ret[1]);
    wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
    return v4;
}

/**
 * Plain Q65 BP decode (basic AWGN strategy). f32 audio.
 * @param {Float32Array | number[]} samples
 * @param {number} submode
 * @param {number} sample_rate
 * @returns {DecodedMessage[]}
 */
export function decode_q65_wav_f32(samples, submode, sample_rate) {
    const val2 = +submode;
    const val3 = +sample_rate;
    const ptr0 = passArrayF32ToWasm0(samples, wasm.__wbindgen_malloc);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm.decode_q65_wav_f32(ptr0, len0, val2, val3);
    var v4 = getArrayJsValueFromWasm0(ret[0], ret[1]);
    wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
    return v4;
}

/**
 * i16 variant of [`decode_q65_wav_fading_f32`].
 * @param {Int16Array | number[]} samples
 * @param {number} submode
 * @param {number} b90_ts
 * @param {number} model
 * @param {number} sample_rate
 * @returns {DecodedMessage[]}
 */
export function decode_q65_wav_fading(samples, submode, b90_ts, model, sample_rate) {
    const val2 = +submode;
    const val3 = +b90_ts;
    const val4 = +model;
    const val5 = +sample_rate;
    const ptr0 = passArray16ToWasm0(samples, wasm.__wbindgen_malloc);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm.decode_q65_wav_fading(ptr0, len0, val2, val3, val4, val5);
    var v6 = getArrayJsValueFromWasm0(ret[0], ret[1]);
    wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
    return v6;
}

/**
 * Q65 fast-fading metric decode (high-Doppler EME).
 *
 * `b90_ts` is the spread-bandwidth × symbol-period dimensionless product.
 * Calibrated test values: 3 (light), 8 (moderate), 15 (heavy / 10+ GHz EME).
 * `model`: 0 = Gaussian, 1 = Lorentzian.
 * @param {Float32Array | number[]} samples
 * @param {number} submode
 * @param {number} b90_ts
 * @param {number} model
 * @param {number} sample_rate
 * @returns {DecodedMessage[]}
 */
export function decode_q65_wav_fading_f32(samples, submode, b90_ts, model, sample_rate) {
    const val2 = +submode;
    const val3 = +b90_ts;
    const val4 = +model;
    const val5 = +sample_rate;
    const ptr0 = passArrayF32ToWasm0(samples, wasm.__wbindgen_malloc);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm.decode_q65_wav_fading_f32(ptr0, len0, val2, val3, val4, val5);
    var v6 = getArrayJsValueFromWasm0(ret[0], ret[1]);
    wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
    return v6;
}

/**
 * Streaming sibling of [`decode_q65_wav_fading`].
 * @param {Int16Array | number[]} samples
 * @param {number} submode
 * @param {number} b90_ts
 * @param {number} model
 * @param {number} sample_rate
 * @param {Function} on_result
 * @returns {DecodedMessage[]}
 */
export function decode_q65_wav_fading_streaming(samples, submode, b90_ts, model, sample_rate, on_result) {
    const val2 = +submode;
    const val3 = +b90_ts;
    const val4 = +model;
    const val5 = +sample_rate;
    const ptr0 = passArray16ToWasm0(samples, wasm.__wbindgen_malloc);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm.decode_q65_wav_fading_streaming(ptr0, len0, val2, val3, val4, val5, on_result);
    var v6 = getArrayJsValueFromWasm0(ret[0], ret[1]);
    wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
    return v6;
}

/**
 * f32 variant of [`decode_q65_wav_fading_streaming`].
 * @param {Float32Array | number[]} samples
 * @param {number} submode
 * @param {number} b90_ts
 * @param {number} model
 * @param {number} sample_rate
 * @param {Function} on_result
 * @returns {DecodedMessage[]}
 */
export function decode_q65_wav_fading_streaming_f32(samples, submode, b90_ts, model, sample_rate, on_result) {
    const val2 = +submode;
    const val3 = +b90_ts;
    const val4 = +model;
    const val5 = +sample_rate;
    const ptr0 = passArrayF32ToWasm0(samples, wasm.__wbindgen_malloc);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm.decode_q65_wav_fading_streaming_f32(ptr0, len0, val2, val3, val4, val5, on_result);
    var v6 = getArrayJsValueFromWasm0(ret[0], ret[1]);
    wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
    return v6;
}

/**
 * Streaming sibling of [`decode_q65_wav`]: `on_result(msg)` per accepted candidate.
 * @param {Int16Array | number[]} samples
 * @param {number} submode
 * @param {number} sample_rate
 * @param {Function} on_result
 * @returns {DecodedMessage[]}
 */
export function decode_q65_wav_streaming(samples, submode, sample_rate, on_result) {
    const val2 = +submode;
    const val3 = +sample_rate;
    const ptr0 = passArray16ToWasm0(samples, wasm.__wbindgen_malloc);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm.decode_q65_wav_streaming(ptr0, len0, val2, val3, on_result);
    var v4 = getArrayJsValueFromWasm0(ret[0], ret[1]);
    wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
    return v4;
}

/**
 * f32 variant of [`decode_q65_wav_streaming`].
 * @param {Float32Array | number[]} samples
 * @param {number} submode
 * @param {number} sample_rate
 * @param {Function} on_result
 * @returns {DecodedMessage[]}
 */
export function decode_q65_wav_streaming_f32(samples, submode, sample_rate, on_result) {
    const val2 = +submode;
    const val3 = +sample_rate;
    const ptr0 = passArrayF32ToWasm0(samples, wasm.__wbindgen_malloc);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm.decode_q65_wav_streaming_f32(ptr0, len0, val2, val3, on_result);
    var v4 = getArrayJsValueFromWasm0(ret[0], ret[1]);
    wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
    return v4;
}

/**
 * @param {Int16Array | number[]} samples
 * @param {number} target_freq
 * @param {string} callsign
 * @param {string} grid
 * @param {string} mycall
 * @param {boolean} eq_on
 * @param {number} sample_rate
 * @returns {DecodedMessage[]}
 */
export function decode_sniper(samples, target_freq, callsign, grid, mycall, eq_on, sample_rate) {
    const val5 = +target_freq;
    const val6 = +eq_on;
    const val7 = +sample_rate;
    let ptr0, len0, ptr1, len1, ptr2, len2, ptr3, len3;
    try {
        ptr0 = passArray16ToWasm0(samples, wasm.__wbindgen_malloc);
        len0 = WASM_VECTOR_LEN;
        ptr1 = passStringToWasm0(callsign, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        len1 = WASM_VECTOR_LEN;
        ptr2 = passStringToWasm0(grid, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        len2 = WASM_VECTOR_LEN;
        ptr3 = passStringToWasm0(mycall, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        len3 = WASM_VECTOR_LEN;
    } catch (e) {
        if (ptr3) { wasm.__wbindgen_free(ptr3, len3 * 1, 1); }
        if (ptr2) { wasm.__wbindgen_free(ptr2, len2 * 1, 1); }
        if (ptr1) { wasm.__wbindgen_free(ptr1, len1 * 1, 1); }
        if (ptr0) { wasm.__wbindgen_free(ptr0, len0 * 2, 2); }
        throw e;
    }
    const ret = wasm.decode_sniper(ptr0, len0, val5, ptr1, len1, ptr2, len2, ptr3, len3, val6, val7);
    var v8 = getArrayJsValueFromWasm0(ret[0], ret[1]);
    wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
    return v8;
}

/**
 * f32 variant of [`decode_sniper`].
 * @param {Float32Array | number[]} samples
 * @param {number} target_freq
 * @param {string} callsign
 * @param {string} grid
 * @param {string} mycall
 * @param {boolean} eq_on
 * @param {number} sample_rate
 * @returns {DecodedMessage[]}
 */
export function decode_sniper_f32(samples, target_freq, callsign, grid, mycall, eq_on, sample_rate) {
    const val5 = +target_freq;
    const val6 = +eq_on;
    const val7 = +sample_rate;
    let ptr0, len0, ptr1, len1, ptr2, len2, ptr3, len3;
    try {
        ptr0 = passArrayF32ToWasm0(samples, wasm.__wbindgen_malloc);
        len0 = WASM_VECTOR_LEN;
        ptr1 = passStringToWasm0(callsign, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        len1 = WASM_VECTOR_LEN;
        ptr2 = passStringToWasm0(grid, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        len2 = WASM_VECTOR_LEN;
        ptr3 = passStringToWasm0(mycall, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        len3 = WASM_VECTOR_LEN;
    } catch (e) {
        if (ptr3) { wasm.__wbindgen_free(ptr3, len3 * 1, 1); }
        if (ptr2) { wasm.__wbindgen_free(ptr2, len2 * 1, 1); }
        if (ptr1) { wasm.__wbindgen_free(ptr1, len1 * 1, 1); }
        if (ptr0) { wasm.__wbindgen_free(ptr0, len0 * 4, 4); }
        throw e;
    }
    const ret = wasm.decode_sniper_f32(ptr0, len0, val5, ptr1, len1, ptr2, len2, ptr3, len3, val6, val7);
    var v8 = getArrayJsValueFromWasm0(ret[0], ret[1]);
    wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
    return v8;
}

/**
 * Decode a 15-second FT8 audio frame (wide-band scan, single pass).
 *
 * `sample_rate` — input PCM sample rate in Hz; non-12 000 Hz is resampled.
 * @param {Int16Array | number[]} samples
 * @param {number} strictness
 * @param {number} sample_rate
 * @returns {DecodedMessage[]}
 */
export function decode_wav(samples, strictness, sample_rate) {
    const val2 = +strictness;
    const val3 = +sample_rate;
    const ptr0 = passArray16ToWasm0(samples, wasm.__wbindgen_malloc);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm.decode_wav(ptr0, len0, val2, val3);
    var v4 = getArrayJsValueFromWasm0(ret[0], ret[1]);
    wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
    return v4;
}

/**
 * f32 variant of [`decode_wav`].
 * @param {Float32Array | number[]} samples
 * @param {number} strictness
 * @param {number} sample_rate
 * @returns {DecodedMessage[]}
 */
export function decode_wav_f32(samples, strictness, sample_rate) {
    const val2 = +strictness;
    const val3 = +sample_rate;
    const ptr0 = passArrayF32ToWasm0(samples, wasm.__wbindgen_malloc);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm.decode_wav_f32(ptr0, len0, val2, val3);
    var v4 = getArrayJsValueFromWasm0(ret[0], ret[1]);
    wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
    return v4;
}

/**
 * Decode with iterative signal subtraction.
 * @param {Int16Array | number[]} samples
 * @param {number} strictness
 * @param {number} sample_rate
 * @returns {DecodedMessage[]}
 */
export function decode_wav_subtract(samples, strictness, sample_rate) {
    const val2 = +strictness;
    const val3 = +sample_rate;
    const ptr0 = passArray16ToWasm0(samples, wasm.__wbindgen_malloc);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm.decode_wav_subtract(ptr0, len0, val2, val3);
    var v4 = getArrayJsValueFromWasm0(ret[0], ret[1]);
    wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
    return v4;
}

/**
 * f32 variant of [`decode_wav_subtract`].
 * @param {Float32Array | number[]} samples
 * @param {number} strictness
 * @param {number} sample_rate
 * @returns {DecodedMessage[]}
 */
export function decode_wav_subtract_f32(samples, strictness, sample_rate) {
    const val2 = +strictness;
    const val3 = +sample_rate;
    const ptr0 = passArrayF32ToWasm0(samples, wasm.__wbindgen_malloc);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm.decode_wav_subtract_f32(ptr0, len0, val2, val3);
    var v4 = getArrayJsValueFromWasm0(ret[0], ret[1]);
    wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
    return v4;
}

/**
 * Decode a 120-s WSPR slot. Non-12 kHz input is auto-resampled.
 * @param {Int16Array | number[]} samples
 * @param {number} sample_rate
 * @returns {DecodedMessage[]}
 */
export function decode_wspr_wav(samples, sample_rate) {
    const val2 = +sample_rate;
    const ptr0 = passArray16ToWasm0(samples, wasm.__wbindgen_malloc);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm.decode_wspr_wav(ptr0, len0, val2);
    var v3 = getArrayJsValueFromWasm0(ret[0], ret[1]);
    wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
    return v3;
}

/**
 * f32 variant of [`decode_wspr_wav`].
 * @param {Float32Array | number[]} samples
 * @param {number} sample_rate
 * @returns {DecodedMessage[]}
 */
export function decode_wspr_wav_f32(samples, sample_rate) {
    const val2 = +sample_rate;
    const ptr0 = passArrayF32ToWasm0(samples, wasm.__wbindgen_malloc);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm.decode_wspr_wav_f32(ptr0, len0, val2);
    var v3 = getArrayJsValueFromWasm0(ret[0], ret[1]);
    wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
    return v3;
}

/**
 * Streaming sibling of [`decode_wspr_wav`]: `on_result(msg)` per accepted candidate.
 * @param {Int16Array | number[]} samples
 * @param {number} sample_rate
 * @param {Function} on_result
 * @returns {DecodedMessage[]}
 */
export function decode_wspr_wav_streaming(samples, sample_rate, on_result) {
    const val2 = +sample_rate;
    const ptr0 = passArray16ToWasm0(samples, wasm.__wbindgen_malloc);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm.decode_wspr_wav_streaming(ptr0, len0, val2, on_result);
    var v3 = getArrayJsValueFromWasm0(ret[0], ret[1]);
    wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
    return v3;
}

/**
 * f32 variant of [`decode_wspr_wav_streaming`].
 * @param {Float32Array | number[]} samples
 * @param {number} sample_rate
 * @param {Function} on_result
 * @returns {DecodedMessage[]}
 */
export function decode_wspr_wav_streaming_f32(samples, sample_rate, on_result) {
    const val2 = +sample_rate;
    const ptr0 = passArrayF32ToWasm0(samples, wasm.__wbindgen_malloc);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm.decode_wspr_wav_streaming_f32(ptr0, len0, val2, on_result);
    var v3 = getArrayJsValueFromWasm0(ret[0], ret[1]);
    wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
    return v3;
}

/**
 * Encode a free-text FT8 message (Type 0, n3=0) as audio samples.
 *
 * `text` — up to 13 characters from the FT8 free-text alphabet.
 * @param {string} text
 * @param {number} freq_hz
 * @returns {Float32Array}
 */
export function encode_free_text(text, freq_hz) {
    const val2 = +freq_hz;
    const ptr0 = passStringToWasm0(text, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm.encode_free_text(ptr0, len0, val2);
    if (ret[3]) {
        throw takeFromExternrefTable0(ret[2]);
    }
    var v3 = getArrayF32FromWasm0(ret[0], ret[1]).slice();
    wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
    return v3;
}

/**
 * Encode a standard FST4 message at the requested sub-mode + audio centre
 * frequency. `submode` 0..=4 picks the T/R period, which selects that
 * sub-mode's own GFSK pulse shaping; the 77-bit message packing is shared
 * with FT4/FT8. Returns 12 kHz f32 PCM at amplitude 1.0.
 * @param {string} call1
 * @param {string} call2
 * @param {string} report
 * @param {number} freq_hz
 * @param {number} submode
 * @returns {Float32Array}
 */
export function encode_fst4(call1, call2, report, freq_hz, submode) {
    const val4 = +freq_hz;
    const val5 = +submode;
    let ptr0, len0, ptr1, len1, ptr2, len2;
    try {
        ptr0 = passStringToWasm0(call1, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        len0 = WASM_VECTOR_LEN;
        ptr1 = passStringToWasm0(call2, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        len1 = WASM_VECTOR_LEN;
        ptr2 = passStringToWasm0(report, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        len2 = WASM_VECTOR_LEN;
    } catch (e) {
        if (ptr2) { wasm.__wbindgen_free(ptr2, len2 * 1, 1); }
        if (ptr1) { wasm.__wbindgen_free(ptr1, len1 * 1, 1); }
        if (ptr0) { wasm.__wbindgen_free(ptr0, len0 * 1, 1); }
        throw e;
    }
    const ret = wasm.encode_fst4(ptr0, len0, ptr1, len1, ptr2, len2, val4, val5);
    if (ret[3]) {
        throw takeFromExternrefTable0(ret[2]);
    }
    var v6 = getArrayF32FromWasm0(ret[0], ret[1]).slice();
    wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
    return v6;
}

/**
 * Encode an FT4 standard message (CALL1 CALL2 GRID/REPORT) as 12 kHz PCM.
 * @param {string} call1
 * @param {string} call2
 * @param {string} report
 * @param {number} freq_hz
 * @returns {Float32Array}
 */
export function encode_ft4(call1, call2, report, freq_hz) {
    const val4 = +freq_hz;
    let ptr0, len0, ptr1, len1, ptr2, len2;
    try {
        ptr0 = passStringToWasm0(call1, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        len0 = WASM_VECTOR_LEN;
        ptr1 = passStringToWasm0(call2, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        len1 = WASM_VECTOR_LEN;
        ptr2 = passStringToWasm0(report, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        len2 = WASM_VECTOR_LEN;
    } catch (e) {
        if (ptr2) { wasm.__wbindgen_free(ptr2, len2 * 1, 1); }
        if (ptr1) { wasm.__wbindgen_free(ptr1, len1 * 1, 1); }
        if (ptr0) { wasm.__wbindgen_free(ptr0, len0 * 1, 1); }
        throw e;
    }
    const ret = wasm.encode_ft4(ptr0, len0, ptr1, len1, ptr2, len2, val4);
    if (ret[3]) {
        throw takeFromExternrefTable0(ret[2]);
    }
    var v5 = getArrayF32FromWasm0(ret[0], ret[1]).slice();
    wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
    return v5;
}

/**
 * Encode a free-text FT4 message (up to 13 chars from the FT8 alphabet).
 * @param {string} text
 * @param {number} freq_hz
 * @returns {Float32Array}
 */
export function encode_ft4_free_text(text, freq_hz) {
    const val2 = +freq_hz;
    const ptr0 = passStringToWasm0(text, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm.encode_ft4_free_text(ptr0, len0, val2);
    if (ret[3]) {
        throw takeFromExternrefTable0(ret[2]);
    }
    var v3 = getArrayF32FromWasm0(ret[0], ret[1]).slice();
    wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
    return v3;
}

/**
 * @param {string} call1
 * @param {string} call2
 * @param {string} report
 * @param {number} freq_hz
 * @returns {Float32Array}
 */
export function encode_ft8(call1, call2, report, freq_hz) {
    const val4 = +freq_hz;
    let ptr0, len0, ptr1, len1, ptr2, len2;
    try {
        ptr0 = passStringToWasm0(call1, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        len0 = WASM_VECTOR_LEN;
        ptr1 = passStringToWasm0(call2, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        len1 = WASM_VECTOR_LEN;
        ptr2 = passStringToWasm0(report, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        len2 = WASM_VECTOR_LEN;
    } catch (e) {
        if (ptr2) { wasm.__wbindgen_free(ptr2, len2 * 1, 1); }
        if (ptr1) { wasm.__wbindgen_free(ptr1, len1 * 1, 1); }
        if (ptr0) { wasm.__wbindgen_free(ptr0, len0 * 1, 1); }
        throw e;
    }
    const ret = wasm.encode_ft8(ptr0, len0, ptr1, len1, ptr2, len2, val4);
    if (ret[3]) {
        throw takeFromExternrefTable0(ret[2]);
    }
    var v5 = getArrayF32FromWasm0(ret[0], ret[1]).slice();
    wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
    return v5;
}

/**
 * Encode a standard Q65 message (`<call1> <call2> <grid_or_report>`)
 * at the requested sub-mode + audio centre frequency. Returns 12 kHz
 * f32 PCM at amplitude 0.3.
 * @param {string} call1
 * @param {string} call2
 * @param {string} grid_or_report
 * @param {number} freq_hz
 * @param {number} submode
 * @returns {Float32Array}
 */
export function encode_q65(call1, call2, grid_or_report, freq_hz, submode) {
    const val4 = +freq_hz;
    const val5 = +submode;
    let ptr0, len0, ptr1, len1, ptr2, len2;
    try {
        ptr0 = passStringToWasm0(call1, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        len0 = WASM_VECTOR_LEN;
        ptr1 = passStringToWasm0(call2, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        len1 = WASM_VECTOR_LEN;
        ptr2 = passStringToWasm0(grid_or_report, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        len2 = WASM_VECTOR_LEN;
    } catch (e) {
        if (ptr2) { wasm.__wbindgen_free(ptr2, len2 * 1, 1); }
        if (ptr1) { wasm.__wbindgen_free(ptr1, len1 * 1, 1); }
        if (ptr0) { wasm.__wbindgen_free(ptr0, len0 * 1, 1); }
        throw e;
    }
    const ret = wasm.encode_q65(ptr0, len0, ptr1, len1, ptr2, len2, val4, val5);
    if (ret[3]) {
        throw takeFromExternrefTable0(ret[2]);
    }
    var v6 = getArrayF32FromWasm0(ret[0], ret[1]).slice();
    wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
    return v6;
}

/**
 * Encode a Type-1 WSPR beacon transmission — callsign + 4-character
 * grid + power in dBm — as 12 kHz f32 PCM at amplitude 1.0.
 * 162 symbols x 8192 samples = 1 327 104 samples, 110.6 s.
 *
 * Two things here were wrong while this function had no caller, and
 * both would have been silent on the air rather than obvious:
 *
 * **`freq_hz` is the centre of the 4-tone group**, matching what the
 * operator dials and what WSJT-X's Tx-frequency spin box means.
 * mfsk-core's synthesiser takes tone 0, so the 1.5 x spacing offset is
 * applied here exactly as `mainwindow.cpp` does it:
 *
 * ```text
 * Q_EMIT sendMessage (m_mode, NUM_WSPR_SYMBOLS, 8192.0,
 *                     ui->TxFreqSpinBox->value() - 1.5 * 12000 / 8192, ...
 * ```
 *
 * This previously passed `freq_hz` straight through as tone 0, putting
 * the signal 2.2 Hz above where it was dialled. Invisible on a
 * waterfall; not invisible in a mode whose entire occupied bandwidth
 * is 6 Hz inside a 200 Hz sub-band.
 *
 * **Amplitude is 1.0**, like `encode_ft8`/`encode_ft4`/`encode_q65`/
 * `encode_fst4`. It was 0.3, which would have put WSPR 10.5 dB below
 * every other mode at the same TX-gain slider position, and made
 * `AudioOutput.peakLevel`'s pre-gain meter read 30 % at full drive.
 * Level belongs to the slider, not to the encoder.
 *
 * No GFSK symbol shaping, deliberately — WSJT-X passes a positive
 * `toneSpacing` for WSPR, selecting `Modulator::modulate`'s plain
 * CPFSK branch rather than the pre-computed filtered-waveform branch
 * FT8/FT4/FST4 use. See `app.js`'s `encodeTx` for the full note. The
 * burst envelope *is* ramped, by mfsk-core 47f0e63
 * (`engine::dsp::envelope`, issue #259); without it the 110.6 s burst
 * would begin and end on a step discontinuity.
 *
 * Errors if the arguments cannot fit the Type-1 layout. Note WSPR
 * takes a **4-character** grid — callers must truncate 6-character
 * locators.
 * @param {string} callsign
 * @param {string} grid
 * @param {number} power_dbm
 * @param {number} freq_hz
 * @returns {Float32Array}
 */
export function encode_wspr(callsign, grid, power_dbm, freq_hz) {
    const val3 = +power_dbm;
    const val4 = +freq_hz;
    let ptr0, len0, ptr1, len1;
    try {
        ptr0 = passStringToWasm0(callsign, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        len0 = WASM_VECTOR_LEN;
        ptr1 = passStringToWasm0(grid, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        len1 = WASM_VECTOR_LEN;
    } catch (e) {
        if (ptr1) { wasm.__wbindgen_free(ptr1, len1 * 1, 1); }
        if (ptr0) { wasm.__wbindgen_free(ptr0, len0 * 1, 1); }
        throw e;
    }
    const ret = wasm.encode_wspr(ptr0, len0, ptr1, len1, val3, val4);
    if (ret[3]) {
        throw takeFromExternrefTable0(ret[2]);
    }
    var v5 = getArrayF32FromWasm0(ret[0], ret[1]).slice();
    wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
    return v5;
}

/**
 * Give the next decode a wall-clock budget of `ms` milliseconds from now.
 *
 * mfsk-core stops starting new candidates once its budget predicate returns
 * `false` (a candidate already running finishes), and keeps what it found.
 * The crate has no clock of its own on wasm32-unknown-unknown — `Instant`
 * is unimplemented there — so the clock is `Date.now()` here. Consumed by
 * the next decode and then cleared; call it again for each decode that
 * should be budgeted. `ms <= 0` means the budget is already spent: the
 * decode starts no candidate beyond what the engine does unconditionally.
 * @param {number} ms
 */
export function set_decode_budget_ms(ms) {
    wasm.set_decode_budget_ms(ms);
}
function __wbg_get_imports() {
    const import0 = {
        __proto__: null,
        __wbg___wbindgen_throw_4c88d8bf264fd984: function(arg0, arg1) {
            throw new Error(getStringFromWasm0(arg0, arg1));
        },
        __wbg_call_a410eb4b59ed5965: function() { return handleError(function (arg0, arg1, arg2) {
            const ret = arg0.call(arg1, arg2);
            return ret;
        }, arguments); },
        __wbg_decodedmessage_new: function(arg0) {
            const ret = DecodedMessage.__wrap(arg0);
            return ret;
        },
        __wbg_now_463ac581d2fc7ea3: function() {
            const ret = Date.now();
            return ret;
        },
        __wbindgen_generic_0000000000000001: function(arg0, arg1) {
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
        "./ft8_web_bg.js": import0,
    };
}

const DecodedMessageFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_decodedmessage_free(ptr, 1));

function addToExternrefTable0(obj) {
    const idx = wasm.__externref_table_alloc();
    wasm.__wbindgen_externrefs.set(idx, obj);
    return idx;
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

let cachedUint16ArrayMemory0 = null;
function getUint16ArrayMemory0() {
    if (cachedUint16ArrayMemory0 === null || cachedUint16ArrayMemory0.byteLength === 0) {
        cachedUint16ArrayMemory0 = new Uint16Array(wasm.memory.buffer);
    }
    return cachedUint16ArrayMemory0;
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

function passArray16ToWasm0(arg, malloc) {
    const ptr = malloc(arg.length * 2, 2) >>> 0;
    getUint16ArrayMemory0().set(arg, ptr / 2);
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
    cachedUint16ArrayMemory0 = null;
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
        module_or_path = new URL('ft8_web_bg.wasm', import.meta.url);
    }
    const imports = __wbg_get_imports();

    if (typeof module_or_path === 'string' || (typeof Request === 'function' && module_or_path instanceof Request) || (typeof URL === 'function' && module_or_path instanceof URL)) {
        module_or_path = fetch(module_or_path);
    }

    const { instance, module } = await __wbg_load(await module_or_path, imports);

    return __wbg_finalize_init(instance, module);
}

export { initSync, __wbg_init as default };
