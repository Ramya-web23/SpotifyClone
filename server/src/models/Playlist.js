import mongoose from 'mongoose';

const playlistSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, index: true },
    description: { type: String, default: '' },
    cover: { type: String, default: '' },
    owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    songs: [
      {
        song: { type: mongoose.Schema.Types.ObjectId, ref: 'Song' },
        addedAt: { type: Date, default: Date.now }
      }
    ],
    genre: { type: String, index: true },
    isPublic: { type: Boolean, default: true },
    plays: { type: Number, default: 0 }
  },
  { timestamps: true }
);

export default mongoose.model('Playlist', playlistSchema);
