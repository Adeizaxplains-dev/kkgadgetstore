import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

export async function login(req, res) {
  const { email, password } = req.body;
  const validEmail = email?.toLowerCase() === process.env.ADMIN_EMAIL?.toLowerCase();
  const hash = process.env.ADMIN_PASSWORD_HASH;
  const validPassword = hash ? await bcrypt.compare(password || '', hash) : false;
  if (!validEmail || !validPassword) return res.status(401).json({ message: 'Invalid email or password' });
  const token = jwt.sign({ role: 'admin', email: process.env.ADMIN_EMAIL }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '8h' });
  res.json({ token, admin: { email: process.env.ADMIN_EMAIL } });
}
