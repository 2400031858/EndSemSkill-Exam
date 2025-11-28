import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from './AuthContext';

export default function Dashboard() {
  const { user, signout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    signout(() => navigate('/login', { replace: true }));
  }

  return (
    <div style={{ padding: 20, maxWidth: 900, margin: '40px auto' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2>Dashboard</h2>
        <div>
          <span style={{ marginRight: 12 }}>Hello, {user?.name}</span>
          <button onClick={handleLogout}>Logout</button>
        </div>
      </header>

      <main style={{ marginTop: 20 }}>
        <p>This is a protected dashboard — only visible when authenticated.</p>

        <section style={{ marginTop: 12, border: '1px dashed #ccc', padding: 12, borderRadius: 6 }}>
          <strong>Product Database (placeholder)</strong>
          <p>Here you can show products or student resources fetched from an API.</p>
        </section>
      </main>
    </div>
  );
}
