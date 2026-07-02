import { useState } from 'react';
import { BarChart3, Clock, Headphones, UserRound } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const Profile = () => {
  const { user, updateProfile } = useAuth();
  const [form, setForm] = useState(user || {});

  const submit = (event) => {
    event.preventDefault();
    updateProfile(form);
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr]">
      <section className="rounded-lg bg-white/[.06] p-6">
        <img src={user.avatar || `https://api.dicebear.com/9.x/shapes/svg?seed=${user.email}`} alt="" className="mb-4 h-32 w-32 rounded-lg object-cover" />
        <h1 className="text-3xl font-black">{user.name}</h1>
        <p className="text-mist">{user.email}</p>
        <p className="mt-3 inline-flex rounded-full bg-wave/15 px-3 py-1 text-sm font-bold text-wave">{user.subscription} plan</p>
        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          <div className="rounded-lg bg-white/5 p-4"><Headphones className="mb-2 h-5 w-5 text-wave" /><p className="text-2xl font-black">{user.stats?.songsPlayed || 0}</p><p className="text-xs text-mist">Songs played</p></div>
          <div className="rounded-lg bg-white/5 p-4"><Clock className="mb-2 h-5 w-5 text-sun" /><p className="text-2xl font-black">{user.stats?.totalMinutes || 0}</p><p className="text-xs text-mist">Minutes</p></div>
          <div className="rounded-lg bg-white/5 p-4"><BarChart3 className="mb-2 h-5 w-5 text-coral" /><p className="text-2xl font-black">{user.favoriteGenres?.length || 0}</p><p className="text-xs text-mist">Genres</p></div>
        </div>
      </section>
      <form onSubmit={submit} className="rounded-lg bg-white/[.06] p-6">
        <h2 className="mb-4 flex items-center gap-2 text-2xl font-black"><UserRound className="h-6 w-6 text-wave" /> Edit Profile</h2>
        {['name', 'avatar', 'bio'].map((field) => (
          <label key={field} className="mb-3 block text-sm font-bold capitalize">{field}
            <input value={form[field] || ''} onChange={(e) => setForm({ ...form, [field]: e.target.value })} className="mt-1 h-11 w-full rounded-lg border border-white/10 bg-white/10 px-4 font-normal outline-none focus:border-wave" />
          </label>
        ))}
        <label className="mb-4 block text-sm font-bold">Favorite Genres
          <input value={(form.favoriteGenres || []).join(', ')} onChange={(e) => setForm({ ...form, favoriteGenres: e.target.value.split(',').map((v) => v.trim()).filter(Boolean) })} className="mt-1 h-11 w-full rounded-lg border border-white/10 bg-white/10 px-4 font-normal outline-none focus:border-wave" />
        </label>
        <button className="rounded-full bg-wave px-6 py-3 font-black text-ink">Save Profile</button>
      </form>
    </div>
  );
};
