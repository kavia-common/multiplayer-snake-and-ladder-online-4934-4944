/* eslint-disable react/prop-types */
import React, { useState } from 'react';
import { apiClient } from '../api/client';

// PUBLIC_INTERFACE
export default function AuthModal({ onClose, onAuthenticated }) {
  /** Modal to handle guest or email login; uses apiClient mock */
  const [mode, setMode] = useState('guest'); // 'guest' | 'email'
  const [nickname, setNickname] = useState('');
  const [email, setEmail] = useState('');
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');

  const submit = async () => {
    setBusy(true); setErr('');
    try {
      if (mode === 'guest') {
        const res = await apiClient.authGuest(nickname || 'Guest');
        onAuthenticated(res);
      } else {
        if (!email.includes('@')) throw new Error('Please enter a valid email');
        const res = await apiClient.authEmail(email);
        onAuthenticated(res);
      }
    } catch (e) {
      setErr(e.message || 'Authentication failed');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label="Authentication">
      <div className="modal">
        <div className="modal-header">
          <div className="modal-title">Sign in to play</div>
          <button className="btn ghost" onClick={onClose}>Close</button>
        </div>
        <div className="modal-body">
          <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
            <button className={`btn ${mode === 'guest' ? '' : 'secondary'}`} onClick={() => setMode('guest')}>Guest</button>
            <button className={`btn ${mode === 'email' ? '' : 'secondary'}`} onClick={() => setMode('email')}>Email</button>
          </div>

          {mode === 'guest' ? (
            <div>
              <label className="text-muted">Nickname</label>
              <input className="input" placeholder="Enter nickname" value={nickname} onChange={(e) => setNickname(e.target.value)} />
            </div>
          ) : (
            <div>
              <label className="text-muted">Email</label>
              <input className="input" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} />
            </div>
          )}

          {err && <div style={{ color: 'var(--ocean-error)', marginTop: 10 }}>{err}</div>}
        </div>
        <div className="modal-footer">
          <button className="btn secondary" onClick={onClose}>Cancel</button>
          <button className="btn" onClick={submit} disabled={busy}>{busy ? 'Please wait…' : 'Continue'}</button>
        </div>
      </div>
    </div>
  );
}
