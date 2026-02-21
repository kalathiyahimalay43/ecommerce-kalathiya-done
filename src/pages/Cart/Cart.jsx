import { Link, useNavigate } from 'react-router-dom';
import { FaTrash, FaMinus, FaPlus, FaShoppingCart, FaArrowRight, FaTag } from 'react-icons/fa';
import { useCart } from '../../context/CartContext';
import LazyImage from '../../components/LazyImage/LazyImage';
import './Cart.css';

const Cart = () => {
    const { cartItems, removeFromCart, updateQuantity, totalItems, totalPrice, totalSavings, clearCart } = useCart();
    const navigate = useNavigate();

    if (cartItems.length === 0) {
        return (
            <div className="cart__empty container" id="cart-page">
                <div className="cart__empty-content">
                    <FaShoppingCart className="cart__empty-icon" />
                    <h2>Your Cart is Empty</h2>
                    <p>Looks like you haven't added anything yet.</p>
                    <Link to="/products" className="btn btn-primary">Start Shopping</Link>
                </div>
            </div>
        );
    }

    return (
        <div className="cart container" id="cart-page">
            <h1 className="cart__title">Shopping Cart</h1>
            <div className="cart__layout">
                {/* Cart Items */}
                <div className="cart__items">
                    <div className="cart__header-row">
                        <span>{totalItems} item{totalItems !== 1 ? 's' : ''} in your cart</span>
                        <button className="cart__clear-btn" onClick={clearCart}>Clear Cart</button>
                    </div>
                    {cartItems.map((item) => (
                        <div key={item.id} className="cart__item card">
                            <Link to={`/product/${item.id}`} className="cart__item-image">
                                <LazyImage src={item.images[0]} alt={item.title} className="cart__item-img" />
                            </Link>
                            <div className="cart__item-info">
                                <Link to={`/product/${item.id}`} className="cart__item-title">{item.title}</Link>
                                <p className="cart__item-seller">Sold by: {item.seller}</p>
                                <div className="cart__item-pricing">
                                    <span className="price">${item.price.toFixed(2)}</span>
                                    {item.originalPrice > item.price && (
                                        <span className="price-original">${item.originalPrice.toFixed(2)}</span>
                                    )}
                                </div>
                                <div className="cart__item-actions">
                                    <div className="cart__qty-control">
                                        <button onClick={() => updateQuantity(item.id, item.quantity - 1)} aria-label="Decrease"><FaMinus /></button>
                                        <span>{item.quantity}</span>
                                        <button onClick={() => updateQuantity(item.id, item.quantity + 1)} aria-label="Increase"><FaPlus /></button>
                                    </div>
                                    <button className="cart__remove-btn" onClick={() => removeFromCart(item.id)}>
                                        <FaTrash /> Remove
                                    </button>
                                </div>
                            </div>
                            <div className="cart__item-subtotal">
                                <span className="price">${(item.price * item.quantity).toFixed(2)}</span>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Order Summary */}
                <div className="cart__summary card">
                    <h3>Order Summary</h3>
                    <div className="cart__summary-row">
                        <span>Items ({totalItems})</span>
                        <span>${(totalPrice + totalSavings).toFixed(2)}</span>
                    </div>
                    {totalSavings > 0 && (
                        <div className="cart__summary-row cart__savings">
                            <span><FaTag /> Savings</span>
                            <span>-${totalSavings.toFixed(2)}</span>
                        </div>
                    )}
                    <div className="cart__summary-row">
                        <span>Shipping</span>
                        <span className="cart__free-shipping">{totalPrice >= 50 ? 'FREE' : '$5.99'}</span>
                    </div>
                    <div className="cart__summary-divider"></div>
                    <div className="cart__summary-row cart__summary-total">
                        <span>Total</span>
                        <span>${(totalPrice + (totalPrice >= 50 ? 0 : 5.99)).toFixed(2)}</span>
                    </div>
                    {totalPrice < 50 && (
                        <p className="cart__free-ship-note">Add ${(50 - totalPrice).toFixed(2)} more for free shipping!</p>
                    )}
                    <button className="btn btn-primary cart__checkout-btn" onClick={() => navigate('/checkout')}>
                        Proceed to Checkout <FaArrowRight />
                    </button>
                    <Link to="/products" className="cart__continue-link">Continue Shopping</Link>
                </div>
            </div>
        </div>
    );
};

export default Cart;
