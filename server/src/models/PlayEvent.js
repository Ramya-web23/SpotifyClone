import mongoose from 'mongoose';

const playEventSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    song: { type: mongoose.Schema.Types.ObjectId, ref: 'Song', required: true },
    artist: { type: mongoose.Schema.Types.ObjectId, ref: 'Artist' },
    genre: { type: String },
    listenedSeconds: { type: Number, default: 0 },
    playedAt: { type: Date, default: Date.now }
  },
  { timestamps: true }
);

export default mongoose.model('PlayEvent', playEventSchema);
