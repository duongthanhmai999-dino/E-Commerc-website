import { Wishlist } from '../models/wishlists.js';

export const saveOneProduct = async (req, res) => {
  try {
    const { productId } = req.body;

    const existingItem = await Wishlist.findOne({ productId });
    if (existingItem) {
      await Wishlist.deleteOne({ productId });
      return res.status(200).json({ message: "Đã xoá khỏi wishlist", data: existingItem });
    }

    const newItem = await Wishlist.create({ productId });

    return res.status(201).json({ message: "Đã thêm vào wishlist", data: newItem });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

export const getOneProduct = async (req, res) => {
  try {
    const items = await Wishlist.find();

    return res.status(200).json(items);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};
