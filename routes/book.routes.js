import express from 'express';
import { addBooks, allBooks, getBookDetails, updateBook, deleteBook } from '../controller/book.controller.js'
import { roleMiddleware } from '../middleware/role.middleware.js';
import { user } from '../middleware/auth.middleware.js';


const router = express.Router();

// Apply authentication middleware to all routes
router.use(user);

router.post('/books', roleMiddleware('ADMIN'), addBooks) //(Admin only)
router.get('/books', allBooks)
router.get('/books/:id', getBookDetails)
router.put('/books/:id', roleMiddleware('ADMIN'), updateBook) //(Admin only)
router.delete('/books/:id', roleMiddleware('ADMIN'), deleteBook) //(Admin only)

export default router;