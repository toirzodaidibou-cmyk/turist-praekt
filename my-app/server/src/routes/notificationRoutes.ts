import express from 'express';
import { getNotifications, markAsRead } from '../controllers/notificationController.ts';
import { authMiddleware } from '../middleware/authMiddleware.ts';

const router = express.Router();

// Only admins should view and manage notifications
router.get('/', authMiddleware, getNotifications);
router.put('/:id/read', authMiddleware, markAsRead);

export default router;
