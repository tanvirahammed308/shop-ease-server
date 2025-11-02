import express from 'express'
import { deleteUserById, getAllUsers, getProfile, login, logout, register } from '../controllers/user.controller.js';
import upload from '../middlewares/multer.js';
import authenticate from '../middlewares/auth.js';
import admin from '../middlewares/admin.js';

const router= express.Router()

//auth routes
router.post('/register',upload.single("photo"),register)
router.post('/login',login)
router.post('/logout',logout)

//user routes

router.get('/all-users', authenticate, admin, getAllUsers)
router.get('/get-profile',authenticate,getProfile)
router.delete('/delete/users/:id', authenticate, admin, deleteUserById)


export default router;