import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(localStorage.getItem('skilllence_token') || null);
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('skilllence_user') || 'null');
    } catch {
      return null;
    }
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (token) setLoading(false);
    else setLoading(false);
  }, [token]);

  const login = (tokenVal, userVal) => {
    localStorage.setItem('skilllence_token', tokenVal);
    localStorage.setItem('skilllence_user', JSON.stringify(userVal));
    setToken(tokenVal);
    setUser(userVal);
  };

  const logout = () => {
    localStorage.removeItem('skilllence_token');
    localStorage.removeItem('skilllence_user');
    setToken(null);
    setUser(null);
    window.location.href = '/';
  };

  const value = { token, user, login, logout, loading };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};
