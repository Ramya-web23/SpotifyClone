import mongoose from 'mongoose';

const artistSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, index: true },
    image: { type: String, default: '' },
    biography: { type: String, default: '' },
    monthlyListeners: { type: Number, default: 0 },
    genres: [{ type: String }],
    relatedArtists: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Artist' }]
  },
  { timestamps: true }
);

export default mongoose.model('Artist', artistSchema);
