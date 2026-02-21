import { createContext, useContext, useState, useEffect, useCallback } from 'react';

const WishlistContext = createContext();

export const useWishlist = () => useContext(WishlistContext);

/**
 * WishlistProvider — manages wishlist with localStorage persistence.
 */
export const WishlistProvider = ({ children }) => {
    const [wishlistItems, setWishlistItems] = useState(() => {
        const saved = localStorage.getItem('dasaram_wishlist');
        return saved ? JSON.parse(saved) : [];
    });

    useEffect(() => {
        localStorage.setItem('dasaram_wishlist', JSON.stringify(wishlistItems));
    }, [wishlistItems]);

    /** Add a product to wishlist */
    const addToWishlist = useCallback((product) => {
        setWishlistItems((prev) => {
            if (prev.find((item) => item.id === product.id)) return prev;
            return [...prev, product];
        });
    }, []);

    /** Remove a product from wishlist */
    const removeFromWishlist = useCallback((productId) => {
        setWishlistItems((prev) => prev.filter((item) => item.id !== productId));
    }, []);

    /** Toggle wishlist status */
    const toggleWishlist = useCallback((product) => {
        setWishlistItems((prev) => {
            const exists = prev.find((item) => item.id === product.id);
            if (exists) {
                return prev.filter((item) => item.id !== product.id);
            }
            return [...prev, product];
        });
    }, []);

    /** Check if product is in wishlist */
    const isInWishlist = useCallback(
        (productId) => wishlistItems.some((item) => item.id === productId),
        [wishlistItems]
    );

    return (
        <WishlistContext.Provider
            value={{
                wishlistItems,
                addToWishlist,
                removeFromWishlist,
                toggleWishlist,
                isInWishlist,
            }}
        >
            {children}
        </WishlistContext.Provider>
    );
};
