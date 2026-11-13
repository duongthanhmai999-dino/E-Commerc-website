import {Orderscontrollers} from '../controllers/Orderscontrollers.js';
import express from 'express';
export const ordersrouter = express.Router();
ordersrouter.post('/', Orderscontrollers);
