import bcrypt from 'bcryptjs';
import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true, minlength: 6, select: false },
    avatar: { type: String, default: '' },
    bio: { type: String, default: '' },
    subscription: { type: String, enum: ['Free', 'Individual', 'Duo', 'Family', 'Student'], default: 'Free' },
    role: { type: String, enum: ['user', 'admin'], default: 'user' },
    favoriteGenres: [{ type: String }],
    likedSongs: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Song' }],
    likedAlbums: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Album' }],
    likedArtists: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Artist' }],
    likedPlaylists: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Playlist' }],
    followedArtists: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Artist' }],
    downloads: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Song' }],
    history: [
      {
        song: { type: mongoose.Schema.Types.ObjectId, ref: 'Song' },
        playedAt: { type: Date, default: Date.now },
        durationListened: { type: Number, default: 0 }
      }
    ],
    settings: {
      theme: { type: String, enum: ['dark', 'light'], default: 'dark' },
      language: { type: String, default: 'English' },
      audioQuality: { type: String, enum: ['Low', 'Normal', 'High', 'Lossless'], default: 'High' },
      notifications: { type: Boolean, default: true },
      privateProfile: { type: Boolean, default: false }
    },
    stats: {
      totalMinutes: { type: Number, default: 0 },
      songsPlayed: { type: Number, default: 0 }
    }
  },
  { timestamps: true }
);

userSchema.pre('save', async function hashPassword(next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 12);
  next();
});

userSchema.methods.matchPassword = function matchPassword(password) {
  return bcrypt.compare(password, this.password);
};

userSchema.methods.toSafeJSON = function toSafeJSON() {
  const user = this.toObject();
  delete user.password;
  return user;
};

export default mongoose.model('User', userSchema);
