import express from 'express';
import { saveOneProduct, getOneProduct } from '../controllers/wishlistscontroller.js';

export const wishlistRouter = express.Router();
wishlistRouter.post('/wishlist', saveOneProduct);
wishlistRouter.get('/wishlist', getOneProduct);
