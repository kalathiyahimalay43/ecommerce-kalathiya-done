import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaUser, FaEnvelope, FaLock, FaEye, FaEyeSlash } from 'react-icons/fa';
import { useAuth } from '../../context/AuthContext';
import './Auth.css';

const Signup = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const { signup } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        setError('');

        if (password !== confirmPassword) {
            setError('Passwords do not match.');
            return;
        }

        const result = signup(name, email, password);
        if (result.success) {
            navigate('/');
        } else {
            setError(result.message);
        }
    };

    return (
        <div className="auth" id="signup-page">
            <div className="auth__card card">
                <div className="auth__header">
                    <Link to="/" className="auth__logo">⚡ Dasaram shopping center</Link>
                    <h1>Create Account</h1>
                    <p>Join Dasaram shopping center for the best shopping experience.</p>
                </div>

                {error && <div className="auth__error">{error}</div>}

                <form onSubmit={handleSubmit} className="auth__form">
                    <div className="form-group">
                        <label htmlFor="signup-name">Your Name</label>
                        <div className="auth__input-wrapper">
                            <FaUser className="auth__input-icon" />
                            <input id="signup-name" className="auth__input" type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="John Doe" required />
                        </div>
                    </div>

                    <div className="form-group">
                        <label htmlFor="signup-email">Email</label>
                        <div className="auth__input-wrapper">
                            <FaEnvelope className="auth__input-icon" />
                            <input id="signup-email" className="auth__input" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" required />
                        </div>
                    </div>

                    <div className="form-group">
                        <label htmlFor="signup-password">Password</label>
                        <div className="auth__input-wrapper">
                            <FaLock className="auth__input-icon" />
                            <input
                                id="signup-password"
                                className="auth__input"
                                type={showPassword ? 'text' : 'password'}
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="At least 6 characters"
                                required
                                minLength={6}
                            />
                            <button type="button" className="auth__toggle-pw" onClick={() => setShowPassword(!showPassword)}>
                                {showPassword ? <FaEyeSlash /> : <FaEye />}
                            </button>
                        </div>
                    </div>

                    <div className="form-group">
                        <label htmlFor="signup-confirm">Confirm Password</label>
                        <div className="auth__input-wrapper">
                            <FaLock className="auth__input-icon" />
                            <input
                                id="signup-confirm"
                                className="auth__input"
                                type="password"
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                placeholder="Re-enter your password"
                                required
                                minLength={6}
                            />
                        </div>
                    </div>

                    <button type="submit" className="btn btn-primary auth__submit">
                        Create Account
                    </button>
                </form>

                <div className="auth__divider"><span>Already have an account?</span></div>
                <Link to="/login" className="btn btn-outline auth__alt-btn">
                    Sign In
                </Link>
            </div>
        </div>
    );
};

export default Signup;
