import express from 'express';
import { addReview, getReview, deleteReview } from '../controller/review.controller.js'
import {user} from '../middleware/auth.middleware.js';
import {roleMiddleware} from '../middleware/role.middleware.js';


const router = express.Router();

// Apply authentication middleware to all routes
router.use(user);

router.post('/books/:bookId/reviews', addReview)
router.get('/books/:bookId/reviews', getReview)
router.delete('/reviews/:id', roleMiddleware('OWNER'), deleteReview) //(owner only)

export default router