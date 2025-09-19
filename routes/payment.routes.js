import express from 'express';
import{createPayment,verifyPayment} from '../controller/payment.controller.js'
import {user} from '../middleware/auth.middleware.js';


const router = express.Router();

// Apply authentication middleware to all routes
router.use(user);

router.post('/payment',createPayment)
router.post('/verify',verifyPayment)

export default router