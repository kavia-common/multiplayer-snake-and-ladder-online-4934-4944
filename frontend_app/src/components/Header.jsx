/* eslint-disable react/prop-types */
import React from 'react';

// PUBLIC_INTERFACE
export default function Header({ user, onLoginClick, onLogoutClick }) {
  /** Top navigation bar with brand and auth controls */
  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <div className="brand">
          <span className="brand-mark" />
          Snake & Ladder
          <span className="badge">Ocean</span>
        </div>
        <div className="nav-actions">
          {user ? (
            <>
              <span className="text-muted">Hi, {user.name}</span>
              <button className="btn secondary" onClick={onLogoutClick}>Logout</button>
            </>
          ) : (
            <button className="btn" onClick={onLoginClick}>
              Sign In
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}
