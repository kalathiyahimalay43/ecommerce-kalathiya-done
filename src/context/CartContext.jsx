import { createContext, useContext, useState, useEffect, useCallback } from 'react';

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

/**
 * CartProvider — manages shopping cart with localStorage persistence.
 */
export const CartProvider = ({ children }) => {
    const [cartItems, setCartItems] = useState(() => {
        const saved = localStorage.getItem('dasaram_cart');
        return saved ? JSON.parse(saved) : [];
    });

    // Persist cart to localStorage on every change
    useEffect(() => {
        localStorage.setItem('dasaram_cart', JSON.stringify(cartItems));
    }, [cartItems]);

    /** Add a product to cart or increment quantity if already present */
    const addToCart = useCallback((product, quantity = 1) => {
        setCartItems((prev) => {
            const existing = prev.find((item) => item.id === product.id);
            if (existing) {
                return prev.map((item) =>
                    item.id === product.id
                        ? { ...item, quantity: item.quantity + quantity }
                        : item
                );
            }
            return [...prev, { ...product, quantity }];
        });
    }, []);

    /** Remove a product from cart entirely */
    const removeFromCart = useCallback((productId) => {
        setCartItems((prev) => prev.filter((item) => item.id !== productId));
    }, []);

    /** Update the quantity of a specific item */
    const updateQuantity = useCallback((productId, quantity) => {
        if (quantity <= 0) {
            setCartItems((prev) => prev.filter((item) => item.id !== productId));
            return;
        }
        setCartItems((prev) =>
            prev.map((item) =>
                item.id === productId ? { ...item, quantity } : item
            )
        );
    }, []);

    /** Clear the entire cart */
    const clearCart = useCallback(() => {
        setCartItems([]);
    }, []);

    /** Total number of items in cart */
    const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

    /** Total price of all items */
    const totalPrice = cartItems.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    /** Total savings (original vs current price) */
    const totalSavings = cartItems.reduce(
        (sum, item) => sum + (item.originalPrice - item.price) * item.quantity,
        0
    );

    return (
        <CartContext.Provider
            value={{
                cartItems,
                addToCart,
                removeFromCart,
                updateQuantity,
                clearCart,
                totalItems,
                totalPrice,
                totalSavings,
            }}
        >
            {children}
        </CartContext.Provider>
    );
};
