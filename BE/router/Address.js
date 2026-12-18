import { Addresscontroller } from '../controllers/Addresscontroller.js';
import express from 'express';
export const addressRouter = express.Router();
addressRouter.post('/', Addresscontroller);
