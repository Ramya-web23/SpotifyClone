import { useEffect, useState } from 'react';
import { Bell, Globe2, Lock, Moon, SlidersHorizontal, Sun } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const Settings = () => {
  const { user, updateProfile } = useAuth();
  const [settings, setSettings] = useState(user.settings || {});

  useEffect(() => {
    document.documentElement.classList.toggle('light', settings.theme === 'light');
  }, [settings.theme]);

  const save = () => updateProfile({ settings });

  return (
    <div className="max-w-3xl fade-in">
      <h1 className="mb-6 text-3xl font-black">Settings</h1>
      <div className="grid gap-4">
        <div className="rounded-lg bg-white/[.06] p-5"><h2 className="mb-3 flex gap-2 font-black"><Moon className="h-5 w-5 text-wave" /> Appearance</h2><div className="flex gap-2"><button onClick={() => setSettings({ ...settings, theme: 'dark' })} className="rounded-full bg-white/10 px-4 py-2"><Moon className="inline h-4 w-4" /> Dark</button><button onClick={() => setSettings({ ...settings, theme: 'light' })} className="rounded-full bg-white/10 px-4 py-2"><Sun className="inline h-4 w-4" /> Light</button></div></div>
        <label className="rounded-lg bg-white/[.06] p-5 font-black"><Globe2 className="mr-2 inline h-5 w-5 text-wave" /> Language<select value={settings.language || 'English'} onChange={(e) => setSettings({ ...settings, language: e.target.value })} className="mt-3 h-11 w-full rounded-lg bg-white/10 px-3 font-normal"><option>English</option><option>Hindi</option><option>Spanish</option><option>French</option></select></label>
        <label className="rounded-lg bg-white/[.06] p-5 font-black"><SlidersHorizontal className="mr-2 inline h-5 w-5 text-wave" /> Audio Quality<select value={settings.audioQuality || 'High'} onChange={(e) => setSettings({ ...settings, audioQuality: e.target.value })} className="mt-3 h-11 w-full rounded-lg bg-white/10 px-3 font-normal"><option>Low</option><option>Normal</option><option>High</option><option>Lossless</option></select></label>
        <label className="flex items-center justify-between rounded-lg bg-white/[.06] p-5 font-black"><span><Bell className="mr-2 inline h-5 w-5 text-wave" /> Notifications</span><input type="checkbox" checked={settings.notifications ?? true} onChange={(e) => setSettings({ ...settings, notifications: e.target.checked })} className="accent-wave" /></label>
        <label className="flex items-center justify-between rounded-lg bg-white/[.06] p-5 font-black"><span><Lock className="mr-2 inline h-5 w-5 text-wave" /> Private Profile</span><input type="checkbox" checked={settings.privateProfile ?? false} onChange={(e) => setSettings({ ...settings, privateProfile: e.target.checked })} className="accent-wave" /></label>
      </div>
      <button onClick={save} className="mt-5 rounded-full bg-wave px-6 py-3 font-black text-ink">Save Settings</button>
    </div>
  );
};
