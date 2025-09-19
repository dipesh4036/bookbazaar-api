import express from 'express';
import { registerAuth, loginAuth, profile, verify, logout, refreshToken, forgotPassword, changePassword, resetPassword} from '../controller/auth.controller.js'
import { user } from '../middleware/auth.middleware.js'

const router = express.Router();

router.post('/register', registerAuth)
router.get('/verify/:token', verify)
router.post('/login', loginAuth)
router.post('/refreshToken', refreshToken)
router.post('/forgotPassword', forgotPassword)
router.post('/resetPassword/:token',resetPassword)

router.get('/me', user, profile)
router.post('/logout', user, logout)
router.post('/changePassword',user, changePassword)

export default router