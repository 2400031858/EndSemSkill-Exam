import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('student_user')) || null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('student_user', JSON.stringify(user));
    } catch {}
  }, [user]);

  const signin = (username, cb) => {
    // fake auth - replace with real API integration if needed
    const u = { name: username, token: 'demo-token' };
    setUser(u);
    cb?.();
  };

  const signout = (cb) => {
    setUser(null);
    cb?.();
  };

  return (
    <AuthContext.Provider value={{ user, signin, signout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
