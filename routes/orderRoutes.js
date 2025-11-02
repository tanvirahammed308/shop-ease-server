import express from 'express'
import authenticate from '../middlewares/auth.js';
import { createOrder, getAllOrders, getOrderById, updateOrderStatus } from '../controllers/order.controller.js';
import admin from '../middlewares/admin.js';

const router=express.Router();


// user only
router.post("/create-order", authenticate, createOrder);


router.get("/get-order/:id", authenticate, getOrderById);

// admin  only

router.get("/get-all-order", authenticate, admin, getAllOrders);
router.put("/update-order/:id/status", authenticate, admin, updateOrderStatus);



export default router;