const WS_BASE = process.env.REACT_APP_WS_BASE || '';

export const SocketEvents = {
  CONNECT: 'connect',
  DISCONNECT: 'disconnect',
  CHAT_MESSAGE: 'chat_message',
  PLAYER_JOINED: 'player_joined',
  PLAYER_LEFT: 'player_left',
  GAME_STATE: 'game_state',
  DICE_ROLL: 'dice_roll',
  TURN_CHANGED: 'turn_changed',
};

/**
 * Lightweight socket client wrapper using native WebSocket
 * Includes a mini event emitter to subscribe to events
 *
 * Note: Ensure backend CORS/WS is configured to accept the frontend origin,
 * and REACT_APP_WS_BASE has no trailing slash.
 */
class SocketClient {
  constructor() {
    this.token = '';
    this.ws = null;
    this.handlers = {};
    this.roomId = null;
  }

  // PUBLIC_INTERFACE
  setToken(token) {
    /** Set bearer token for socket connection auth */
    this.token = token || '';
  }

  _emit(type, payload) {
    const list = this.handlers[type] || [];
    list.forEach(h => {
      try { h(payload); } catch (e) { /* noop */ }
    });
  }

  // PUBLIC_INTERFACE
  on(event, handler) {
    /** Subscribe to a socket event */
    this.handlers[event] = this.handlers[event] || [];
    this.handlers[event].push(handler);
    return () => {
      this.handlers[event] = (this.handlers[event] || []).filter(h => h !== handler);
    };
  }

  // PUBLIC_INTERFACE
  connect(roomId) {
    /** Connect to websocket for a room; reconnects if needed */
    this.roomId = roomId || null;
    if (!WS_BASE) return; // no-op when backend ws not available
    const urlBase = String(WS_BASE || '').replace(/\/$/, '');
    // Pass token via query string; backend can also support subprotocols/headers if needed
    const url = `${urlBase}/ws?roomId=${encodeURIComponent(roomId || '')}&token=${encodeURIComponent(this.token || '')}`;
    this.disconnect();
    try {
      this.ws = new WebSocket(url);
      this.ws.onopen = () => this._emit(SocketEvents.CONNECT);
      this.ws.onclose = () => this._emit(SocketEvents.DISCONNECT);
      this.ws.onerror = () => this._emit(SocketEvents.DISCONNECT);
      this.ws.onmessage = (evt) => {
        try {
          const data = JSON.parse(evt.data);
          if (data && data.type) this._emit(data.type, data.payload);
        } catch {
          // ignore unknown
        }
      };
    } catch {
      // ignore for mock
    }
  }

  // PUBLIC_INTERFACE
  disconnect() {
    /** Disconnect active socket if any */
    if (this.ws) {
      try { this.ws.close(); } catch {}
      this.ws = null;
    }
  }

  // PUBLIC_INTERFACE
  send(type, payload) {
    /** Send a message over ws channel */
    if (this.ws && this.ws.readyState === 1) {
      this.ws.send(JSON.stringify({ type, payload }));
    }
  }

  // PUBLIC_INTERFACE
  joinRoom(roomId) {
    /** Convenience join; connects and subscribes */
    this.connect(roomId);
  }
}

export const socketClient = new SocketClient();
