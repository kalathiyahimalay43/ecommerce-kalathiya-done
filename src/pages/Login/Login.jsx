import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaEnvelope, FaLock, FaEye, FaEyeSlash } from 'react-icons/fa';
import { useAuth } from '../../context/AuthContext';
import './Auth.css';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        setError('');
        const result = login(email, password);
        if (result.success) {
            navigate('/');
        } else {
            setError(result.message);
        }
    };

    return (
        <div className="auth" id="login-page">
            <div className="auth__card card">
                <div className="auth__header">
                    <Link to="/" className="auth__logo">⚡ Dasaram shopping center</Link>
                    <h1>Sign In</h1>
                    <p>Welcome back! Please sign in to your account.</p>
                </div>

                {error && <div className="auth__error">{error}</div>}

                <form onSubmit={handleSubmit} className="auth__form">
                    <div className="form-group">
                        <label htmlFor="login-email">Email</label>
                        <div className="auth__input-wrapper">
                            <FaEnvelope className="auth__input-icon" />
                            <input
                                id="login-email"
                                className="auth__input"
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="you@example.com"
                                required
                            />
                        </div>
                    </div>

                    <div className="form-group">
                        <label htmlFor="login-password">Password</label>
                        <div className="auth__input-wrapper">
                            <FaLock className="auth__input-icon" />
                            <input
                                id="login-password"
                                className="auth__input"
                                type={showPassword ? 'text' : 'password'}
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="Enter your password"
                                required
                                minLength={6}
                            />
                            <button
                                type="button"
                                className="auth__toggle-pw"
                                onClick={() => setShowPassword(!showPassword)}
                            >
                                {showPassword ? <FaEyeSlash /> : <FaEye />}
                            </button>
                        </div>
                    </div>

                    <button type="submit" className="btn btn-primary auth__submit">
                        Sign In
                    </button>
                </form>

                <div className="auth__divider"><span>New to Dasaram shopping center?</span></div>
                <Link to="/signup" className="btn btn-outline auth__alt-btn">
                    Create your Dasaram shopping center account
                </Link>
            </div>
        </div>
    );
};

export default Login;
