import express from 'express';
import Message from '../models/Message';
import { authMiddleware } from '../middleware/authMiddleware';

const router = express.Router();

// Public: Send a message
router.post('/', async (req, res) => {
  try {
    const { type, name, message } = req.body;
    
    if (!type || !message) {
      return res.status(400).json({ message: 'Type and message are required' });
    }

    const newMessage = new Message({
      type,
      name: name || 'Anonymous',
      message
    });

    await newMessage.save();
    res.status(201).json(newMessage);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Admin only: Get all messages
router.get('/', authMiddleware, async (req, res) => {
  try {
    const messages = await Message.find().sort({ createdAt: -1 });
    res.json(messages);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Admin only: Delete a message
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    await Message.findByIdAndDelete(req.params.id);
    res.json({ message: 'Message deleted' });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;
