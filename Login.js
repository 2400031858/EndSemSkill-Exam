import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from './AuthContext';

export default function Login() {
  const [username, setUsername] = useState('');
  const { user, signin } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (user) navigate('/dashboard', { replace: true });
  }, [user, navigate]);

  function handleSubmit(e) {
    e.preventDefault();
    if (!username.trim()) {
      alert('Please enter a username');
      return;
    }
    signin(username.trim(), () => navigate('/dashboard', { replace: true }));
  }

  return (
    <div className="container">
      <h2>Student Portal — Login</h2>
      <form onSubmit={handleSubmit}>
        <label>
          Username
          <input
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            autoFocus
            placeholder="Enter your name"
          />
        </label>
        <div>
          <button type="submit">Login</button>
        </div>
      </form>

      <p style={{ marginTop: 12, color: '#555' }}>
        (Demo login — stored in localStorage. Replace with real API in production.)
      </p>
    </div>
  );
}
