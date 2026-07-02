import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import { api } from '../api/client';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('soundwave_token') || sessionStorage.getItem('soundwave_token');
    if (!token) {
      setLoading(false);
      return;
    }

    api.get('/auth/me')
      .then(({ data }) => setUser(data))
      .catch(() => {
        localStorage.removeItem('soundwave_token');
        sessionStorage.removeItem('soundwave_token');
      })
      .finally(() => setLoading(false));
  }, []);

  const persistSession = (token, remember) => {
    const storage = remember ? localStorage : sessionStorage;
    storage.setItem('soundwave_token', token);
    if (remember) sessionStorage.removeItem('soundwave_token');
    else localStorage.removeItem('soundwave_token');
  };

  const login = async (payload) => {
    const { data } = await api.post('/auth/login', payload);
    persistSession(data.token, payload.remember);
    setUser(data.user);
    toast.success(`Welcome back, ${data.user.name}`);
  };

  const signup = async (payload) => {
    const { data } = await api.post('/auth/signup', payload);
    persistSession(data.token, true);
    setUser(data.user);
    toast.success('Your SoundWave account is ready');
  };

  const logout = () => {
    localStorage.removeItem('soundwave_token');
    sessionStorage.removeItem('soundwave_token');
    setUser(null);
    toast('Signed out');
  };

  const updateProfile = async (payload) => {
    const { data } = await api.patch('/user/profile', payload);
    setUser(data);
    toast.success('Profile updated');
  };

  const value = useMemo(() => ({ user, loading, login, signup, logout, updateProfile, setUser }), [user, loading]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);
