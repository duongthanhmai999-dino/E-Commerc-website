import mongoose from 'mongoose';
const addressSchema = new mongoose.Schema({
  firstName: { type: String, required: true },
  companyName: { type: String },
  streetAddress: { type: String, required: true },
  apartment: { type: String },
  townCity: { type: String, required: true },
  phoneNumber: { type: String, required: true },
  email: { type: String, required: true }
});

export const Address = mongoose.model('Address', addressSchema);
