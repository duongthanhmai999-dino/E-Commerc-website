import { Order } from '../models/Orders.js';
import { Cart } from '../models/Cart.js';
export const Orderscontrollers = async (req, res) => {
    try {
        const orderData = req.body;
        const newOrders = new Order(orderData);
        await newOrders.save();
        await Cart.deleteMany({});
        res.status(201).json({ success: true, message: "Lưu đơn thành công!", data: newOrders });
    } catch(error) {
        return res.status(500).json({ success: false, error: error.message });
    };
} 