/* eslint-disable react/prop-types */
import React, { useState } from 'react';

// PUBLIC_INTERFACE
export default function RoomList({ rooms, loading, onRefresh, onJoin, onCreate }) {
  /** List of rooms with join button and create room action */
  const [roomName, setRoomName] = useState('');

  return (
    <div className="room-list">
      <div style={{ padding: 16, borderBottom: '1px solid var(--ocean-border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ fontWeight: 800 }}>Available Rooms</div>
        <div style={{ display: 'flex', gap: 8 }}>
          <input className="input" placeholder="Room name" value={roomName} onChange={(e) => setRoomName(e.target.value)} style={{ width: 200 }} />
          <button className="btn" onClick={() => onCreate(roomName)}>Create</button>
          <button className="btn secondary" onClick={onRefresh}>Refresh</button>
        </div>
      </div>
      {loading ? (
        <div style={{ padding: 16 }} className="text-muted">Loading rooms…</div>
      ) : rooms.length === 0 ? (
        <div style={{ padding: 16 }} className="text-muted">No rooms yet. Create one to get started.</div>
      ) : (
        <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
          {rooms.map((r) => (
            <li key={r.id} className="room-card">
              <div>
                <div style={{ fontWeight: 700 }}>{r.name}</div>
                <div className="text-muted" style={{ fontSize: 13 }}>{r.players}/{r.maxPlayers} players • {r.status}</div>
              </div>
              <div>
                <button className="btn" disabled={r.status === 'full'} onClick={() => onJoin(r.id)}>Join</button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
