import express from 'express';
import cors from 'cors';
import cartRouter from './router/cartRoutes.js'; // 1. Nhập bảng chỉ đường giỏ hàng vào
import {productRouter} from './router/Products.js';
import { wishlistRouter } from './router/wishlists.js';
import { ordersrouter } from './router/Orders.js';
import { addressRouter } from './router/Address.js';
 import { router } from './router/SignUpLogin.js';
const app = express();
app.use(cors());
app.use(express.json());
app.use('/api/cart', cartRouter);
app.use('/api/search', productRouter);
app.use('/api/wishlist', wishlistRouter);
app.use('/api/orders', ordersrouter);
app.use('/api/address', addressRouter);
app.use('/api/router', router);



app.get('/', (req, res) => {
  res.json({ message: "hello word" });
});

export default app;
