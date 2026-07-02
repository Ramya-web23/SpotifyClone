import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import { api } from '../api/client';
import { fallbackUsers } from '../data/fallback';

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

    if (token === 'soundwave-dev-token') {
      const storedUser = localStorage.getItem('soundwave_user') || sessionStorage.getItem('soundwave_user');
      if (storedUser) setUser(JSON.parse(storedUser));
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

  const persistFallbackSession = (fallbackUser, remember) => {
    const storage = remember ? localStorage : sessionStorage;
    const safeUser = { ...fallbackUser };
    delete safeUser.password;
    storage.setItem('soundwave_token', 'soundwave-dev-token');
    storage.setItem('soundwave_user', JSON.stringify(safeUser));
    if (remember) {
      sessionStorage.removeItem('soundwave_token');
      sessionStorage.removeItem('soundwave_user');
    } else {
      localStorage.removeItem('soundwave_token');
      localStorage.removeItem('soundwave_user');
    }
    setUser(safeUser);
    toast.success(`Welcome back, ${safeUser.name}`);
  };

  const login = async (payload) => {
    try {
      const { data } = await api.post('/auth/login', payload);
      persistSession(data.token, payload.remember);
      setUser(data.user);
      toast.success(`Welcome back, ${data.user.name}`);
    } catch (error) {
      const fallbackUser = fallbackUsers.find((item) => item.email === payload.email && item.password === payload.password);
      if (fallbackUser) {
        persistFallbackSession(fallbackUser, payload.remember);
        toast('Using local demo mode because MongoDB is not configured.');
        return;
      }
      toast.error(error.response?.data?.message || 'Login failed. Check your email and password.');
      throw error;
    }
  };

  const signup = async (payload) => {
    try {
      const { data } = await api.post('/auth/signup', payload);
      persistSession(data.token, true);
      setUser(data.user);
      toast.success('Your SoundWave account is ready');
    } catch (error) {
      const fallbackUser = {
        _id: `local-${Date.now()}`,
        name: payload.name,
        email: payload.email,
        role: 'user',
        avatar: '',
        bio: '',
        subscription: 'Free',
        favoriteGenres: payload.favoriteGenres || [],
        settings: { theme: 'dark', language: 'English', audioQuality: 'High', notifications: true, privateProfile: false },
        stats: { totalMinutes: 0, songsPlayed: 0 }
      };
      persistFallbackSession(fallbackUser, true);
      toast('Account created in local demo mode.');
    }
  };

  const logout = () => {
    localStorage.removeItem('soundwave_token');
    localStorage.removeItem('soundwave_user');
    sessionStorage.removeItem('soundwave_token');
    sessionStorage.removeItem('soundwave_user');
    setUser(null);
    toast('Signed out');
  };

  const updateProfile = async (payload) => {
    try {
      const { data } = await api.patch('/user/profile', payload);
      setUser(data);
      toast.success('Profile updated');
    } catch {
      const updated = { ...user, ...payload };
      setUser(updated);
      const storage = localStorage.getItem('soundwave_token') ? localStorage : sessionStorage;
      storage.setItem('soundwave_user', JSON.stringify(updated));
      toast.success('Profile updated locally');
    }
  };

  const value = useMemo(() => ({ user, loading, login, signup, logout, updateProfile, setUser }), [user, loading]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);
