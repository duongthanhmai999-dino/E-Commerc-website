import './AddressPopup.css';

export default function AddressPopup({ onClose, billingDetails, handleChange, handleSaveAddress }) {
    return (
        <div className="address-popup-overlay">
            <div className="address-popup">
                <button type="button" className="address-popup-close" onClick={onClose}>✕</button>
                <h1 className="address-popup-title">Billing Details</h1>

                <form id="checkout-form" className="address-popup-form" onSubmit={handleSaveAddress}>
                    <div className="address-popup-field">
                        <label>First Name<span className="required">*</span></label>
                        <input type="text" name="firstName" value={billingDetails.firstName} onChange={handleChange} placeholder="Enter your first name" />
                    </div>

                    <div className="address-popup-field">
                        <label>Company Name</label>
                        <input type="text" name="companyName" value={billingDetails.companyName} onChange={handleChange} placeholder="Enter your company name" />
                    </div>

                    <div className="address-popup-field">
                        <label>Street Address<span className="required">*</span></label>
                        <input type="text" name="streetAddress" value={billingDetails.streetAddress} onChange={handleChange} placeholder="House number and street name" />
                    </div>

                    <div className="address-popup-field">
                        <label>Apartment, floor, etc. (optional)</label>
                        <input type="text" name="apartment" value={billingDetails.apartment} onChange={handleChange} placeholder="Apartment, suite, unit, floor..." />
                    </div>

                    <div className="address-popup-field">
                        <label>Town/City<span className="required">*</span></label>
                        <input type="text" name="townCity" value={billingDetails.townCity} onChange={handleChange} placeholder="Enter your town or city" />
                    </div>

                    <div className="address-popup-field">
                        <label>Phone Number<span className="required">*</span></label>
                        <input type="text" name="phoneNumber" value={billingDetails.phoneNumber} onChange={handleChange} placeholder="Enter your phone number" />
                    </div>

                    <div className="address-popup-field">
                        <label>Email Address<span className="required">*</span></label>
                        <input type="email" name="email" value={billingDetails.email} onChange={handleChange} placeholder="example@gmail.com" />
                    </div>

                    <label className="address-popup-checkbox-row">
                        <input type="checkbox" defaultChecked />
                        <span className="address-popup-checkbox-fake"></span>
                        Save this information for faster check-out next time
                    </label>

                    <button type="submit" className="address-popup-save-btn">Save</button>
                </form>
            </div>
        </div>
    );
}
