import { Link } from 'react-router-dom';
import { FaHeart, FaShoppingCart, FaTrash } from 'react-icons/fa';
import ProductCard from '../../components/ProductCard/ProductCard';
import { useWishlist } from '../../context/WishlistContext';
import './Wishlist.css';

const Wishlist = () => {
    const { wishlistItems, removeFromWishlist } = useWishlist();

    if (wishlistItems.length === 0) {
        return (
            <div className="wishlist__empty container" id="wishlist-page">
                <div className="wishlist__empty-content">
                    <FaHeart className="wishlist__empty-icon" />
                    <h2>Your Wishlist is Empty</h2>
                    <p>Save items you love to your wishlist and find them here later.</p>
                    <Link to="/products" className="btn btn-primary">Explore Products</Link>
                </div>
            </div>
        );
    }

    return (
        <div className="wishlist container" id="wishlist-page">
            <h1 className="wishlist__title">
                My Wishlist <span className="wishlist__count">({wishlistItems.length} items)</span>
            </h1>
            <div className="wishlist__grid">
                {wishlistItems.map((product) => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>
        </div>
    );
};

export default Wishlist;
