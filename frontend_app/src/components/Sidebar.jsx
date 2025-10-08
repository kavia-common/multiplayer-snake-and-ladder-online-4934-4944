/* eslint-disable react/prop-types */
import React from 'react';
import Chat from './Chat';
import PlayerList from './PlayerList';

// PUBLIC_INTERFACE
export default function Sidebar({ roomId, messages, onSend, players }) {
  /** Sidebar with player list and chat */
  return (
    <div className="card" style={{ padding: 12, display: 'flex', flexDirection: 'column', gap: 12 }}>
      <PlayerList players={players} />
      <div className="separator" />
      <Chat roomId={roomId} messages={messages} onSend={onSend} />
    </div>
  );
}
