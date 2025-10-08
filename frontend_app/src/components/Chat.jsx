/* eslint-disable react/prop-types */
import React, { useEffect, useRef, useState } from 'react';
import { socketClient, SocketEvents } from '../socket/socket';

// PUBLIC_INTERFACE
export default function Chat({ roomId, messages, onSend }) {
  /** Chat UI; subscribes to chat events and allows sending */
  const [input, setInput] = useState('');
  const listRef = useRef(null);

  useEffect(() => {
    const off = socketClient.on(SocketEvents.CHAT_MESSAGE, () => {
      // auto-scroll on incoming message
      if (listRef.current) {
        setTimeout(() => listRef.current.scrollTop = listRef.current.scrollHeight, 50);
      }
    });
    return () => off && off();
  }, []);

  const send = () => {
    const text = input.trim();
    if (!text) return;
    onSend(text);
    setInput('');
  };

  return (
    <div>
      <div style={{ fontWeight: 800, marginBottom: 8 }}>Room Chat</div>
      <div ref={listRef} style={{ height: 220, overflow: 'auto', border: '1px solid var(--ocean-border)', borderRadius: 12, padding: 10, background: '#fff' }}>
        {messages.length === 0 ? (
          <div className="text-muted">No messages yet.</div>
        ) : (
          messages.map((m, idx) => (
            <div key={idx} style={{ marginBottom: 8 }}>
              <strong>{m.user}:</strong> <span>{m.text}</span>
            </div>
          ))
        )}
      </div>
      <div className="row" style={{ marginTop: 8 }}>
        <input className="input" placeholder={`Message #${roomId || ''}`} value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === 'Enter' ? send() : null} />
        <button className="btn" onClick={send}>Send</button>
      </div>
    </div>
  );
}
