import express from 'express';
import authenticate from '../middlewares/auth.js';
import { addToCart, getUserCart, removeFromCart, clearAllCart } from '../controllers/cart.controller.js';

const router = express.Router();

router.post('/add-cart', authenticate, addToCart);
router.get('/get-cart', authenticate, getUserCart);
router.delete('/remove-cart/:productId', authenticate, removeFromCart);
router.delete('/remove-all-cart', authenticate, clearAllCart);

export default router;
