import { SignUp, Login } from '../controllers/SignUpLogin.js';
import express from 'express';
export const router = express.Router();
router.post("/signup",SignUp);
router.post("/login", Login ); 
