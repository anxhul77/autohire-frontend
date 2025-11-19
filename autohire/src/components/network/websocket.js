// network/websocket.js
let ws = null;
let listeners = [];
let sendQueue = [];
let isConnecting = false;
const URL = "ws://localhost:8000/ws";
const RECONNECT_MS = 3000;

function safeJsonParse(s) {
  try { return JSON.parse(s); } catch { return null; }
}

export function connectWebSocket() {
  // already open?
  if (ws && ws.readyState === WebSocket.OPEN) return ws;
  if (isConnecting) return ws;

  isConnecting = true;
  ws = new WebSocket(URL);

  ws.onopen = () => {
    console.log("🟢 WebSocket connected");
    isConnecting = false;

    // flush queued sends
    while (sendQueue.length) {
      const msg = sendQueue.shift();
      try { ws.send(JSON.stringify(msg)); }
      catch (e) { console.warn("Failed flush send:", e); break; }
    }
  };

  ws.onmessage = (event) => {
    const msg = safeJsonParse(event.data);
    // log raw for debugging
    console.log("📩 WS EVENT:", msg);
    listeners.forEach((cb) => {
      try { cb(msg); } catch (e) { console.error("WS listener error", e); }
    });
  };

  ws.onclose = (ev) => {
    console.log("🔴 WebSocket disconnected, retrying in", RECONNECT_MS, "ms", ev.reason || "");
    isConnecting = false;
    // try reconnect after delay
    setTimeout(connectWebSocket, RECONNECT_MS);
  };

  ws.onerror = (err) => {
    console.warn("WebSocket error", err);
    // let onclose handle reconnect
  };

  return ws;
}

// send JSON; if socket not open queue it
export function send(msg) {
  try {
    const str = JSON.stringify(msg);
    if (ws && ws.readyState === WebSocket.OPEN) {
      ws.send(str);
    } else {
      // queue until connected
      sendQueue.push(msg);
      connectWebSocket(); // ensure connect attempt
    }
  } catch (e) {
    console.error("WS send error:", e);
  }
}

// local listeners for inbound messages
export function subscribe(callback) {
  if (typeof callback !== "function") return;
  listeners.push(callback);
  return () => unsubscribe(callback);
}

export function unsubscribe(callback) {
  listeners = listeners.filter((cb) => cb !== callback);
}

// convenience: subscribe + connect in one call
export function initAndSubscribe(callback) {
  connectWebSocket();
  subscribe(callback);
  return () => unsubscribe(callback);
}
