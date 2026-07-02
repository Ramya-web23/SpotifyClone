import express from 'express';
import { body } from 'express-validator';
import Album from '../models/Album.js';
import Artist from '../models/Artist.js';
import Playlist from '../models/Playlist.js';
import PlayEvent from '../models/PlayEvent.js';
import Song from '../models/Song.js';
import User from '../models/User.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();
router.use(protect);

const songPopulate = [{ path: 'artist', select: 'name image genres' }, { path: 'album', select: 'title cover' }];

router.get('/library', async (req, res) => {
  const user = await User.findById(req.user._id)
    .populate({ path: 'likedSongs', populate: songPopulate })
    .populate('likedAlbums likedArtists likedPlaylists followedArtists downloads');
  const playlists = await Playlist.find({ owner: req.user._id }).populate({ path: 'songs.song', populate: songPopulate });
  const recentlyPlayed = await PlayEvent.find({ user: req.user._id }).sort({ playedAt: -1 }).limit(30).populate({ path: 'song', populate: songPopulate });
  res.json({ likedSongs: user.likedSongs, likedAlbums: user.likedAlbums, likedArtists: user.likedArtists, likedPlaylists: user.likedPlaylists, followedArtists: user.followedArtists, downloads: user.downloads, playlists, recentlyPlayed });
});

router.patch('/profile', async (req, res) => {
  const allowed = ['name', 'bio', 'avatar', 'subscription', 'favoriteGenres', 'settings'];
  allowed.forEach((field) => {
    if (req.body[field] !== undefined) req.user[field] = req.body[field];
  });
  await req.user.save();
  res.json(req.user.toSafeJSON());
});

router.post('/history', async (req, res) => {
  const song = await Song.findById(req.body.songId).populate('artist');
  if (!song) return res.status(404).json({ message: 'Song not found' });
  song.plays += 1;
  await song.save();
  await PlayEvent.create({ user: req.user._id, song: song._id, artist: song.artist?._id, genre: song.genre, listenedSeconds: req.body.listenedSeconds || 0 });
  req.user.history.unshift({ song: song._id, durationListened: req.body.listenedSeconds || 0 });
  req.user.stats.songsPlayed += 1;
  req.user.stats.totalMinutes += Math.round((req.body.listenedSeconds || song.duration) / 60);
  await req.user.save();
  res.status(201).json({ message: 'History recorded' });
});

router.post('/likes/:type/:id', async (req, res) => {
  const map = { songs: ['likedSongs', Song], albums: ['likedAlbums', Album], artists: ['likedArtists', Artist], playlists: ['likedPlaylists', Playlist] };
  const target = map[req.params.type];
  if (!target) return res.status(400).json({ message: 'Unsupported like type' });
  const [field, Model] = target;
  const exists = await Model.exists({ _id: req.params.id });
  if (!exists) return res.status(404).json({ message: 'Item not found' });
  const hasLiked = req.user[field].some((id) => id.toString() === req.params.id);
  req.user[field] = hasLiked ? req.user[field].filter((id) => id.toString() !== req.params.id) : [...req.user[field], req.params.id];
  await req.user.save();
  res.json({ liked: !hasLiked, [field]: req.user[field] });
});

router.get('/recommendations', async (req, res) => {
  const recent = await PlayEvent.find({ user: req.user._id }).sort({ playedAt: -1 }).limit(50);
  const genreScores = new Map(req.user.favoriteGenres.map((genre) => [genre, 2]));
  recent.forEach((event) => genreScores.set(event.genre, (genreScores.get(event.genre) || 0) + 1));
  const genres = [...genreScores.entries()].sort((a, b) => b[1] - a[1]).map(([genre]) => genre).filter(Boolean);
  const songs = await Song.find({ genre: { $in: genres.length ? genres : ['Pop'] } }).sort({ plays: -1 }).limit(24).populate(songPopulate);
  res.json({ genres, songs });
});

router.post('/playlists', body('name').trim().isLength({ min: 2 }), async (req, res) => {
  const playlist = await Playlist.create({ name: req.body.name, description: req.body.description, cover: req.body.cover, isPublic: req.body.isPublic ?? true, owner: req.user._id, songs: [] });
  res.status(201).json(playlist);
});

router.patch('/playlists/:id', async (req, res) => {
  const playlist = await Playlist.findOne({ _id: req.params.id, owner: req.user._id });
  if (!playlist) return res.status(404).json({ message: 'Playlist not found' });
  ['name', 'description', 'cover', 'isPublic', 'songs'].forEach((field) => {
    if (req.body[field] !== undefined) playlist[field] = req.body[field];
  });
  await playlist.save();
  res.json(playlist);
});

router.post('/playlists/:id/songs', async (req, res) => {
  const playlist = await Playlist.findOne({ _id: req.params.id, owner: req.user._id });
  if (!playlist) return res.status(404).json({ message: 'Playlist not found' });
  playlist.songs.push({ song: req.body.songId });
  await playlist.save();
  res.status(201).json(playlist);
});

router.delete('/playlists/:id/songs/:songId', async (req, res) => {
  const playlist = await Playlist.findOne({ _id: req.params.id, owner: req.user._id });
  if (!playlist) return res.status(404).json({ message: 'Playlist not found' });
  playlist.songs = playlist.songs.filter((item) => item.song.toString() !== req.params.songId);
  await playlist.save();
  res.json(playlist);
});

router.delete('/playlists/:id', async (req, res) => {
  await Playlist.deleteOne({ _id: req.params.id, owner: req.user._id });
  res.status(204).end();
});

export default router;
