// src/routes/userRoutes.js
import express from 'express';
import UserController from '../controllers/userController.js';

const router = express.Router();

router.post('/signup', UserController.signup);
router.post('/login', UserController.login);
router.get('/', UserController.list);

export default router;
