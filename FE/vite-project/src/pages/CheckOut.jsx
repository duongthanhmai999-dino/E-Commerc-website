import { useState } from 'react';
import './CheckOut.css';
import TopHeader from '../components/TopHeader';
import MainHeader from '../components/MainHeader';
import Footer from '../components/Footer';
import PaymentIcons from '../components/PaymentIcons';
import { useLocation } from 'react-router-dom';
import { formatCurrency } from '../utils/format';
import axios from 'axios';




const CheckOut = () => {
    const location = useLocation();
    const productsSelected = location.state?.myBox || [];
    const [paymentMethod, setPaymentMethod] = useState('cod');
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
    const handlePlaceOrder = async (e) => {
        e.preventDefault();
        const orderData = {
            ...billingDetails,
            products: productsSelected,
            subtotal: Subtotal,
            paymentMethod: paymentMethod
        };
        try {
            const res = await axios.post('http://localhost:3000/api/orders', orderData);
            if (res.data.success) {
                alert(res.data.message);
            }
        } catch(error) {
            console.log('Đặt hàng thất bại:', error.message);
            console.log('Đặt hàng thất bại:', error.response.data);

        }
    };

    return (
        <>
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
                    {/* KHỐI TRÁI: FORM BILLING DETAILS */}
                    <div className="checkout-form-box">
                        <h1 className="checkout-title">Billing Details</h1>

                        <form id="checkout-form" className="checkout-form" onSubmit={handlePlaceOrder}>
                            <div className="checkout-field">
                                <label>First Name<span className="required">*</span></label>
                                <input type="text" name="firstName" value={billingDetails.firstName} onChange={handleChange} />
                            </div>

                            <div className="checkout-field">
                                <label>Company Name</label>
                                <input type="text" name="companyName" value={billingDetails.companyName} onChange={handleChange} />
                            </div>

                            <div className="checkout-field">
                                <label>Street Address<span className="required">*</span></label>
                                <input type="text" name="streetAddress" value={billingDetails.streetAddress} onChange={handleChange} />
                            </div>

                            <div className="checkout-field">
                                <label>Apartment, floor, etc. (optional)</label>
                                <input type="text" name="apartment" value={billingDetails.apartment} onChange={handleChange} />
                            </div>

                            <div className="checkout-field">
                                <label>Town/City<span className="required">*</span></label>
                                <input type="text" name="townCity" value={billingDetails.townCity} onChange={handleChange} />
                            </div>

                            <div className="checkout-field">
                                <label>Phone Number<span className="required">*</span></label>
                                <input type="text" name="phoneNumber" value={billingDetails.phoneNumber} onChange={handleChange} />
                            </div>

                            <div className="checkout-field">
                                <label>Email Address<span className="required">*</span></label>
                                <input type="email" name="email" value={billingDetails.email} onChange={handleChange} />
                            </div>

                            <label className="checkout-checkbox-row">
                                <input type="checkbox" defaultChecked />
                                <span className="checkout-checkbox-fake"></span>
                                Save this information for faster check-out next time
                            </label>
                        </form>
                    </div>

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

                        <button type="submit" form="checkout-form" className="checkout-place-order-btn">Place Order</button>
                    </div>
                </div>
            </div>

            <Footer />
        </>
    )
};

export default CheckOut;
