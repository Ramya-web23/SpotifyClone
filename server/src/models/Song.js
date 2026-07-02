import mongoose from 'mongoose';

const songSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, index: true },
    artist: { type: mongoose.Schema.Types.ObjectId, ref: 'Artist', required: true },
    album: { type: mongoose.Schema.Types.ObjectId, ref: 'Album' },
    genre: { type: String, index: true },
    duration: { type: Number, required: true },
    cover: { type: String, default: '' },
    audioUrl: { type: String, required: true },
    releaseDate: { type: Date, default: Date.now },
    mood: { type: String, default: 'Fresh' },
    plays: { type: Number, default: 0 },
    isExplicit: { type: Boolean, default: false }
  },
  { timestamps: true }
);

export default mongoose.model('Song', songSchema);
