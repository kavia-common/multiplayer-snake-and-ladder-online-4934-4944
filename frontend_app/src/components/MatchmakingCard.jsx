/* eslint-disable react/prop-types */
import React, { useState } from 'react';

// PUBLIC_INTERFACE
export default function MatchmakingCard({ onQuickPlay }) {
  /** Provides quick matchmaking entry point */
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState('');

  const go = async () => {
    setBusy(true);
    setStatus('Searching for players…');
    try {
      await onQuickPlay();
    } finally {
      setBusy(false);
      setStatus('');
    }
  };

  return (
    <div className="matchmaking-card">
      <div style={{ fontWeight: 800, marginBottom: 8 }}>Quick Play</div>
      <div className="text-muted" style={{ marginBottom: 12 }}>We will match you with available players automatically.</div>
      <button className="btn" onClick={go} disabled={busy}>{busy ? 'Matching…' : 'Find Match'}</button>
      {status && <div style={{ marginTop: 10 }} className="text-muted">{status}</div>}
    </div>
  );
}
