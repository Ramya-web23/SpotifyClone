import jwt from 'jsonwebtoken';

export const signToken = (id, remember = false) =>
  jwt.sign({ id }, process.env.JWT_SECRET || 'dev-secret-change-me', {
    expiresIn: remember ? '30d' : '1d'
  });
