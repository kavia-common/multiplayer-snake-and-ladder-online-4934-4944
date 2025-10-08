/* eslint-disable react/prop-types */
import React from 'react';
import { useNavigate } from 'react-router-dom';
import Lobby from '../components/Lobby';

// PUBLIC_INTERFACE
export default function Dashboard({ appContext }) {
  /** Dashboard page showing lobby components */
  const navigate = useNavigate();
  const { user } = appContext;

  const onJoinRoom = (roomId) => {
    navigate(`/room/${roomId}`);
  };

  return (
    <div>
      <div style={{ margin: '14px 0' }}>
        <div style={{ fontSize: 24, fontWeight: 800 }}>Welcome{user ? `, ${user.name}` : ''}</div>
        <div className="text-muted">Join a room below or use Quick Play to start immediately.</div>
      </div>
      <Lobby onJoinRoom={onJoinRoom} />
    </div>
  );
}
