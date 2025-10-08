const API_BASE = process.env.REACT_APP_API_BASE || '';

/**
 * Simple wrapper around fetch with JSON handling and auth header
 */
class APIClient {
  constructor() {
    this.token = '';
    this.base = (API_BASE || '').replace(/\/$/, '');
  }

  // PUBLIC_INTERFACE
  setToken(token) {
    /** Set bearer token for subsequent API calls */
    this.token = token || '';
  }

  _headers(extra = {}) {
    const headers = {
      'Content-Type': 'application/json',
      ...extra,
    };
    if (this.token) headers['Authorization'] = `Bearer ${this.token}`;
    return headers;
  }

  _join(path) {
    const p = String(path || '');
    // ensure path begins with single slash
    return `${this.base}${p.startsWith('/') ? p : `/${p}`}`;
  }

  async _req(path, options = {}) {
    const url = this.base ? this._join(path) : String(path || '');
    const res = await fetch(url, { ...options, headers: this._headers(options.headers || {}) });
    if (!res.ok) {
      let payload;
      try { payload = await res.json(); } catch { payload = { message: res.statusText }; }
      throw new Error(payload.message || `API error ${res.status}`);
    }
    const contentType = res.headers.get('content-type') || '';
    if (contentType.includes('application/json')) return res.json();
    return res.text();
  }

  // PUBLIC_INTERFACE
  async health() {
    /** Health check for backend */
    return this._req('/api/health', { method: 'GET' });
  }

  // PUBLIC_INTERFACE
  async authGuest(nickname) {
    /** Guest login: returns { token, user } */
    // Placeholder: simulate token
    return new Promise((resolve) => {
      setTimeout(() => resolve({
        token: `guest-${Math.random().toString(36).slice(2)}`,
        user: { id: Date.now().toString(), name: nickname || 'Guest' },
      }), 350);
    });
  }

  // PUBLIC_INTERFACE
  async authEmail(email) {
    /** Email login mock */
    return new Promise((resolve) => {
      setTimeout(() => resolve({
        token: `email-${Math.random().toString(36).slice(2)}`,
        user: { id: Date.now().toString(), name: email.split('@')[0], email },
      }), 450);
    });
  }

  // PUBLIC_INTERFACE
  async listRooms() {
    /** Returns a list of rooms (mock) */
    return new Promise((resolve) => {
      setTimeout(() => resolve([
        { id: 'room-1', name: 'Casual #1', players: 2, maxPlayers: 4, status: 'waiting' },
        { id: 'room-2', name: 'Competitive #7', players: 4, maxPlayers: 4, status: 'full' },
      ]), 200);
    });
  }

  // PUBLIC_INTERFACE
  async createRoom(name) {
    /** Create a room (mock) */
    return new Promise((resolve) => setTimeout(() => resolve({ id: `room-${Date.now()}`, name, players: 1, maxPlayers: 4, status: 'waiting' }), 240));
  }

  // PUBLIC_INTERFACE
  async joinRoom(roomId) {
    /** Join a room (mock) */
    return new Promise((resolve) => setTimeout(() => resolve({ ok: true, roomId }), 200));
  }

  // PUBLIC_INTERFACE
  async leaveRoom(roomId) {
    /** Leave a room (mock) */
    return new Promise((resolve) => setTimeout(() => resolve({ ok: true, roomId }), 160));
  }

  // PUBLIC_INTERFACE
  async matchmakingQuickPlay() {
    /** Start matchmaking (mock) */
    return new Promise((resolve) => setTimeout(() => resolve({ matched: true, roomId: `room-${Math.floor(Math.random()*1000)}` }), 800));
  }
}

export const apiClient = new APIClient();
