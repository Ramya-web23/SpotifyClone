import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import Album from '../models/Album.js';
import Artist from '../models/Artist.js';
import Playlist from '../models/Playlist.js';
import PlayEvent from '../models/PlayEvent.js';
import Song from '../models/Song.js';
import User from '../models/User.js';
import { connectDB } from '../config/db.js';

dotenv.config();

const genres = ['Pulse Pop', 'Neon R&B', 'Indie Current', 'Deep House', 'Lo-Fi Focus', 'Alt Rock', 'Afro Fusion', 'Synthwave', 'Acoustic', 'Hip-Hop'];
const moods = ['Afterglow', 'Midnight', 'Sunrise', 'Kinetic', 'Velvet', 'Golden', 'Electric', 'Drift', 'Bloom', 'Orbit'];
const artistNames = [
  'Mira Vale', 'Northlane Echo', 'June Harbor', 'The Static Bloom', 'Ari Sol', 'Velvet Atlas', 'Kairo Finch', 'Nova District', 'Lena Voss', 'Signal Garden',
  'Daybreak Theory', 'Amara Blue', 'Glass Meridian', 'River Sato', 'Solaris Room', 'Ivy Current', 'Monsoon Club', 'Theo Bright', 'Cassia Wave', 'Urban Lumen'
];

const imageUrl = (label, index) =>
  `https://api.dicebear.com/9.x/shapes/svg?seed=${encodeURIComponent(`${label}-${index}`)}&backgroundColor=0f172a,111827,18181b`;

const audioUrl = (index) => `https://www.soundhelix.com/examples/mp3/SoundHelix-Song-${(index % 16) + 1}.mp3`;

const run = async () => {
  await connectDB();
  if (!mongoose.connection.readyState) throw new Error('MongoDB connection is required for seeding');

  await Promise.all([User.deleteMany(), Artist.deleteMany(), Album.deleteMany(), Song.deleteMany(), Playlist.deleteMany(), PlayEvent.deleteMany()]);

  const artists = await Artist.insertMany(
    artistNames.map((name, index) => ({
      name,
      image: imageUrl(name, index),
      biography: `${name} crafts immersive, genre-fluid music for late nights, fast commutes, and everything in between.`,
      monthlyListeners: 125000 + index * 87321,
      genres: [genres[index % genres.length], genres[(index + 3) % genres.length]]
    }))
  );

  for (const artist of artists) {
    artist.relatedArtists = artists.filter((item) => item._id.toString() !== artist._id.toString()).slice(0, 4).map((item) => item._id);
    await artist.save();
  }

  const albums = await Album.insertMany(
    Array.from({ length: 20 }, (_, index) => {
      const artist = artists[index % artists.length];
      return {
        title: `${moods[index % moods.length]} Frequencies`,
        cover: imageUrl(`album-${index}`, index),
        releaseDate: new Date(2020 + (index % 6), index % 12, 4 + (index % 20)),
        artist: artist._id,
        genre: genres[index % genres.length],
        type: index % 5 === 0 ? 'single' : 'album',
        plays: 80000 + index * 9000
      };
    })
  );

  const songs = await Song.insertMany(
    Array.from({ length: 100 }, (_, index) => {
      const artist = artists[index % artists.length];
      const album = albums[index % albums.length];
      return {
        title: `${moods[index % moods.length]} ${['Drive', 'Signal', 'Room', 'Hearts', 'Motion'][index % 5]} ${index + 1}`,
        artist: artist._id,
        album: album._id,
        genre: genres[index % genres.length],
        duration: 150 + (index % 120),
        cover: album.cover,
        audioUrl: audioUrl(index),
        releaseDate: album.releaseDate,
        mood: moods[index % moods.length],
        plays: 1000 + index * 731,
        isExplicit: index % 17 === 0
      };
    })
  );

  for (const album of albums) {
    const tracks = songs.filter((song) => song.album.toString() === album._id.toString()).map((song) => song._id);
    album.tracks = tracks;
    album.duration = songs.filter((song) => tracks.some((id) => id.toString() === song._id.toString())).reduce((sum, song) => sum + song.duration, 0);
    await album.save();
  }

  const password = await bcrypt.hash('password123', 12);
  const [admin, demo] = await User.insertMany([
    { name: 'SoundWave Admin', email: 'admin@soundwave.dev', password, role: 'admin', subscription: 'Family', favoriteGenres: ['Deep House', 'Synthwave'], avatar: imageUrl('admin', 1) },
    { name: 'Demo Listener', email: 'demo@soundwave.dev', password, subscription: 'Individual', favoriteGenres: ['Pulse Pop', 'Lo-Fi Focus'], likedSongs: songs.slice(0, 12).map((song) => song._id), likedAlbums: albums.slice(0, 4).map((album) => album._id), followedArtists: artists.slice(0, 5).map((artist) => artist._id), avatar: imageUrl('demo', 2) }
  ]);

  await User.insertMany(
    Array.from({ length: 8 }, (_, index) => ({
      name: `Sample User ${index + 1}`,
      email: `user${index + 1}@soundwave.dev`,
      password,
      favoriteGenres: [genres[index % genres.length]],
      avatar: imageUrl('user', index)
    }))
  );

  await Playlist.insertMany(
    Array.from({ length: 30 }, (_, index) => ({
      name: `${moods[index % moods.length]} Mix`,
      description: `A polished ${genres[index % genres.length]} set curated for SoundWave listeners.`,
      cover: imageUrl(`playlist-${index}`, index),
      owner: index % 3 === 0 ? demo._id : admin._id,
      genre: genres[index % genres.length],
      isPublic: index % 7 !== 0,
      plays: 5000 + index * 850,
      songs: songs.slice(index, index + 18).map((song) => ({ song: song._id }))
    }))
  );

  await PlayEvent.insertMany(
    Array.from({ length: 260 }, (_, index) => {
      const song = songs[index % songs.length];
      return {
        user: index % 2 === 0 ? demo._id : admin._id,
        song: song._id,
        artist: song.artist,
        genre: song.genre,
        listenedSeconds: 90 + (index % 170),
        playedAt: new Date(Date.now() - index * 6 * 60 * 60 * 1000)
      };
    })
  );

  console.log('Seed complete: 20 artists, 20 albums, 100 songs, 30 playlists, sample users.');
  await mongoose.disconnect();
};

run().catch(async (error) => {
  console.error(error);
  await mongoose.disconnect();
  process.exit(1);
});
