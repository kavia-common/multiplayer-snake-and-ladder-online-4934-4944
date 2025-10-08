/* eslint-disable react/prop-types */
import React from 'react';

// PUBLIC_INTERFACE
export default function PlayerList({ players }) {
  /** Displays players in the room with turn indicator */
  return (
    <div>
      <div style={{ fontWeight: 800, marginBottom: 8 }}>Players</div>
      <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
        {players.map((p) => (
          <li key={p.id} style={{ padding: '8px 10px', border: '1px solid var(--ocean-border)', borderRadius: 10, marginBottom: 8, background: p.isTurn ? 'rgba(245, 158, 11, .08)' : '#fff' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                <div style={{ width: 8, height: 8, borderRadius: '50%', background: p.isTurn ? 'var(--ocean-secondary)' : 'var(--ocean-primary)' }} />
                <div>{p.name}</div>
              </div>
              <div className="text-muted" style={{ fontSize: 12 }}>Pos: {p.position}</div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
