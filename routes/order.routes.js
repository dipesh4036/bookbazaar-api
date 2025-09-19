import express from 'express';
import{addOrders,getOrders,getOrderDetails} from '../controller/order.controller.js'
import {user} from '../middleware/auth.middleware.js';


const router = express.Router();

// Apply authentication middleware to all routes
router.use(user);

router.post('/orders',addOrders)
router.get('/orders',getOrders)
router.get('/orders/:id',getOrderDetails)

export default router