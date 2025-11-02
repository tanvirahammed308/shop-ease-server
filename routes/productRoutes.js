
import express from "express"
import { createProduct, getAllProducts, getProductBySlug, productDeleteBySlug, updateProductBySlug } from "../controllers/product.controller.js";
import upload from "../middlewares/multer.js";
import authenticate from "../middlewares/auth.js";
import admin from "../middlewares/admin.js";

const router=express.Router()

//only admin

router.post('/create-product',authenticate,admin,upload.array('photos',5),
createProduct)

router.put('/update-product/:slug',authenticate,admin,upload.array('photos',5),updateProductBySlug)

router.delete('/delete-product/:slug',authenticate,admin,productDeleteBySlug)

//user

router.get('/all-products',getAllProducts)
router.get('/product/:slug',getProductBySlug)



export default router;