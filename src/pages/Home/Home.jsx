import { useState, useEffect, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaChevronLeft, FaChevronRight, FaArrowRight } from 'react-icons/fa';
import ProductCard from '../../components/ProductCard/ProductCard';
import { products, categories, banners, getFeaturedProducts, getTopRatedProducts } from '../../data/products';
import './Home.css';

const Home = () => {
    const [currentBanner, setCurrentBanner] = useState(0);
    const navigate = useNavigate();
    const featured = getFeaturedProducts();
    const topRated = getTopRatedProducts();

    // Auto-rotate banner every 5 seconds
    const nextBanner = useCallback(() => {
        setCurrentBanner((prev) => (prev + 1) % banners.length);
    }, []);

    const prevBanner = () => {
        setCurrentBanner((prev) => (prev - 1 + banners.length) % banners.length);
    };

    useEffect(() => {
        const timer = setInterval(nextBanner, 5000);
        return () => clearInterval(timer);
    }, [nextBanner]);

    return (
        <div className="home" id="home-page">
            {/* ── Hero Banner Carousel ─────────────── */}
            <section className="home__banner">
                <div className="home__banner-track">
                    {banners.map((banner, index) => (
                        <div
                            key={banner.id}
                            className={`home__banner-slide ${index === currentBanner ? 'active' : ''}`}
                            style={{ background: banner.bg }}
                        >
                            <div className="home__banner-content container">
                                <h1 style={{ color: banner.color }}>{banner.title}</h1>
                                <p style={{ color: banner.color, opacity: 0.85 }}>{banner.subtitle}</p>
                                <button
                                    className="btn btn-primary home__banner-cta"
                                    onClick={() => navigate(`/products?category=${banner.category}`)}
                                >
                                    {banner.cta} <FaArrowRight />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
                <button className="home__banner-nav home__banner-prev" onClick={prevBanner} aria-label="Previous">
                    <FaChevronLeft />
                </button>
                <button className="home__banner-nav home__banner-next" onClick={nextBanner} aria-label="Next">
                    <FaChevronRight />
                </button>
                <div className="home__banner-dots">
                    {banners.map((_, i) => (
                        <button
                            key={i}
                            className={`home__banner-dot ${i === currentBanner ? 'active' : ''}`}
                            onClick={() => setCurrentBanner(i)}
                            aria-label={`Slide ${i + 1}`}
                        />
                    ))}
                </div>
            </section>

            {/* ── Category Cards ───────────────────── */}
            <section className="home__section container">
                <h2 className="section-title">Shop By Category</h2>
                <div className="home__categories">
                    {categories.map((cat) => (
                        <Link
                            key={cat.id}
                            to={`/products?category=${cat.id}`}
                            className="home__category-card"
                            style={{ '--cat-color': cat.color }}
                        >
                            <span className="home__category-icon">{cat.icon}</span>
                            <span className="home__category-name">{cat.name}</span>
                        </Link>
                    ))}
                </div>
            </section>

            {/* ── Today's Deals ────────────────────── */}
            <section className="home__section container">
                <div className="home__section-header">
                    <h2 className="section-title">Today's Deals</h2>
                    <Link to="/products" className="home__view-all">
                        View all deals <FaArrowRight size={12} />
                    </Link>
                </div>
                <div className="home__product-grid">
                    {featured.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            </section>

            {/* ── Top Rated ────────────────────────── */}
            <section className="home__section container">
                <div className="home__section-header">
                    <h2 className="section-title">Top Rated Products</h2>
                    <Link to="/products" className="home__view-all">
                        See more <FaArrowRight size={12} />
                    </Link>
                </div>
                <div className="home__product-grid">
                    {topRated.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            </section>

            {/* ── Promo Banner ─────────────────────── */}
            <section className="home__promo container">
                <div className="home__promo-card">
                    <div className="home__promo-content">
                        <h2>Free Shipping on Orders Over $50</h2>
                        <p>Sign up for Dasaram shopping center Prime and get unlimited free shipping, exclusive deals, and more.</p>
                        <button className="btn btn-primary" onClick={() => navigate('/signup')}>
                            Sign Up Free
                        </button>
                    </div>
                    <div className="home__promo-visual">🚚✨</div>
                </div>
            </section>
        </div>
    );
};

export default Home;
