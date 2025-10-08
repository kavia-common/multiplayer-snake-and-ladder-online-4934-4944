import React from 'react';
import {
  BrowserRouter,
  Routes,
  Route,
} from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import GameRoom from './pages/GameRoom';

// PUBLIC_INTERFACE
export function AppRoutes({ appContext }) {
  /** Declares application routes; wraps with BrowserRouter */
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard appContext={appContext} />} />
        <Route path="/room/:roomId" element={<GameRoom appContext={appContext} />} />
      </Routes>
    </BrowserRouter>
  );
}
