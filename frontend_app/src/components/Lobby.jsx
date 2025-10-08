/* eslint-disable react/prop-types */
import React, { useEffect, useState } from 'react';
import RoomList from './RoomList';
import MatchmakingCard from './MatchmakingCard';
import { apiClient } from '../api/client';

// PUBLIC_INTERFACE
export default function Lobby({ onJoinRoom }) {
  /** Lobby fetches rooms and renders room list + matchmaking panel */
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);

  const refresh = async () => {
    setLoading(true);
    try {
      const data = await apiClient.listRooms();
      setRooms(data);
    } catch {
      setRooms([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    refresh();
  }, []);

  const createRoom = async (name) => {
    const room = await apiClient.createRoom(name || 'New Room');
    setRooms(prev => [room, ...prev]);
    onJoinRoom(room.id);
  };

  return (
    <div className="lobby-grid">
      <div className="card">
        <RoomList
          rooms={rooms}
          loading={loading}
          onRefresh={refresh}
          onJoin={(roomId) => onJoinRoom(roomId)}
          onCreate={createRoom}
        />
      </div>
      <div className="card">
        <MatchmakingCard
          onQuickPlay={async () => {
            const res = await apiClient.matchmakingQuickPlay();
            if (res?.matched) onJoinRoom(res.roomId);
          }}
        />
      </div>
    </div>
  );
}
