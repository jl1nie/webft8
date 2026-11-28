// SPDX-License-Identifier: Apache-2.0
// Reference transport client. No mfsk-core or generated WASM glue is bundled.
package org.example.webft8reference

import android.content.Context
import android.net.Uri
import android.os.Handler
import android.os.Looper
import android.util.Base64
import android.webkit.WebResourceRequest
import android.webkit.RenderProcessGoneDetail
import android.webkit.WebView
import android.webkit.WebViewClient
import androidx.annotation.MainThread
import androidx.webkit.JavaScriptReplyProxy
import androidx.webkit.WebMessageCompat
import androidx.webkit.WebViewCompat
import androidx.webkit.WebViewFeature
import org.json.JSONObject
import java.util.UUID

@MainThread
class WebFt8Decoder(context: Context, private val endpoint: Uri) {
    data class Message(val text: String, val frequencyHz: Double, val dtSeconds: Double,
                       val snrDb: Double, val hardErrors: Long, val pass: Int)
    data class DecodeResult(val slotStartUnixMs: Long, val messages: List<Message>)
    var onReady: () -> Unit = {}
    var onError: (Throwable) -> Unit = {}
    private val handler = Handler(Looper.getMainLooper())
    private val webView: WebView
    private var replyProxy: JavaScriptReplyProxy? = null
    private var closed = false
    private data class Pending(val id: String, val slot: Long,
                               val completion: (Result<DecodeResult>) -> Unit, val timeout: Runnable)
    private var pending: Pending? = null
    private val readyTimeout = Runnable { if (!closed && replyProxy == null) onError(IllegalStateException("Decoder loading timed out")) }

    init {
        checkMainThread()
        require(endpoint.scheme == "https" && !endpoint.host.isNullOrBlank() && endpoint.userInfo == null)
        require(WebViewFeature.isFeatureSupported(WebViewFeature.WEB_MESSAGE_LISTENER)) {
            "Update Android System WebView: WEB_MESSAGE_LISTENER is required"
        }
        webView = WebView(context)
        webView.settings.javaScriptEnabled = true
        val origin = "https://${endpoint.host}" + if (port(endpoint) == 443) "" else ":${port(endpoint)}"
        // Register BEFORE loadUrl. Never use '*' or expose arbitrary native methods.
        WebViewCompat.addWebMessageListener(webView, "webft8Native", setOf(origin)) {
                _, message, sourceOrigin, isMainFrame, proxy ->
            if (!closed && isMainFrame && sameOrigin(sourceOrigin) && message.type == WebMessageCompat.TYPE_STRING) {
                val text = message.data
                if (text != null) receive(text, proxy)
            }
        }
        webView.webViewClient = object : WebViewClient() {
            @Suppress("DEPRECATION")
            override fun shouldOverrideUrlLoading(view: WebView, url: String): Boolean =
                !allowedNavigation(Uri.parse(url)) // API 23 still uses this overload.
            override fun shouldOverrideUrlLoading(view: WebView, request: WebResourceRequest): Boolean =
                !allowedNavigation(request.url)
            override fun onRenderProcessGone(view: WebView, detail: RenderProcessGoneDetail): Boolean {
                val notify = onError
                close()
                notify(IllegalStateException("Decoder renderer terminated; recreate the client"))
                return true
            }
        }
        handler.postDelayed(readyTimeout, 30_000)
        webView.loadUrl(endpoint.toString())
    }

    /** Raw mono 12000 Hz s16le PCM for one UTC slot, not a WAV file. */
    fun decode(pcm16LE: ByteArray, slotStartUnixMs: Long, completion: (Result<DecodeResult>) -> Unit) {
        checkMainThread()
        val proxy = replyProxy
        if (closed || proxy == null || pending != null) {
            completion(Result.failure(IllegalStateException("Decoder is closed, not ready, or busy")))
            return
        }
        if (pcm16LE.isEmpty() || pcm16LE.size % 2 != 0 || pcm16LE.size > 12_000 * 17 * 2 ||
            slotStartUnixMs !in 0L..9_007_199_254_740_991L) {
            completion(Result.failure(IllegalArgumentException("Invalid PCM or UTC slot start")))
            return
        }
        val id = UUID.randomUUID().toString()
        val request = JSONObject().put("id", id).put("op", "decode").put("mode", "FT8")
            .put("sampleRateHz", 12_000).put("channels", 1).put("format", "s16le")
            .put("slotStartUnixMs", slotStartUnixMs).put("pcmBase64", Base64.encodeToString(pcm16LE, Base64.NO_WRAP))
        val timeout = Runnable { finish(id, Result.failure(IllegalStateException("Decoder request timed out"))) }
        pending = Pending(id, slotStartUnixMs, completion, timeout)
        handler.postDelayed(timeout, 30_000)
        try { proxy.postMessage(request.toString()) }
        catch (error: Exception) { finish(id, Result.failure(error)) }
    }

    private fun receive(text: String, proxy: JavaScriptReplyProxy) {
        try {
            val reply = JSONObject(text)
            when (reply.optString("event")) {
                "ready" -> {
                    require(reply.getInt("apiVersion") == 1)
                    replyProxy = proxy
                    handler.removeCallbacks(readyTimeout)
                    onReady()
                }
                "error" -> {
                    replyProxy = null
                    handler.removeCallbacks(readyTimeout)
                    val error = IllegalStateException(reply.optJSONObject("error")?.optString("message") ?: "Decoder failed")
                    pending?.let { finish(it.id, Result.failure(error)) }
                    onError(error)
                }
                else -> {
                    val current = pending ?: return
                    if (reply.optString("id") != current.id) return // Ignore late replies after a timeout.
                    val result = runCatching {
                        check(reply.optBoolean("ok")) { reply.optJSONObject("error")?.optString("message") ?: "Decoder error" }
                        val slot = reply.getLong("slotStartUnixMs")
                        check(slot == current.slot) { "Reply belongs to another capture slot" }
                        val rows = reply.getJSONArray("messages")
                        val messages = (0 until rows.length()).map { index ->
                            val row = rows.getJSONObject(index)
                            Message(row.getString("message"), row.getDouble("freq_hz"), row.getDouble("dt_sec"),
                                row.getDouble("snr_db"), row.getLong("hard_errors"), row.getInt("pass"))
                        }
                        DecodeResult(slot, messages)
                    }
                    finish(current.id, result)
                }
            }
        } catch (error: Exception) {
            pending?.let { finish(it.id, Result.failure(error)) }
            onError(error)
        }
    }

    private fun finish(id: String, result: Result<DecodeResult>) {
        val current = pending ?: return
        if (current.id != id) return
        pending = null
        handler.removeCallbacks(current.timeout)
        current.completion(result)
    }
    fun close() {
        checkMainThread()
        if (closed) return
        closed = true
        replyProxy = null
        handler.removeCallbacks(readyTimeout)
        pending?.let { finish(it.id, Result.failure(IllegalStateException("Decoder closed"))) }
        WebViewCompat.removeWebMessageListener(webView, "webft8Native")
        webView.destroy()
        onReady = {}
        onError = {}
    }
    private fun allowedNavigation(uri: Uri) = sameOrigin(uri) && uri.path == endpoint.path
    private fun sameOrigin(uri: Uri) = uri.scheme == "https" && uri.host == endpoint.host && port(uri) == port(endpoint)
    private fun port(uri: Uri) = if (uri.port == -1) 443 else uri.port
    private fun checkMainThread() = check(Looper.myLooper() == Looper.getMainLooper()) { "Use the client on the UI thread" }
}
