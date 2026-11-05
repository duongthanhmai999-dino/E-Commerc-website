import mongoose from 'mongoose';

const wishlistSchema = new mongoose.Schema({
 productId: { 
    type: mongoose.Schema.Types.Mixed, 
    required: true 
  }

});

export const Wishlist = mongoose.model('Wishlist', wishlistSchema);
