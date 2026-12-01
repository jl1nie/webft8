// SPDX-License-Identifier: GPL-3.0-only
// A headless web endpoint. Audio capture and the GUI belong to the host app.
const worker = new Worker(new URL('./native-decoder-worker.js', import.meta.url), { type: 'module' });
let activeId = null;
let disposed = false;

function send(message) {
  const text = JSON.stringify(message);
  if (window.webft8Native?.postMessage) {
    window.webft8Native.postMessage(text); // AndroidX WebMessageListener
  } else if (window.webkit?.messageHandlers?.webft8Native) {
    window.webkit.messageHandlers.webft8Native.postMessage(text); // WKWebView
  }
}

function error(id, code, message) {
  send({ id, ok: false, error: { code, message } });
}

function receive(text) {
  let request;
  try {
    if (typeof text !== 'string' || text.length > 600_000) throw new Error('Request must be a bounded JSON string');
    request = JSON.parse(text);
    if (!request || typeof request.id !== 'string' || request.id.length > 80) throw new Error('A string request ID is required');
  } catch (e) {
    error(request?.id ?? null, 'INVALID_REQUEST', String(e.message));
    return;
  }
  if (disposed) {
    error(request.id, 'CLOSED', 'Create a new decoder endpoint after disposal');
    return;
  }
  if (request.op === 'dispose') {
    disposed = true;
    worker.terminate();
    if (activeId !== null) error(activeId, 'CLOSED', 'Decoder disposed');
    activeId = null;
    send({ id: request.id, ok: true });
    return;
  }
  if (activeId !== null) {
    error(request.id, 'BUSY', 'Only one request may be in flight');
    return;
  }
  activeId = request.id;
  worker.postMessage(request);
}

worker.onmessage = ({ data }) => {
  if (disposed) return;
  if (data.id === activeId) activeId = null;
  send(data);
};
worker.onerror = () => {
  if (disposed) return;
  disposed = true;
  worker.terminate();
  if (activeId !== null) error(activeId, 'WORKER_FAILED', 'Recreate the decoder after a worker failure');
  activeId = null;
  send({ event: 'error', error: { code: 'WORKER_FAILED', message: 'Decoder worker failed' } });
};

window.webft8Decoder = { receive }; // iOS invokes this with a separate string argument.
if (window.webft8Native) window.webft8Native.onmessage = event => receive(event.data);
window.addEventListener('pagehide', () => { disposed = true; worker.terminate(); });
