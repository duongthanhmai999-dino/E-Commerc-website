import mongoose from 'mongoose';
const orderSchema = new mongoose.Schema({
  firstName: { type: String, required: true },
  companyName: { type: String },
  streetAddress: { type: String, required: true },
  apartment: { type: String },
  townCity: { type: String, required: true },
  phoneNumber: { type: String, required: true },
  email: { type: String, required: true },
  products: { type: Array },
  subtotal: { type: Number },
  paymentMethod: { type: String },
  status: { type: String, default: 'pending' }
});

export const Order = mongoose.model('Order', orderSchema);
