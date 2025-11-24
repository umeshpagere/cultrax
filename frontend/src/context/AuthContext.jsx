import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import PropTypes from 'prop-types';
import {
  fetchCurrentUser,
  loginUser,
  registerUser,
} from '../services/authService';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const cached = localStorage.getItem('culturax_user');
    return cached ? JSON.parse(cached) : null;
  });
  const [token, setToken] = useState(
    () => localStorage.getItem('culturax_token') || null,
  );
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (token && !user) {
      refreshProfile();
    }
  }, [token]);

  const persistAuth = (nextToken, nextUser) => {
    if (nextToken) {
      localStorage.setItem('culturax_token', nextToken);
    } else {
      localStorage.removeItem('culturax_token');
    }

    if (nextUser) {
      localStorage.setItem('culturax_user', JSON.stringify(nextUser));
    } else {
      localStorage.removeItem('culturax_user');
    }
  };

  const handleAuthResponse = ({ token: jwt, user: profile }) => {
    setToken(jwt);
    setUser(profile);
    persistAuth(jwt, profile);
  };

  const login = async (payload) => {
    setLoading(true);
    try {
      const { data } = await loginUser(payload);
      handleAuthResponse(data);
      return data;
    } finally {
      setLoading(false);
    }
  };

  const register = async (payload) => {
    setLoading(true);
    try {
      const { data } = await registerUser(payload);
      handleAuthResponse(data);
      return data;
    } finally {
      setLoading(false);
    }
  };

  const refreshProfile = async () => {
    if (!token) return null;
    setLoading(true);
    try {
      const { data } = await fetchCurrentUser();
      setUser(data);
      persistAuth(token, data);
      return data;
    } catch (error) {
      logout();
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    persistAuth(null, null);
  };

  const value = useMemo(
    () => ({
      user,
      token,
      loading,
      login,
      register,
      logout,
      refreshProfile,
      isAuthenticated: Boolean(user && token),
    }),
    [user, token, loading],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

AuthProvider.propTypes = {
  children: PropTypes.node.isRequired,
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return ctx;
};


