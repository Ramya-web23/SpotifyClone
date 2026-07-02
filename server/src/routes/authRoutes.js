import express from 'express';
import { body, validationResult } from 'express-validator';
import User from '../models/User.js';
import { protect } from '../middleware/auth.js';
import { signToken } from '../utils/token.js';

const router = express.Router();

const sendAuth = (res, user, remember) => {
  res.json({ user: user.toSafeJSON(), token: signToken(user._id, remember) });
};

router.post(
  '/signup',
  body('name').trim().isLength({ min: 2 }),
  body('email').isEmail().normalizeEmail(),
  body('password').isLength({ min: 6 }),
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ message: 'Invalid sign up details', errors: errors.array() });

    const { name, email, password, favoriteGenres = [] } = req.body;
    const existing = await User.findOne({ email });
    if (existing) return res.status(409).json({ message: 'Email already registered' });

    const user = await User.create({ name, email, password, favoriteGenres });
    sendAuth(res.status(201), user, true);
  }
);

router.post('/login', body('email').isEmail().normalizeEmail(), body('password').notEmpty(), async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ message: 'Invalid login details', errors: errors.array() });

  const { email, password, remember = false } = req.body;
  const user = await User.findOne({ email }).select('+password');
  if (!user || !(await user.matchPassword(password))) return res.status(401).json({ message: 'Invalid email or password' });

  sendAuth(res, user, remember);
});

router.get('/me', protect, (req, res) => res.json(req.user.toSafeJSON()));

export default router;
