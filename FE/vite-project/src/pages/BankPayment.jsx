import './BankPayment.css';
import TopHeader from '../components/TopHeader';
import MainHeader from '../components/MainHeader';
import Footer from '../components/Footer';
import { useLocation, useNavigate } from 'react-router-dom';
import { formatCurrency } from '../utils/format';

const BANK_ID = 'MB';
const ACCOUNT_NO = '0000000000';
const ACCOUNT_NAME = 'NGUYEN VAN A';
const USD_TO_VND = 25000;

const BankPayment = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const order = location.state?.order;

    if (!order) {
        return (
            <>
                <TopHeader />
                <MainHeader />
                <div className="bank-container">
                    <p>Không tìm thấy đơn hàng.</p>
                </div>
                <Footer />
            </>
        );
    }

    const amountVND = order.subtotal * USD_TO_VND;
    const qrUrl = `https://img.vietqr.io/image/${BANK_ID}-${ACCOUNT_NO}-compact.png?amount=${amountVND}&addInfo=${order._id}&accountName=${encodeURIComponent(ACCOUNT_NAME)}`;

    return (
        <>
            <TopHeader />
            <MainHeader />

            <div className="bank-container">
                <div className="bank-box">
                    <h1 className="bank-title">Bank Transfer</h1>

                    <img src={qrUrl} alt="QR" className="bank-qr" />

                    <div className="bank-row">
                        <span>Bank:</span>
                        <span>{BANK_ID}</span>
                    </div>
                    <div className="bank-row">
                        <span>Account No:</span>
                        <span>{ACCOUNT_NO}</span>
                    </div>
                    <div className="bank-row">
                        <span>Account Name:</span>
                        <span>{ACCOUNT_NAME}</span>
                    </div>
                    <div className="bank-row">
                        <span>Amount:</span>
                        <span>{formatCurrency(amountVND, 'VND')}</span>
                    </div>
                    <div className="bank-row">
                        <span>Content:</span>
                        <span>{order._id}</span>
                    </div>

                    <button type="button" className="bank-done-btn" onClick={() => navigate('/')}>Done</button>
                </div>
            </div>

            <Footer />
        </>
    );
};

export default BankPayment;
