const genres = ['Pulse Pop', 'Neon R&B', 'Indie Current', 'Deep House', 'Lo-Fi Focus', 'Alt Rock', 'Afro Fusion', 'Synthwave'];
const names = ['Mira Vale', 'Northlane Echo', 'June Harbor', 'The Static Bloom', 'Ari Sol', 'Velvet Atlas', 'Kairo Finch', 'Nova District'];

export const gradientArt = (seed) => `https://api.dicebear.com/9.x/shapes/svg?seed=${encodeURIComponent(seed)}&backgroundColor=0f172a,111827,052e2b`;

export const fallbackArtists = names.map((name, index) => ({
  _id: `artist-${index}`,
  name,
  image: gradientArt(name),
  biography: `${name} creates lush independent music with cinematic polish and restless rhythm.`,
  monthlyListeners: 120000 + index * 53000,
  genres: [genres[index % genres.length]]
}));

export const fallbackSongs = Array.from({ length: 24 }, (_, index) => {
  const artist = fallbackArtists[index % fallbackArtists.length];
  return {
    _id: `song-${index}`,
    title: ['Afterglow Drive', 'Neon Room', 'Midnight Signal', 'Soft Voltage', 'Open Sky', 'Velvet Motion'][index % 6],
    artist,
    album: { _id: `album-${index % 8}`, title: 'Signal Bloom', cover: gradientArt(`album-${index}`) },
    genre: genres[index % genres.length],
    duration: 172 + index,
    cover: gradientArt(`song-${index}`),
    audioUrl: `https://www.soundhelix.com/examples/mp3/SoundHelix-Song-${(index % 16) + 1}.mp3`,
    plays: 20000 + index * 419
  };
});

export const fallbackAlbums = Array.from({ length: 10 }, (_, index) => ({
  _id: `album-${index}`,
  title: ['Frequencies', 'Glass Harbor', 'Quiet Current', 'Solar Letters', 'Motion Studies'][index % 5],
  cover: gradientArt(`album-card-${index}`),
  artist: fallbackArtists[index % fallbackArtists.length],
  releaseDate: `202${index % 6}-05-10`,
  tracks: fallbackSongs.slice(index, index + 8),
  duration: 1800 + index * 42
}));

export const fallbackPlaylists = Array.from({ length: 12 }, (_, index) => ({
  _id: `playlist-${index}`,
  name: ['Fresh Voltage', 'Focus Flow', 'Late Night Lift', 'Road Glow'][index % 4],
  description: 'A SoundWave editorial mix for repeat listening.',
  cover: gradientArt(`playlist-${index}`),
  genre: genres[index % genres.length],
  songs: fallbackSongs.slice(index, index + 10).map((song) => ({ song })),
  isPublic: true
}));

export const fallbackHome = {
  trendingSongs: fallbackSongs,
  newReleases: fallbackSongs.slice().reverse(),
  popularAlbums: fallbackAlbums,
  featuredPlaylists: fallbackPlaylists,
  genres
};

export const fallbackUsers = [
  {
    _id: 'demo-user',
    name: 'Demo Listener',
    email: 'demo@soundwave.dev',
    password: 'password123',
    role: 'user',
    avatar: gradientArt('demo-listener'),
    bio: 'Exploring SoundWave in local demo mode.',
    subscription: 'Individual',
    favoriteGenres: ['Pulse Pop', 'Lo-Fi Focus'],
    settings: { theme: 'dark', language: 'English', audioQuality: 'High', notifications: true, privateProfile: false },
    stats: { totalMinutes: 420, songsPlayed: 128 }
  },
  {
    _id: 'admin-user',
    name: 'SoundWave Admin',
    email: 'admin@soundwave.dev',
    password: 'password123',
    role: 'admin',
    avatar: gradientArt('soundwave-admin'),
    bio: 'Managing the SoundWave catalog.',
    subscription: 'Family',
    favoriteGenres: ['Deep House', 'Synthwave'],
    settings: { theme: 'dark', language: 'English', audioQuality: 'High', notifications: true, privateProfile: false },
    stats: { totalMinutes: 960, songsPlayed: 310 }
  }
];
