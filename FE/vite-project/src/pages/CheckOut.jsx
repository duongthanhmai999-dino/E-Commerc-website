import { useState } from 'react';
import './CheckOut.css';
import TopHeader from '../components/TopHeader';
import MainHeader from '../components/MainHeader';
import Footer from '../components/Footer';
import PaymentIcons from '../components/PaymentIcons';
import AddressPopup from '../components/AddressPopup/AddressPopup';
import { useLocation, useNavigate } from 'react-router-dom';
import { formatCurrency } from '../utils/format';
import axios from 'axios';




const CheckOut = () => {
    const location = useLocation();
    const productsSelected = location.state?.myBox || [];
    const [paymentMethod, setPaymentMethod] = useState('cod');
    const [isAddressOpen, setIsAddressOpen] = useState(false);
    const navigate = useNavigate();

    let Subtotal = 0;
    for(let i =0; i< productsSelected.length; i++){
        Subtotal += productsSelected[i].subtotal;
        console.log(productsSelected);
    };
    const [billingDetails, setBillingDetails] = useState({
        firstName: '',
        companyName: '',
        streetAddress: '',
        apartment: '',
        townCity: '',
        phoneNumber: '',
        email: ''
    });
    const handleChange = (e) => {
        setBillingDetails({...billingDetails, [e.target.name]: e.target.value});
    };
    const handleSaveAddress = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.post('http://localhost:3000/api/address', billingDetails);
            if (res.data.success) {
                setIsAddressOpen(false);
            }
        } catch(error) {
            console.log('Lưu địa chỉ thất bại:', error.response.data);
        }
    };
    const handlePlaceOrder = async (e) => {
        e.preventDefault();
        if (!billingDetails.firstName || !billingDetails.streetAddress || !billingDetails.townCity || !billingDetails.phoneNumber || !billingDetails.email) {
            setIsAddressOpen(true);
            return;
        }

        const orderData = {
            ...billingDetails,
            products: productsSelected,
            subtotal: Subtotal,
            paymentMethod: paymentMethod
        };
        try {
            const res = await axios.post('http://localhost:3000/api/orders', orderData);
            if (res.data.success) {
                if (paymentMethod === 'bank') {
                    navigate('/bank-payment', { state: { order: res.data.data } });
                } else {
                    alert(res.data.message);
                }
            }

        } catch(error) {
            console.log('Đặt hàng thất bại:', error.message);
            console.log('Đặt hàng thất bại:', error.response.data);

        }
    };

    return (
        <>
        {isAddressOpen && <AddressPopup onClose={() => setIsAddressOpen(false)} billingDetails={billingDetails} handleChange={handleChange} handleSaveAddress={handleSaveAddress} /> }
            <TopHeader />
            <MainHeader />

            <div className="checkout-container">
                <div className="checkout-breadcrumb">
                    <span className="bc-cartData muted">Account</span>
                    <span className="bc-slash">/</span>
                    <span className="bc-cartData muted">My Account</span>
                    <span className="bc-slash">/</span>
                    <span className="bc-cartData muted">Product</span>
                    <span className="bc-slash">/</span>
                    <span className="bc-cartData muted">View Cart</span>
                    <span className="bc-slash">/</span>
                    <span className="bc-cartData active">CheckOut</span>
                </div>

                <div className="checkout-layout">
                   

                    {/* KHỐI PHẢI: TÓM TẮT ĐƠN HÀNG + THANH TOÁN */}
                    <div className="checkout-summary-box">
                        {productsSelected.map((cartData) => (
                            <div className="checkout-order-row" key={cartData.id}>
                                <div className="checkout-order-product">
                                    <div className="checkout-img-wrap">
                                        <img src={cartData.imgUrl} alt={cartData.name} className="checkout-order-img" />
                                        <span className="checkout-qty-badge">{cartData.quantity}</span>
                                    </div>
                                    <span>{cartData.name}</span>
                                </div>
                                <span className="checkout-order-price">{formatCurrency(cartData.price)}</span>
                            </div>
                        ))}

                        <div className="checkout-total-row">
                            <span>Subtotal:</span>
                            <span>{formatCurrency(Subtotal)}</span>
                        </div>
                        <div className="checkout-total-row">
                            <span>Shipping:</span>
                            <span>Free</span>
                        </div>
                        <div className="checkout-total-row checkout-total-final">
                            <span>Total:</span>
                            <span>{formatCurrency(Subtotal)}</span>
                        </div>

                        <div className="checkout-payment-row">
                            <label className="checkout-radio-row">
                                <input
                                    type="radio"
                                    name="payment"
                                    checked={paymentMethod === 'bank'}
                                    onChange={() => setPaymentMethod('bank')}
                                />
                                <span className="checkout-radio-fake"></span>
                                Bank
                            </label>
                            <PaymentIcons />
                        </div>

                        <label className="checkout-radio-row">
                            <input
                                type="radio"
                                name="payment"
                                checked={paymentMethod === 'cod'}
                                onChange={() => setPaymentMethod('cod')}
                            />
                            <span className="checkout-radio-fake"></span>
                            Cash on delivery
                        </label>

                        <div className="checkout-coupon-row">
                            <input type="text" placeholder="Coupon Code" className="checkout-coupon-input" />
                            <button type="button" className="checkout-coupon-btn">Apply Coupon</button>
                        </div>

                        <button type="button" className="checkout-place-order-btn" onClick={handlePlaceOrder}>Place Order</button>
                    </div>
                </div>
            </div>

            <Footer />
        </>
    )
};

export default CheckOut;
