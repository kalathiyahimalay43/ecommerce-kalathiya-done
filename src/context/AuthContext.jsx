import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

/**
 * AuthProvider — manages user authentication state with localStorage persistence.
 * Uses mock authentication (no real backend).
 */
export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(() => {
        const saved = localStorage.getItem('dasaram_user');
        return saved ? JSON.parse(saved) : null;
    });

    useEffect(() => {
        if (user) {
            localStorage.setItem('dasaram_user', JSON.stringify(user));
        } else {
            localStorage.removeItem('dasaram_user');
        }
    }, [user]);

    /**
     * Mock login — accepts any email/password, stores user info.
     */
    const login = (email, password) => {
        if (!email || !password) {
            return { success: false, message: 'Email and password are required.' };
        }
        if (password.length < 6) {
            return { success: false, message: 'Password must be at least 6 characters.' };
        }

        // Check if user was previously registered
        const registeredUsers = JSON.parse(localStorage.getItem('dasaram_registered') || '[]');
        const found = registeredUsers.find((u) => u.email === email);

        if (found) {
            if (found.password !== password) {
                return { success: false, message: 'Incorrect password.' };
            }
            const userData = { name: found.name, email: found.email, isLoggedIn: true };
            setUser(userData);
            return { success: true };
        }

        // Auto-login for demo purposes
        const name = email.split('@')[0];
        const userData = { name, email, isLoggedIn: true };
        setUser(userData);
        return { success: true };
    };

    /**
     * Mock signup — stores user in localStorage registry.
     */
    const signup = (name, email, password) => {
        if (!name || !email || !password) {
            return { success: false, message: 'All fields are required.' };
        }
        if (password.length < 6) {
            return { success: false, message: 'Password must be at least 6 characters.' };
        }
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return { success: false, message: 'Please enter a valid email address.' };
        }

        const registeredUsers = JSON.parse(localStorage.getItem('dasaram_registered') || '[]');
        if (registeredUsers.find((u) => u.email === email)) {
            return { success: false, message: 'An account with this email already exists.' };
        }

        registeredUsers.push({ name, email, password });
        localStorage.setItem('dasaram_registered', JSON.stringify(registeredUsers));

        const userData = { name, email, isLoggedIn: true };
        setUser(userData);
        return { success: true };
    };

    const logout = () => {
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, login, signup, logout }}>
            {children}
        </AuthContext.Provider>
    );
};
