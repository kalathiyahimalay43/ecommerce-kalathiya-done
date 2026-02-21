import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { FaShoppingCart, FaBolt, FaHeart, FaRegHeart, FaCheck, FaTruck, FaShieldAlt, FaUndo } from 'react-icons/fa';
import StarRating from '../../components/StarRating/StarRating';
import ProductCard from '../../components/ProductCard/ProductCard';
import { getProductById, getProductsByCategory } from '../../data/products';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import './ProductDetails.css';

const ProductDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const product = getProductById(id);
    const { addToCart } = useCart();
    const { toggleWishlist, isInWishlist } = useWishlist();

    const [selectedImage, setSelectedImage] = useState(0);
    const [quantity, setQuantity] = useState(1);
    const [addedToCart, setAddedToCart] = useState(false);

    if (!product) {
        return (
            <div className="product-details__not-found container">
                <h2>Product Not Found</h2>
                <p>The product you're looking for doesn't exist.</p>
                <Link to="/products" className="btn btn-primary">Browse Products</Link>
            </div>
        );
    }

    const wishlisted = isInWishlist(product.id);
    const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);
    const relatedProducts = getProductsByCategory(product.category).filter((p) => p.id !== product.id).slice(0, 4);

    const handleAddToCart = () => {
        addToCart(product, quantity);
        setAddedToCart(true);
        setTimeout(() => setAddedToCart(false), 2000);
    };

    const handleBuyNow = () => {
        addToCart(product, quantity);
        navigate('/checkout');
    };

    return (
        <div className="product-details" id="product-details-page">
            <div className="product-details__breadcrumb container">
                <Link to="/">Home</Link> / <Link to={`/products?category=${product.category}`}>{product.category}</Link> / <span>{product.title}</span>
            </div>

            <div className="product-details__main container">
                {/* Image Gallery */}
                <div className="product-details__gallery">
                    <div className="product-details__main-image">
                        <img src={product.images[selectedImage]} alt={product.title} />
                        {discount > 0 && <span className="badge badge-deal product-details__discount">-{discount}%</span>}
                    </div>
                    {product.images.length > 1 && (
                        <div className="product-details__thumbnails">
                            {product.images.map((img, i) => (
                                <button
                                    key={i}
                                    className={`product-details__thumb ${i === selectedImage ? 'active' : ''}`}
                                    onMouseEnter={() => setSelectedImage(i)}
                                    onClick={() => setSelectedImage(i)}
                                >
                                    <img src={img} alt={`${product.title} view ${i + 1}`} />
                                </button>
                            ))}
                        </div>
                    )}
                </div>

                {/* Product Info */}
                <div className="product-details__info">
                    <h1 className="product-details__title">{product.title}</h1>
                    <div className="product-details__meta">
                        <StarRating rating={product.rating} reviewCount={product.reviewCount} size={16} />
                        <span className="product-details__seller">by <strong>{product.seller}</strong></span>
                    </div>

                    <div className="product-details__price-box">
                        <div className="product-details__price-row">
                            {discount > 0 && <span className="price-discount">-{discount}%</span>}
                            <span className="price product-details__current-price">${product.price.toFixed(2)}</span>
                        </div>
                        {product.originalPrice > product.price && (
                            <p className="product-details__mrp">M.R.P.: <span className="price-original">${product.originalPrice.toFixed(2)}</span></p>
                        )}
                    </div>

                    <p className="product-details__desc">{product.description}</p>

                    {product.features.length > 0 && (
                        <div className="product-details__features">
                            <h3>Key Features</h3>
                            <ul>
                                {product.features.map((f, i) => (
                                    <li key={i}><FaCheck className="product-details__check" /> {f}</li>
                                ))}
                            </ul>
                        </div>
                    )}

                    <div className="product-details__badges">
                        <div className="product-details__badge-item"><FaTruck /> Free Delivery</div>
                        <div className="product-details__badge-item"><FaUndo /> 30-Day Returns</div>
                        <div className="product-details__badge-item"><FaShieldAlt /> 1 Year Warranty</div>
                    </div>

                    {/* Actions */}
                    <div className="product-details__actions">
                        {product.inStock ? (
                            <>
                                <p className="product-details__stock-status in-stock">In Stock</p>
                                <div className="product-details__qty">
                                    <label>Qty:</label>
                                    <select value={quantity} onChange={(e) => setQuantity(Number(e.target.value))}>
                                        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
                                            <option key={n} value={n}>{n}</option>
                                        ))}
                                    </select>
                                </div>
                                <button
                                    className={`btn btn-primary product-details__add-btn ${addedToCart ? 'added' : ''}`}
                                    onClick={handleAddToCart}
                                >
                                    {addedToCart ? <><FaCheck /> Added to Cart</> : <><FaShoppingCart /> Add to Cart</>}
                                </button>
                                <button className="btn btn-secondary product-details__buy-btn" onClick={handleBuyNow}>
                                    <FaBolt /> Buy Now
                                </button>
                            </>
                        ) : (
                            <p className="product-details__stock-status out-of-stock">Currently Unavailable</p>
                        )}
                        <button
                            className={`btn btn-outline product-details__wishlist-btn ${wishlisted ? 'wishlisted' : ''}`}
                            onClick={() => toggleWishlist(product)}
                        >
                            {wishlisted ? <><FaHeart /> In Wishlist</> : <><FaRegHeart /> Add to Wishlist</>}
                        </button>
                    </div>
                </div>
            </div>

            {/* Reviews */}
            {product.reviews && product.reviews.length > 0 && (
                <section className="product-details__reviews container">
                    <h2 className="section-title">Customer Reviews</h2>
                    <div className="product-details__reviews-list">
                        {product.reviews.map((review, i) => (
                            <div key={i} className="product-details__review card">
                                <div className="product-details__review-header">
                                    <strong>{review.user}</strong>
                                    <StarRating rating={review.rating} size={12} />
                                </div>
                                <p>{review.comment}</p>
                                <span className="product-details__review-date">{review.date}</span>
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {/* Related Products */}
            {relatedProducts.length > 0 && (
                <section className="product-details__related container">
                    <h2 className="section-title">Related Products</h2>
                    <div className="product-details__related-grid">
                        {relatedProducts.map((p) => (
                            <ProductCard key={p.id} product={p} />
                        ))}
                    </div>
                </section>
            )}
        </div>
    );
};

export default ProductDetails;
