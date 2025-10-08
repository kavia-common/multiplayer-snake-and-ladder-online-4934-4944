# Multiplayer Snake & Ladder — Frontend (React)

This is the React frontend for the multiplayer Snake & Ladder game. It communicates with the backend via REST APIs and WebSocket.

## Environment variables

Create a `.env` file (or copy from `.env.example`) at the project root:

- REACT_APP_API_BASE
  - Base URL for REST API
  - Example: http://localhost:3001
  - Must NOT have a trailing slash
- REACT_APP_WS_BASE
  - Base URL for WebSocket
  - Example: ws://localhost:3001
  - Must NOT have a trailing slash

Example `.env`:
```
REACT_APP_API_BASE=http://localhost:3001
REACT_APP_WS_BASE=ws://localhost:3001
```

Notes:
- The client strips any trailing slash before composing requests.
- CORS: Ensure the backend allows origin http://localhost:3000 during development.

## How to run (development)

1) Install dependencies
- npm install

2) Ensure backend is running at the address referenced by REACT_APP_API_BASE/REACT_APP_WS_BASE.
- Default in `.env` is http://localhost:3001 and ws://localhost:3001

3) Start the dev server
- npm start
- Open http://localhost:3000

## How it wires API and WebSocket

- REST client: src/api/client.js
  - Reads REACT_APP_API_BASE
  - Removes trailing slash
  - Attaches Authorization: Bearer <token> if a token exists (persisted in localStorage)
- WebSocket client: src/socket/socket.js
  - Reads REACT_APP_WS_BASE
  - Removes trailing slash
  - Connects to `${REACT_APP_WS_BASE}/ws?roomId=...&token=...`
  - Emits/receives JSON payloads with { type, payload }

## Manual test checklist

- Guest login
  - Click “Sign In”, choose “Guest”, enter a nickname (optional), continue
  - Verify the header shows “Hi, <name>”
- Create room
  - On dashboard, enter room name, click Create
  - Should navigate to /room/<id>
- Join room
  - From Available Rooms list, click Join on a room
- Roll dice
  - In a room, click “Roll Dice” when it’s your turn and see your piece move
- Chat
  - Send a message in the chat form; verify message appears in the list
- Winner flow (mock)
  - Roll until you reach 100 and verify the game reacts (local mock state)

## Troubleshooting

- If API/WebSocket fail to connect:
  - Verify `.env` values (no trailing slash)
  - Check backend CORS is set to allow http://localhost:3000
  - Confirm backend is listening on port 3001
