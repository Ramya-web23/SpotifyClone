import express from 'express';
import multer from 'multer';
import Album from '../models/Album.js';
import Artist from '../models/Artist.js';
import Playlist from '../models/Playlist.js';
import PlayEvent from '../models/PlayEvent.js';
import Song from '../models/Song.js';
import User from '../models/User.js';
import { adminOnly, protect } from '../middleware/auth.js';

const router = express.Router();
const upload = multer({ dest: 'uploads/' });
router.use(protect, adminOnly);

router.get('/analytics', async (_req, res) => {
  const [dailyPlays, monthlyPlays, topArtists, topGenres, mostPlayedSongs, activeUsers, totals] = await Promise.all([
    PlayEvent.aggregate([{ $group: { _id: { $dateToString: { format: '%Y-%m-%d', date: '$playedAt' } }, plays: { $sum: 1 } } }, { $sort: { _id: 1 } }, { $limit: 30 }]),
    PlayEvent.aggregate([{ $group: { _id: { $dateToString: { format: '%Y-%m', date: '$playedAt' } }, plays: { $sum: 1 } } }, { $sort: { _id: 1 } }, { $limit: 12 }]),
    PlayEvent.aggregate([{ $group: { _id: '$artist', plays: { $sum: 1 } } }, { $sort: { plays: -1 } }, { $limit: 10 }, { $lookup: { from: 'artists', localField: '_id', foreignField: '_id', as: 'artist' } }, { $unwind: '$artist' }]),
    PlayEvent.aggregate([{ $group: { _id: '$genre', plays: { $sum: 1 } } }, { $sort: { plays: -1 } }, { $limit: 10 }]),
    Song.find().sort({ plays: -1 }).limit(10).populate('artist', 'name'),
    User.find().sort({ updatedAt: -1 }).limit(12).select('name email avatar role subscription updatedAt'),
    Promise.all([User.countDocuments(), Song.countDocuments(), Album.countDocuments(), Artist.countDocuments(), Playlist.countDocuments()])
  ]);
  res.json({ dailyPlays, monthlyPlays, topArtists, topGenres, mostPlayedSongs, activeUsers, totals: { users: totals[0], songs: totals[1], albums: totals[2], artists: totals[3], playlists: totals[4] } });
});

router.get('/users', async (_req, res) => {
  const users = await User.find().select('-password').sort({ createdAt: -1 });
  res.json(users);
});

router.post('/artists', upload.single('image'), async (req, res) => {
  const artist = await Artist.create({ ...req.body, image: req.file ? `/uploads/${req.file.filename}` : req.body.image });
  res.status(201).json(artist);
});

router.post('/albums', upload.single('cover'), async (req, res) => {
  const album = await Album.create({ ...req.body, cover: req.file ? `/uploads/${req.file.filename}` : req.body.cover });
  res.status(201).json(album);
});

router.post('/songs', upload.fields([{ name: 'audio' }, { name: 'cover' }]), async (req, res) => {
  const song = await Song.create({
    ...req.body,
    audioUrl: req.files?.audio?.[0] ? `/uploads/${req.files.audio[0].filename}` : req.body.audioUrl,
    cover: req.files?.cover?.[0] ? `/uploads/${req.files.cover[0].filename}` : req.body.cover
  });
  res.status(201).json(song);
});

router.delete('/songs/:id', async (req, res) => {
  await Song.findByIdAndDelete(req.params.id);
  res.status(204).end();
});

export default router;
