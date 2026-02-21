import { Link } from 'react-router-dom';
import { FaGithub, FaTwitter, FaInstagram, FaLinkedin } from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
    const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

    return (
        <footer className="footer">
            <button className="footer__back-top" onClick={scrollToTop}>
                Back to top
            </button>

            <div className="footer__main">
                <div className="container footer__grid">
                    <div className="footer__col">
                        <h4>Get to Know Us</h4>
                        <Link to="/">About Dasaram shopping center</Link>
                        <Link to="/">Careers</Link>
                        <Link to="/">Press Releases</Link>
                        <Link to="/">Dasaram shopping center Science</Link>
                    </div>
                    <div className="footer__col">
                        <h4>Make Money with Us</h4>
                        <Link to="/">Sell on Dasaram shopping center</Link>
                        <Link to="/">Become an Affiliate</Link>
                        <Link to="/">Advertise Products</Link>
                        <Link to="/">Self-Publish</Link>
                    </div>
                    <div className="footer__col">
                        <h4>Shop With Us</h4>
                        <Link to="/cart">Your Cart</Link>
                        <Link to="/wishlist">Your Wishlist</Link>
                        <Link to="/products">All Products</Link>
                        <Link to="/">Shipping Rates</Link>
                    </div>
                    <div className="footer__col">
                        <h4>Let Us Help You</h4>
                        <Link to="/">Help Center</Link>
                        <Link to="/">Returns & Refunds</Link>
                        <Link to="/">Manage Your Account</Link>
                        <Link to="/">Contact Us</Link>
                    </div>
                </div>
            </div>

            <div className="footer__bottom">
                <div className="container footer__bottom-inner">
                    <Link to="/" className="footer__logo" onClick={scrollToTop}>
                        <span>⚡</span> Dasaram shopping center
                    </Link>
                    <div className="footer__social">
                        <a href="#" aria-label="GitHub"><FaGithub /></a>
                        <a href="#" aria-label="Twitter"><FaTwitter /></a>
                        <a href="#" aria-label="Instagram"><FaInstagram /></a>
                        <a href="#" aria-label="LinkedIn"><FaLinkedin /></a>
                    </div>
                    <p className="footer__copy">© 2026 Dasaram shopping center. All rights reserved. Demo project.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
