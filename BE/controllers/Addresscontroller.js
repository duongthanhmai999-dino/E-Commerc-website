import { Address } from '../models/Address.js';
export const Addresscontroller = async (req, res) => {
    try {
        const addressData = req.body;
        const newAddress = new Address(addressData);
        await newAddress.save();
        res.status(201).json({ success: true, message: "Lưu địa chỉ thành công!", data: newAddress });
    } catch(error) {
        return res.status(500).json({ success: false, error: error.message });
    };
}
