import Toast from "react-native-toast-message";

let socket = null;
let isConnected = false;
let reconnectTimer = null;
let reconnectAttempts = 0;
const maxReconnectAttempts = 5;

const listeners = {};

export function initWebSocket(token) {
  if (socket && isConnected) return;

  socket = new WebSocket(`wss://paapi.sayhey.co.in/ws/sayhey?token=${token}`);

  socket.onopen = () => {
    console.log('[WS] Connected');
    isConnected = true;
    reconnectAttempts = 0;
  };

  socket.onclose = (e) => {
    console.warn('[WS] Disconnected:', e.code, e.reason);
    isConnected = false;

    if (reconnectTimer) clearTimeout(reconnectTimer);

    if (reconnectAttempts < maxReconnectAttempts) {
      reconnectTimer = setTimeout(() => {
        reconnectAttempts++;
        console.log(`[WS] Reconnecting... attempt ${reconnectAttempts}`);
        initWebSocket(token);
      }, 3000);
    } else {
      console.warn('[WS] Max reconnect attempts reached.');
    }
  };

  socket.onerror = (err) => {
    console.error('[WS] Error:', JSON.stringify(err, null, 2));
  };

  socket.onmessage = (e) => {
    const raw = e.data?.toString?.() ?? '';

    console.log('WebSocket Message Received: ' + raw);

    Toast.show({
      type: 'info',
      text1: 'WebSocket Message',
      text2: raw,
    });

    const service = parseService(raw);
    listeners[service]?.forEach(cb => cb(raw, parseMessage(raw)));
  };
}

export function sendWSMessage(raw) {
  if (socket?.readyState === WebSocket.OPEN) {
    socket.send(raw);
  } else {
    console.warn('[WS] Not connected');
  }
}

export function subscribeWs(service, callback) {
  if (!listeners[service]) {
    listeners[service] = [];
  }

  // Prevent duplicate callbacks
  if (!listeners[service].includes(callback)) {
    listeners[service].push(callback);
  }
}

export function unsubscribeWs(service, callback) {
  listeners[service] = listeners[service]?.filter(cb => cb !== callback);
}

// --- Utility parsers ---
function parseService(message) {
  const lines = message.split('\n');
  return lines[0]?.split('|')[1] || '';
}

function parseMessage(message) {
  try {
    const jsonLine = message.split('\n')[1];
    return jsonLine ? JSON.parse(jsonLine) : {};
  } catch {
    return null;
  }
}
