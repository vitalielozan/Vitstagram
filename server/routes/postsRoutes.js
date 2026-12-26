import express from 'express';
import { verifyToken } from '../middleware/authMiddleware.js';
import {
  getFeedPosts,
  getUserPosts,
  likePost,
} from '../controllers/postsController.js';

const router = express.Router();

// read
router.get('/', verifyToken, getFeedPosts);
router.get('/:userId/posts', verifyToken, getUserPosts);

// update
router.patch('/:id/like', verifyToken, likePost);

export default router;
