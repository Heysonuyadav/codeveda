import express from 'express';
import { loginUser } from '../controllers/controlle.js';

const router = express.Router();

router.post('/login', loginUser);

export default router;
