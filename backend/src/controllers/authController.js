import bcrypt from 'bcryptjs';
import { v4 as uuid } from 'uuid';
import { createToken } from '../middleware/auth.js';
import { createUser, findActiveUserById, findUserByEmail, sanitizeUser } from '../models/userModel.js';

export async function register(req, res) {
  const { name, email, password } = req.body;
  const normalizedEmail = String(email || '').trim().toLowerCase();

  if (!name || !normalizedEmail || !password) {
    return res.status(400).json({ message: 'Name, email and password are required' });
  }

  const exists = await findUserByEmail(normalizedEmail);
  if (exists) {
    return res.status(409).json({ message: 'Email already exists' });
  }

  const user = {
    id: uuid(),
    name,
    email: normalizedEmail,
    passwordHash: await bcrypt.hash(password, 10),
    role: 'student',
    active: true,
    createdAt: new Date().toISOString()
  };

  await createUser(user);
  const token = createToken(user);
  return res.status(201).json({ token, user: sanitizeUser(user) });
}

export async function login(req, res) {
  const { email, password } = req.body;
  const normalizedEmail = String(email || '').trim().toLowerCase();

  const user = await findUserByEmail(normalizedEmail);
  if (!user || !user.active) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }

  const valid = await bcrypt.compare(password || '', user.passwordHash);
  if (!valid) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }

  const token = createToken(user);
  return res.json({ token, user: sanitizeUser(user) });
}

export async function me(req, res) {
  const user = await findActiveUserById(req.user.id);
  if (!user) {
    return res.status(401).json({ message: 'Unauthorized' });
  }
  return res.json({ user: sanitizeUser(user) });
}
