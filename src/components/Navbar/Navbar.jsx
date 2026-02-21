import { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
    FaShoppingCart,
    FaUser,
    FaSearch,
    FaHeart,
    FaMoon,
    FaSun,
    FaBars,
    FaTimes,
    FaSignOutAlt,
    FaChevronDown,
} from 'react-icons/fa';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { useWishlist } from '../../context/WishlistContext';
import { useTheme } from '../../context/ThemeContext';
import { useSearch } from '../../context/SearchContext';
import { categories } from '../../data/products';
import logo from '../../assets/logo.jpg';
import './Navbar.css';

const Navbar = () => {
    const { totalItems } = useCart();
    const { user, logout } = useAuth();
    const { wishlistItems } = useWishlist();
    const { darkMode, toggleDarkMode } = useTheme();
    const { query, suggestions, showSuggestions, updateQuery, clearSearch, hideSuggestions } = useSearch();
    const navigate = useNavigate();

    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [userMenuOpen, setUserMenuOpen] = useState(false);
    const searchRef = useRef(null);
    const userMenuRef = useRef(null);

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (e) => {
            if (searchRef.current && !searchRef.current.contains(e.target)) {
                hideSuggestions();
            }
            if (userMenuRef.current && !userMenuRef.current.contains(e.target)) {
                setUserMenuOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, [hideSuggestions]);

    const handleSearch = (e) => {
        e.preventDefault();
        if (query.trim()) {
            hideSuggestions();
            navigate(`/products?search=${encodeURIComponent(query.trim())}`);
        }
    };

    const handleSuggestionClick = (product) => {
        clearSearch();
        navigate(`/product/${product.id}`);
    };

    return (
        <header className="navbar" id="main-navbar">
            {/* ── Top Bar ──────────────────────────── */}
            <div className="navbar__top">
                <div className="navbar__top-inner container">
                    <button
                        className="navbar__hamburger"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        aria-label="Toggle menu"
                    >
                        {mobileMenuOpen ? <FaTimes /> : <FaBars />}
                    </button>

                    <Link to="/" className="navbar__logo" onClick={clearSearch}>
                        <img src={logo} alt="Dasaram shopping center" className="navbar__logo-img" />
                        <span className="navbar__logo-text">Dasaram shopping center</span>
                    </Link>

                    {/* Search Bar */}
                    <form className="navbar__search" onSubmit={handleSearch} ref={searchRef}>
                        <input
                            type="text"
                            className="navbar__search-input"
                            placeholder="Search products, brands, and more..."
                            value={query}
                            onChange={(e) => updateQuery(e.target.value)}
                            id="search-input"
                        />
                        <button type="submit" className="navbar__search-btn" aria-label="Search">
                            <FaSearch />
                        </button>

                        {showSuggestions && suggestions.length > 0 && (
                            <div className="navbar__suggestions">
                                {suggestions.map((product) => (
                                    <button
                                        key={product.id}
                                        className="navbar__suggestion-item"
                                        onClick={() => handleSuggestionClick(product)}
                                    >
                                        <img src={product.images[0]} alt="" className="navbar__suggestion-img" />
                                        <div className="navbar__suggestion-info">
                                            <span className="navbar__suggestion-title">{product.title}</span>
                                            <span className="navbar__suggestion-price">${product.price.toFixed(2)}</span>
                                        </div>
                                    </button>
                                ))}
                            </div>
                        )}
                    </form>

                    {/* Right Actions */}
                    <div className="navbar__actions">
                        <button
                            className="navbar__action-btn navbar__theme-toggle"
                            onClick={toggleDarkMode}
                            aria-label="Toggle dark mode"
                            title={darkMode ? 'Light Mode' : 'Dark Mode'}
                        >
                            {darkMode ? <FaSun /> : <FaMoon />}
                        </button>

                        <Link to="/wishlist" className="navbar__action-btn" title="Wishlist" id="wishlist-link">
                            <FaHeart />
                            {wishlistItems.length > 0 && (
                                <span className="navbar__badge">{wishlistItems.length}</span>
                            )}
                        </Link>

                        <Link to="/cart" className="navbar__action-btn navbar__cart-btn" title="Cart" id="cart-link">
                            <FaShoppingCart />
                            {totalItems > 0 && (
                                <span className="navbar__badge">{totalItems}</span>
                            )}
                            <span className="navbar__cart-text">Cart</span>
                        </Link>

                        {/* User Menu */}
                        <div className="navbar__user-menu" ref={userMenuRef}>
                            {user ? (
                                <>
                                    <button
                                        className="navbar__action-btn navbar__user-btn"
                                        onClick={() => setUserMenuOpen(!userMenuOpen)}
                                    >
                                        <FaUser />
                                        <span className="navbar__user-name">{user.name}</span>
                                        <FaChevronDown size={10} />
                                    </button>
                                    {userMenuOpen && (
                                        <div className="navbar__dropdown">
                                            <div className="navbar__dropdown-header">
                                                <strong>Hello, {user.name}</strong>
                                                <small>{user.email}</small>
                                            </div>
                                            <button
                                                className="navbar__dropdown-item"
                                                onClick={() => {
                                                    logout();
                                                    setUserMenuOpen(false);
                                                    navigate('/');
                                                }}
                                            >
                                                <FaSignOutAlt /> Sign Out
                                            </button>
                                        </div>
                                    )}
                                </>
                            ) : (
                                <Link to="/login" className="navbar__action-btn navbar__login-btn" id="login-link">
                                    <FaUser />
                                    <span className="navbar__user-name">Sign In</span>
                                </Link>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* ── Category Nav ─────────────────────── */}
            <nav className={`navbar__categories ${mobileMenuOpen ? 'open' : ''}`}>
                <div className="navbar__categories-inner container">
                    <Link to="/products" className="navbar__cat-link" onClick={() => setMobileMenuOpen(false)}>
                        All Products
                    </Link>
                    {categories.map((cat) => (
                        <Link
                            key={cat.id}
                            to={`/products?category=${cat.id}`}
                            className="navbar__cat-link"
                            onClick={() => setMobileMenuOpen(false)}
                        >
                            <span className="navbar__cat-icon">{cat.icon}</span>
                            {cat.name}
                        </Link>
                    ))}
                </div>
            </nav>
        </header>
    );
};

export default Navbar;
