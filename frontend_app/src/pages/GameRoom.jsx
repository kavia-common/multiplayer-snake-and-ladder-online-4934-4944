/* eslint-disable react/prop-types */
import React, { useEffect, useMemo, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import GameBoard from '../components/GameBoard';
import Sidebar from '../components/Sidebar';
import { socketClient, SocketEvents } from '../socket/socket';
import { applyDiceRoll } from '../utils/gameHelpers';
import { apiClient } from '../api/client';

// PUBLIC_INTERFACE
export default function GameRoom({ appContext }) {
  /** Game room containing board and sidebar with chat + players; uses socket scaffold */
  const { roomId } = useParams();
  const navigate = useNavigate();
  const { user } = appContext;

  const [messages, setMessages] = useState([]);
  const [players, setPlayers] = useState(() => {
    // mock players list
    return [
      { id: user?.id || 'me', name: user?.name || 'You', position: 1, isTurn: true },
      { id: 'p2', name: 'Rival', position: 1, isTurn: false },
    ];
  });

  const [gameState, setGameState] = useState(() => ({
    positions: Object.fromEntries(players.map(p => [p.id, p.position])),
    turnPlayerId: players.find(p => p.isTurn)?.id,
    turnPlayerName: players.find(p => p.isTurn)?.name,
  }));

  const isMyTurn = useMemo(() => gameState.turnPlayerId === (user?.id || 'me'), [gameState.turnPlayerId, user]);

  useEffect(() => {
    // Join room via socket
    socketClient.joinRoom(roomId);

    const offChat = socketClient.on(SocketEvents.CHAT_MESSAGE, (payload) => {
      if (payload?.text) {
        setMessages(prev => [...prev, payload]);
      }
    });

    const offDice = socketClient.on(SocketEvents.DICE_ROLL, ({ playerId, value }) => {
      setGameState(prev => applyDiceRoll(prev, playerId, value));
      setPlayers(prev => prev.map(p => p.id === playerId ? { ...p, position: (prev.find(x => x.id === playerId)?.position || 1) } : p));
    });

    const offTurn = socketClient.on(SocketEvents.TURN_CHANGED, ({ playerId, playerName }) => {
      setGameState(prev => ({ ...prev, turnPlayerId: playerId, turnPlayerName: playerName }));
      setPlayers(prev => prev.map(p => ({ ...p, isTurn: p.id === playerId })));
    });

    return () => {
      offChat && offChat();
      offDice && offDice();
      offTurn && offTurn();
      socketClient.disconnect();
    };
  }, [roomId]);

  const sendChat = (text) => {
    const payload = { user: user?.name || 'You', text };
    // Optimistic add for mock
    setMessages(prev => [...prev, payload]);
    socketClient.send(SocketEvents.CHAT_MESSAGE, payload);
  };

  const rollDice = () => {
    if (!isMyTurn) return;
    const value = Math.floor(Math.random() * 6) + 1;
    const myId = user?.id || 'me';
    // Update state locally for mock
    setGameState(prev => applyDiceRoll(prev, myId, value));
    // Toggle turn mock
    setPlayers(prev => prev.map(p => ({ ...p, isTurn: p.id !== myId })));
    const next = players.find(p => p.id !== myId) || players[0];
    setGameState(prev => ({ ...prev, turnPlayerId: next.id, turnPlayerName: next.name }));
    socketClient.send(SocketEvents.DICE_ROLL, { playerId: myId, value });
    socketClient.send(SocketEvents.TURN_CHANGED, { playerId: next.id, playerName: next.name });
  };

  const leaveRoom = async () => {
    try { await apiClient.leaveRoom(roomId); } catch {}
    navigate('/');
  };

  return (
    <div>
      <div style={{ margin: '14px 0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <div style={{ fontSize: 20, fontWeight: 800 }}>Room {roomId}</div>
          <div className="text-muted">Play Snake & Ladder with friends</div>
        </div>
        <button className="btn secondary" onClick={leaveRoom}>Leave Room</button>
      </div>

      <div className="game-layout">
        <GameBoard
          gameState={gameState}
          onRollDice={rollDice}
          isMyTurn={isMyTurn}
        />
        <Sidebar
          roomId={roomId}
          messages={messages}
          onSend={sendChat}
          players={players}
        />
      </div>
    </div>
  );
}
