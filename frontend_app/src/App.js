import React, { useEffect, useMemo, useState } from 'react';
import './index.css';
import './theme/ocean.css';
import './App.css';
import { AppRoutes } from './routes';
import Header from './components/Header';
import AuthModal from './components/AuthModal';
import { apiClient } from './api/client';
import { socketClient } from './socket/socket';

// PUBLIC_INTERFACE
function App() {
  /** Persisted auth token stored in localStorage */
  const [token, setToken] = useState(() => localStorage.getItem('auth_token') || '');
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem('auth_user') || 'null'); } catch { return null; }
  });
  const [showAuth, setShowAuth] = useState(false);

  // Restore session and attach token to API client and socket
  useEffect(() => {
    apiClient.setToken(token || '');
    socketClient.setToken(token || '');
  }, [token]);

  // PUBLIC_INTERFACE
  const handleAuth = (auth) => {
    /** Accepts { token, user } and persists to storage */
    localStorage.setItem('auth_token', auth.token || '');
    localStorage.setItem('auth_user', JSON.stringify(auth.user || null));
    setToken(auth.token || '');
    setUser(auth.user || null);
    setShowAuth(false);
  };

  // PUBLIC_INTERFACE
  const handleLogout = () => {
    localStorage.removeItem('auth_token');
    localStorage.removeItem('auth_user');
    setToken('');
    setUser(null);
    socketClient.disconnect();
  };

  const contextValue = useMemo(() => ({ user, token }), [user, token]);

  return (
    <div className="App-root">
      <Header
        user={user}
        onLoginClick={() => setShowAuth(true)}
        onLogoutClick={handleLogout}
      />
      <main className="container" role="main">
        <AppRoutes appContext={contextValue} />
      </main>

      {showAuth && (
        <AuthModal
          onClose={() => setShowAuth(false)}
          onAuthenticated={handleAuth}
        />
      )}
    </div>
  );
}

export default App;
