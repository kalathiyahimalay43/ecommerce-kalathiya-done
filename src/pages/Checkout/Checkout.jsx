import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { FaCheckCircle, FaCreditCard, FaMoneyBillWave, FaMobileAlt } from 'react-icons/fa';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import './Checkout.css';

const PAYMENT_METHODS = [
    { id: 'card', label: 'Credit / Debit Card', icon: <FaCreditCard /> },
    { id: 'upi', label: 'UPI Payment', icon: <FaMobileAlt /> },
    { id: 'cod', label: 'Cash on Delivery', icon: <FaMoneyBillWave /> },
];

const Checkout = () => {
    const { cartItems, totalPrice, totalSavings, clearCart } = useCart();
    const { user } = useAuth();
    const navigate = useNavigate();

    const [step, setStep] = useState(1);
    const [orderPlaced, setOrderPlaced] = useState(false);
    const [placedOrderId, setPlacedOrderId] = useState('');
    const [address, setAddress] = useState({
        fullName: user?.name || '',
        phone: '',
        street: '',
        city: '',
        state: '',
        zip: '',
    });
    const [paymentMethod, setPaymentMethod] = useState('card');
    const [errors, setErrors] = useState({});

    const shipping = totalPrice >= 50 ? 0 : 5.99;
    const tax = +(totalPrice * 0.08).toFixed(2);
    const orderTotal = totalPrice + shipping + tax;

    const validateAddress = () => {
        const errs = {};
        if (!address.fullName.trim()) errs.fullName = 'Full name is required';
        if (!address.phone.trim()) errs.phone = 'Phone number is required';
        if (!address.street.trim()) errs.street = 'Address is required';
        if (!address.city.trim()) errs.city = 'City is required';
        if (!address.state.trim()) errs.state = 'State is required';
        if (!address.zip.trim()) errs.zip = 'ZIP code is required';
        setErrors(errs);
        return Object.keys(errs).length === 0;
    };

    const handleAddressSubmit = (e) => {
        e.preventDefault();
        if (validateAddress()) setStep(2);
    };

    const handlePlaceOrder = () => {
        const orderId = `SV${Date.now().toString().slice(-8)}`;
        setPlacedOrderId(orderId);
        const orderData = {
            id: orderId,
            date: new Date().toLocaleString(),
            items: cartItems,
            address: address,
            paymentMethod: paymentMethod,
            total: orderTotal,
            status: 'Processing'
        };

        // Save to localStorage
        const existingOrders = JSON.parse(localStorage.getItem('dasaram_orders') || '[]');
        localStorage.setItem('dasaram_orders', JSON.stringify([orderData, ...existingOrders]));

        setOrderPlaced(true);
        clearCart();
    };

    if (cartItems.length === 0 && !orderPlaced) {
        return (
            <div className="checkout__empty container">
                <h2>Your cart is empty</h2>
                <p>Add some items before checking out.</p>
                <Link to="/products" className="btn btn-primary">Shop Now</Link>
            </div>
        );
    }

    if (orderPlaced) {
        return (
            <div className="checkout__success container" id="checkout-success">
                <FaCheckCircle className="checkout__success-icon" />
                <h1>Order Placed Successfully!</h1>
                <p>Thank you for shopping with Dasaram shopping center.</p>
                <p className="checkout__order-id">Order ID: #{placedOrderId}</p>
                <p className="checkout__delivery">Expected delivery: 3–5 business days</p>
                <button className="btn btn-primary" onClick={() => navigate('/')}>Continue Shopping</button>
            </div>
        );
    }

    return (
        <div className="checkout container" id="checkout-page">
            <h1 className="checkout__title">Checkout</h1>

            {/* Progress Steps */}
            <div className="checkout__steps">
                <div className={`checkout__step ${step >= 1 ? 'active' : ''}`}><span>1</span> Address</div>
                <div className="checkout__step-line"></div>
                <div className={`checkout__step ${step >= 2 ? 'active' : ''}`}><span>2</span> Payment</div>
                <div className="checkout__step-line"></div>
                <div className={`checkout__step ${step >= 3 ? 'active' : ''}`}><span>3</span> Review</div>
            </div>

            <div className="checkout__layout">
                <div className="checkout__main">
                    {/* Step 1: Address */}
                    {step === 1 && (
                        <form className="checkout__address card" onSubmit={handleAddressSubmit}>
                            <h2>Shipping Address</h2>
                            <div className="checkout__form-grid">
                                <div className="form-group">
                                    <label>Full Name</label>
                                    <input value={address.fullName} onChange={(e) => setAddress({ ...address, fullName: e.target.value })} />
                                    {errors.fullName && <p className="form-error">{errors.fullName}</p>}
                                </div>
                                <div className="form-group">
                                    <label>Phone Number</label>
                                    <input value={address.phone} onChange={(e) => setAddress({ ...address, phone: e.target.value })} type="tel" />
                                    {errors.phone && <p className="form-error">{errors.phone}</p>}
                                </div>
                                <div className="form-group checkout__full-width">
                                    <label>Street Address</label>
                                    <input value={address.street} onChange={(e) => setAddress({ ...address, street: e.target.value })} />
                                    {errors.street && <p className="form-error">{errors.street}</p>}
                                </div>
                                <div className="form-group">
                                    <label>City</label>
                                    <input value={address.city} onChange={(e) => setAddress({ ...address, city: e.target.value })} />
                                    {errors.city && <p className="form-error">{errors.city}</p>}
                                </div>
                                <div className="form-group">
                                    <label>State</label>
                                    <input value={address.state} onChange={(e) => setAddress({ ...address, state: e.target.value })} />
                                    {errors.state && <p className="form-error">{errors.state}</p>}
                                </div>
                                <div className="form-group">
                                    <label>ZIP Code</label>
                                    <input value={address.zip} onChange={(e) => setAddress({ ...address, zip: e.target.value })} />
                                    {errors.zip && <p className="form-error">{errors.zip}</p>}
                                </div>
                            </div>
                            <button type="submit" className="btn btn-primary checkout__next-btn">Continue to Payment</button>
                        </form>
                    )}

                    {/* Step 2: Payment */}
                    {step === 2 && (
                        <div className="checkout__payment card">
                            <h2>Payment Method</h2>
                            <div className="checkout__payment-options">
                                {PAYMENT_METHODS.map((pm) => (
                                    <label
                                        key={pm.id}
                                        className={`checkout__payment-option ${paymentMethod === pm.id ? 'selected' : ''}`}
                                    >
                                        <input type="radio" name="payment" value={pm.id} checked={paymentMethod === pm.id} onChange={() => setPaymentMethod(pm.id)} />
                                        <span className="checkout__payment-icon">{pm.icon}</span>
                                        <span>{pm.label}</span>
                                    </label>
                                ))}
                            </div>

                            {paymentMethod === 'card' && (
                                <div className="checkout__card-form">
                                    <div className="form-group"><label>Card Number</label><input placeholder="1234 5678 9012 3456" /></div>
                                    <div className="checkout__card-row">
                                        <div className="form-group"><label>Expiry</label><input placeholder="MM/YY" /></div>
                                        <div className="form-group"><label>CVV</label><input placeholder="123" type="password" /></div>
                                    </div>
                                </div>
                            )}

                            <div className="checkout__payment-nav">
                                <button className="btn btn-outline" onClick={() => setStep(1)}>Back</button>
                                <button className="btn btn-primary" onClick={() => setStep(3)}>Review Order</button>
                            </div>
                        </div>
                    )}

                    {/* Step 3: Review */}
                    {step === 3 && (
                        <div className="checkout__review card">
                            <h2>Review Your Order</h2>
                            <div className="checkout__review-section">
                                <h3>Shipping To</h3>
                                <p>{address.fullName}<br />{address.street}<br />{address.city}, {address.state} {address.zip}<br />{address.phone}</p>
                            </div>
                            <div className="checkout__review-section">
                                <h3>Payment</h3>
                                <p>{PAYMENT_METHODS.find((p) => p.id === paymentMethod)?.label}</p>
                            </div>
                            <div className="checkout__review-section">
                                <h3>Items ({cartItems.length})</h3>
                                {cartItems.map((item) => (
                                    <div key={item.id} className="checkout__review-item">
                                        <img src={item.images[0]} alt={item.title} />
                                        <div>
                                            <p>{item.title}</p>
                                            <span>Qty: {item.quantity} × ${item.price.toFixed(2)}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <div className="checkout__payment-nav">
                                <button className="btn btn-outline" onClick={() => setStep(2)}>Back</button>
                                <button className="btn btn-secondary checkout__place-order" onClick={handlePlaceOrder}>
                                    Place Order — ${orderTotal.toFixed(2)}
                                </button>
                            </div>
                        </div>
                    )}
                </div>

                {/* Sidebar Summary */}
                <aside className="checkout__sidebar card">
                    <h3>Order Summary</h3>
                    <div className="checkout__sidebar-row"><span>Items</span><span>${totalPrice.toFixed(2)}</span></div>
                    {totalSavings > 0 && <div className="checkout__sidebar-row checkout__sidebar-savings"><span>Savings</span><span>-${totalSavings.toFixed(2)}</span></div>}
                    <div className="checkout__sidebar-row"><span>Shipping</span><span>{shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}</span></div>
                    <div className="checkout__sidebar-row"><span>Tax</span><span>${tax.toFixed(2)}</span></div>
                    <div className="checkout__sidebar-divider"></div>
                    <div className="checkout__sidebar-row checkout__sidebar-total"><span>Total</span><span>${orderTotal.toFixed(2)}</span></div>
                </aside>
            </div>
        </div>
    );
};

export default Checkout;
