import express from 'express';
import Album from '../models/Album.js';
import Artist from '../models/Artist.js';
import Playlist from '../models/Playlist.js';
import Song from '../models/Song.js';

const router = express.Router();
const populateSong = [{ path: 'artist', select: 'name image genres monthlyListeners' }, { path: 'album', select: 'title cover releaseDate' }];

router.get('/home', async (_req, res) => {
  const [trendingSongs, newReleases, popularAlbums, featuredPlaylists, genres] = await Promise.all([
    Song.find().sort({ plays: -1 }).limit(16).populate(populateSong),
    Song.find().sort({ releaseDate: -1 }).limit(16).populate(populateSong),
    Album.find().sort({ plays: -1 }).limit(12).populate('artist', 'name image'),
    Playlist.find({ isPublic: true }).sort({ plays: -1 }).limit(12).populate('songs.song'),
    Song.distinct('genre')
  ]);

  res.json({ trendingSongs, newReleases, popularAlbums, featuredPlaylists, genres });
});

router.get('/songs', async (req, res) => {
  const { page = 1, limit = 24, genre, q } = req.query;
  const filter = {};
  if (genre) filter.genre = genre;
  if (q) filter.title = { $regex: q, $options: 'i' };
  const songs = await Song.find(filter)
    .sort({ plays: -1 })
    .skip((Number(page) - 1) * Number(limit))
    .limit(Number(limit))
    .populate(populateSong);
  res.json(songs);
});

router.get('/search', async (req, res) => {
  const q = req.query.q?.trim();
  if (!q) return res.json({ songs: [], artists: [], albums: [], playlists: [], genres: [] });
  const regex = { $regex: q, $options: 'i' };
  const [songs, artists, albums, playlists, allGenres] = await Promise.all([
    Song.find({ title: regex }).limit(8).populate(populateSong),
    Artist.find({ name: regex }).limit(8),
    Album.find({ title: regex }).limit(8).populate('artist', 'name image'),
    Playlist.find({ name: regex, isPublic: true }).limit(8),
    Song.distinct('genre')
  ]);
  const genres = allGenres.filter((genre) => genre.toLowerCase().includes(q.toLowerCase()));
  res.json({ songs, artists, albums, playlists, genres });
});

router.get('/artists/:id', async (req, res) => {
  const artist = await Artist.findById(req.params.id).populate('relatedArtists', 'name image genres');
  if (!artist) return res.status(404).json({ message: 'Artist not found' });
  const [popularSongs, albums, singles] = await Promise.all([
    Song.find({ artist: artist._id }).sort({ plays: -1 }).limit(10).populate(populateSong),
    Album.find({ artist: artist._id, type: 'album' }).populate('tracks').sort({ releaseDate: -1 }),
    Album.find({ artist: artist._id, type: 'single' }).populate('tracks').sort({ releaseDate: -1 })
  ]);
  res.json({ artist, popularSongs, albums, singles });
});

router.get('/albums/:id', async (req, res) => {
  const album = await Album.findById(req.params.id).populate('artist', 'name image').populate({ path: 'tracks', populate: populateSong });
  if (!album) return res.status(404).json({ message: 'Album not found' });
  res.json(album);
});

router.get('/playlists/:id', async (req, res) => {
  const playlist = await Playlist.findById(req.params.id).populate('owner', 'name avatar').populate({ path: 'songs.song', populate: populateSong });
  if (!playlist) return res.status(404).json({ message: 'Playlist not found' });
  res.json(playlist);
});

export default router;
