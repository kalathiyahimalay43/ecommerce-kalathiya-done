import { Link } from 'react-router-dom';
import { FaHeart, FaRegHeart, FaShoppingCart } from 'react-icons/fa';
import StarRating from '../StarRating/StarRating';
import LazyImage from '../LazyImage/LazyImage';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import './ProductCard.css';

/**
 * ProductCard — displays a product in grid layout with image, details, and actions.
 */
const ProductCard = ({ product }) => {
    const { addToCart } = useCart();
    const { toggleWishlist, isInWishlist } = useWishlist();
    const wishlisted = isInWishlist(product.id);
    const discount = Math.round(
        ((product.originalPrice - product.price) / product.originalPrice) * 100
    );

    const handleAddToCart = (e) => {
        e.preventDefault();
        e.stopPropagation();
        addToCart(product);
    };

    const handleToggleWishlist = (e) => {
        e.preventDefault();
        e.stopPropagation();
        toggleWishlist(product);
    };

    return (
        <Link to={`/product/${product.id}`} className="product-card card" id={`product-card-${product.id}`}>
            <div className="product-card__image-wrapper">
                <LazyImage
                    src={product.images[0]}
                    alt={product.title}
                    className="product-card__image"
                />
                {discount > 0 && (
                    <span className="product-card__discount badge badge-deal">
                        -{discount}%
                    </span>
                )}
                <button
                    className={`product-card__wishlist ${wishlisted ? 'active' : ''}`}
                    onClick={handleToggleWishlist}
                    aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
                >
                    {wishlisted ? <FaHeart /> : <FaRegHeart />}
                </button>
            </div>
            <div className="product-card__info">
                <p className="product-card__category">{product.category}</p>
                <h3 className="product-card__title">{product.title}</h3>
                <StarRating rating={product.rating} reviewCount={product.reviewCount} size={13} />
                <div className="product-card__pricing">
                    <span className="price">${product.price.toFixed(2)}</span>
                    {product.originalPrice > product.price && (
                        <span className="price-original">${product.originalPrice.toFixed(2)}</span>
                    )}
                </div>
                {!product.inStock && <span className="product-card__oos">Out of Stock</span>}
                {product.inStock && (
                    <button className="product-card__add-btn btn btn-primary" onClick={handleAddToCart}>
                        <FaShoppingCart size={12} />
                        Add to Cart
                    </button>
                )}
            </div>
        </Link>
    );
};

export default ProductCard;
