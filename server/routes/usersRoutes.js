import express from 'express';
import { verifyToken } from '../middleware/authMiddleware.js';
import {
  getUser,
  getUserFrends,
  addRemoveFriend,
} from '../controllers/usersController.js';

const router = express.Router();

router.get('/:id', verifyToken, getUser);
router.get('/:id/friends', verifyToken, getUserFrends);
router.patch('/:id/:friendId', verifyToken, addRemoveFriend);

export default router;
