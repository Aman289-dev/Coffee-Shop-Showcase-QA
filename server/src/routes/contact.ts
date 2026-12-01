import express from 'express';
import type { Request, Response } from 'express';
import Contact from '../models/Contact';

const router = express.Router();

router.post('/', async (req: Request, res: Response) => {
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ error: 'Name, email, and message are required' });
  }

  if (typeof name !== 'string' || typeof email !== 'string' || typeof message !== 'string') {
    return res.status(400).json({ error: 'All fields must be strings' });
  }

  if (name.trim().length === 0 || email.trim().length === 0 || message.trim().length === 0) {
    return res.status(400).json({ error: 'Fields cannot be empty' });
  }

  const contact = await Contact.create({
    name: name.trim(),
    email: email.trim(),
    message: message.trim(),
  });

  res.status(201).json({ success: true, contact });
});

export default router;
