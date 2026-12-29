import './Wishlist.css';
import TopHeader from '../components/TopHeader';
import MainHeader from '../components/MainHeader';
import Footer from '../components/Footer';
import JustForYou from '../components/JustForYou';
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import httpRequest from '../services/httpRequest.js'
import dataset from '../data/ecommerce_dataset.json';
import { formatCurrency } from '../utils/format';
import { HandleAddproduct } from '../services/cart';

const products = dataset.products;



 
const Wishlist = () => {
     const [wishlistItems, setWishlistItems] = useState([]);
     useEffect(() => {
    axios.get('http://localhost:3000/api/wishlist')
      .then((response) => {
        setWishlistItems(response.data); // Nhận bưu kiện sạch từ BE là đổ vào rổ liền!
      })
      .catch((error) => console.log("Lỗi nghẽn mạng FE:", error.message));
  }, []);

  const wishlistProducts = products.filter((product) =>
    wishlistItems.some((item) => item.productId === product.id)
  );

  const handleDelete = (id) => {
    httpRequest.post('/wishlist', { productId: id })
      .then(() => {
        setWishlistItems(wishlistItems.filter((item) => item.productId !== id));
      })
      .catch((error) => console.log("Lỗi xoá wishlist:", error.message));
  };


    return (
    <>
        <TopHeader />
        <MainHeader />

        <div className="wishlist-container">
            <div className="wishlist-header-row">
                <h2 className="wishlist-title">Wishlist ({wishlistProducts.length})</h2>
                <button className="wishlist-move-all-btn">Move All To Bag</button>
            </div>

            <div className="wishlist-grid">
                {wishlistProducts.length === 0 ? (
                    <div className="wishlist-empty-message">Bạn chưa thêm sản phẩm yêu thích nào</div>
                ) : wishlistProducts.map((product) => (
                    <div className="wishlist-card" key={product.id}>
                        <div className="wishlist-image-box">
                            <button className="wishlist-delete-btn" onClick={() => handleDelete(product.id)}>
                                <i className="bx bx-trash"></i>
                            </button>
                            <img src={product.thumbnail} alt={product.name} className="wishlist-img" />
                            <button className="wishlist-add-to-cart-btn" onClick={() => HandleAddproduct(product.id)}>
                                <i className="bx bx-cart"></i>
                                Add To Cart
                            </button>
                        </div>

                        <div className="wishlist-info-box">
                            <h3 className="wishlist-name">{product.name}</h3>
                            <div className="wishlist-price-box">
                                <span className="wishlist-new-price">{formatCurrency(product.price, 'VND')}</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
        <JustForYou />
        <Footer />
    </>
)
}

export default Wishlist;
