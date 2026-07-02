import { useEffect, useState } from 'react';
import { Area, AreaChart, Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { Upload } from 'lucide-react';
import { api } from '../api/client';

export const Admin = () => {
  const [data, setData] = useState(null);
  useEffect(() => { api.get('/admin/analytics').then(({ data }) => setData(data)); }, []);
  if (!data) return null;

  return (
    <div className="fade-in">
      <h1 className="mb-6 text-3xl font-black">Admin Dashboard</h1>
      <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">{Object.entries(data.totals).map(([key, value]) => <div key={key} className="rounded-lg bg-white/[.06] p-5"><p className="text-sm uppercase text-mist">{key}</p><p className="text-3xl font-black">{value}</p></div>)}</div>
      <div className="grid gap-6 xl:grid-cols-2">
        <Chart title="Daily Plays"><AreaChart data={data.dailyPlays.map((d) => ({ name: d._id, plays: d.plays }))}><CartesianGrid strokeDasharray="3 3" stroke="#334155" /><XAxis dataKey="name" stroke="#B7C4D6" /><YAxis stroke="#B7C4D6" /><Tooltip /><Area dataKey="plays" stroke="#24D6A6" fill="#24D6A644" /></AreaChart></Chart>
        <Chart title="Monthly Plays"><BarChart data={data.monthlyPlays.map((d) => ({ name: d._id, plays: d.plays }))}><CartesianGrid strokeDasharray="3 3" stroke="#334155" /><XAxis dataKey="name" stroke="#B7C4D6" /><YAxis stroke="#B7C4D6" /><Tooltip /><Bar dataKey="plays" fill="#FFD166" /></BarChart></Chart>
        <Chart title="Top Genres"><BarChart data={data.topGenres.map((d) => ({ name: d._id, plays: d.plays }))}><XAxis dataKey="name" stroke="#B7C4D6" /><YAxis stroke="#B7C4D6" /><Tooltip /><Bar dataKey="plays" fill="#FF6B6B" /></BarChart></Chart>
        <section className="rounded-lg bg-white/[.06] p-5">
          <h2 className="mb-4 text-xl font-black">Upload Center</h2>
          <div className="grid gap-3 text-sm text-mist"><button className="rounded-lg border border-dashed border-white/20 p-5 text-left hover:border-wave"><Upload className="mb-2 h-5 w-5 text-wave" /> Upload songs, albums, and artist images through the protected API endpoints.</button></div>
          <h2 className="mb-3 mt-6 text-xl font-black">Most Played Songs</h2>
          {data.mostPlayedSongs.map((song) => <p key={song._id} className="border-b border-white/10 py-2 text-sm">{song.title} · {song.artist?.name} · {song.plays} plays</p>)}
        </section>
      </div>
    </div>
  );
};

const Chart = ({ title, children }) => (
  <section className="h-80 rounded-lg bg-white/[.06] p-5">
    <h2 className="mb-4 text-xl font-black">{title}</h2>
    <ResponsiveContainer width="100%" height="85%">{children}</ResponsiveContainer>
  </section>
);
