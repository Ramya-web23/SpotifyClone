import { useState } from 'react';
import { Navigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export const AuthPage = ({ mode }) => {
  const { user, login, signup } = useAuth();
  const [form, setForm] = useState({ name: '', email: '', password: '', remember: true, favoriteGenres: ['Pulse Pop'] });
  const [loading, setLoading] = useState(false);
  const isSignup = mode === 'signup';

  if (user) return <Navigate to="/" replace />;

  const submit = async (event) => {
    event.preventDefault();
    setLoading(true);
    try {
      await (isSignup ? signup(form) : login(form));
    } catch {
      // Toasts are emitted by AuthContext; keep the form interactive.
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid min-h-screen place-items-center px-4 py-10">
      <form onSubmit={submit} className="glass w-full max-w-md rounded-lg p-6">
        <div className="mb-6 flex items-center gap-3">
          <div className="grid h-11 w-11 place-items-center rounded-lg bg-wave text-xl font-black text-ink">S</div>
          <div><h1 className="text-2xl font-black">{isSignup ? 'Create SoundWave' : 'Welcome back'}</h1><p className="text-sm text-mist">Demo: demo@soundwave.dev / password123</p></div>
        </div>
        {isSignup && <input required minLength="2" placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="mb-3 h-12 w-full rounded-lg border border-white/10 bg-white/10 px-4 outline-none focus:border-wave" />}
        <input required type="email" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="mb-3 h-12 w-full rounded-lg border border-white/10 bg-white/10 px-4 outline-none focus:border-wave" />
        <input required minLength="6" type="password" placeholder="Password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} className="mb-3 h-12 w-full rounded-lg border border-white/10 bg-white/10 px-4 outline-none focus:border-wave" />
        {!isSignup && <label className="mb-4 flex items-center gap-2 text-sm text-mist"><input type="checkbox" checked={form.remember} onChange={(e) => setForm({ ...form, remember: e.target.checked })} className="accent-wave" /> Remember me</label>}
        <button disabled={loading} className="h-12 w-full rounded-full bg-wave font-black text-ink transition hover:brightness-110 disabled:opacity-60">{loading ? 'Loading...' : isSignup ? 'Sign Up' : 'Login'}</button>
        <p className="mt-4 text-center text-sm text-mist">{isSignup ? 'Already have an account?' : 'New here?'} <Link className="font-bold text-wave" to={isSignup ? '/login' : '/signup'}>{isSignup ? 'Login' : 'Sign up'}</Link></p>
      </form>
    </div>
  );
};
