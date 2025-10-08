/* eslint-disable react/prop-types */
import React from 'react';
import { getBoardCells } from '../utils/gameHelpers';

// PUBLIC_INTERFACE
export default function GameBoard({ gameState, onRollDice, isMyTurn }) {
  /** Renders a 10x10 board and tokens based on gameState.positions map */
  const cells = getBoardCells();

  return (
    <div className="card" style={{ padding: 12 }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(10, 1fr)', gap: 2 }}>
        {cells.map((c) => {
          const playersHere = Object.entries(gameState.positions || {})
            .filter(([, pos]) => pos === c.index)
            .map(([pid]) => pid);
          return (
            <div key={c.index} style={{
              aspectRatio: '1 / 1',
              border: '1px solid var(--ocean-border)',
              borderRadius: 6,
              background: c.isEvenRow ? 'rgba(37,99,235,0.06)' : '#fff',
              position: 'relative',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 12,
              color: 'var(--ocean-muted)'
            }}>
              {c.index}
              {playersHere.length > 0 && (
                <div style={{ position: 'absolute', bottom: 4, left: 4, display: 'flex', gap: 4 }}>
                  {playersHere.map((pid, idx) => (
                    <div key={pid} title={pid} style={{
                      width: 10, height: 10, borderRadius: '50%',
                      background: idx % 2 === 0 ? 'var(--ocean-primary)' : 'var(--ocean-secondary)'
                    }} />
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
      <div style={{ marginTop: 12, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <span className="badge">Turn</span>{' '}
          <strong>{gameState.turnPlayerName || '—'}</strong>
        </div>
        <button className="btn" onClick={onRollDice} disabled={!isMyTurn}>
          {isMyTurn ? 'Roll Dice' : 'Waiting…'}
        </button>
      </div>
    </div>
  );
}
