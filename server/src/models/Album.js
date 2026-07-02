import mongoose from 'mongoose';

const albumSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, index: true },
    cover: { type: String, default: '' },
    releaseDate: { type: Date, default: Date.now },
    artist: { type: mongoose.Schema.Types.ObjectId, ref: 'Artist', required: true },
    genre: { type: String, index: true },
    type: { type: String, enum: ['album', 'single'], default: 'album' },
    duration: { type: Number, default: 0 },
    tracks: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Song' }],
    plays: { type: Number, default: 0 }
  },
  { timestamps: true }
);

export default mongoose.model('Album', albumSchema);
