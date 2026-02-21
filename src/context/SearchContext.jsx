import { createContext, useContext, useState, useCallback } from 'react';
import { searchProducts } from '../data/products';

const SearchContext = createContext();

export const useSearch = () => useContext(SearchContext);

/**
 * SearchProvider — manages search query state and filtered suggestions.
 */
export const SearchProvider = ({ children }) => {
    const [query, setQuery] = useState('');
    const [suggestions, setSuggestions] = useState([]);
    const [showSuggestions, setShowSuggestions] = useState(false);

    /** Update search query and generate suggestions */
    const updateQuery = useCallback((value) => {
        setQuery(value);
        if (value.trim().length >= 2) {
            const results = searchProducts(value).slice(0, 8);
            setSuggestions(results);
            setShowSuggestions(true);
        } else {
            setSuggestions([]);
            setShowSuggestions(false);
        }
    }, []);

    /** Clear search */
    const clearSearch = useCallback(() => {
        setQuery('');
        setSuggestions([]);
        setShowSuggestions(false);
    }, []);

    /** Hide suggestions dropdown */
    const hideSuggestions = useCallback(() => {
        setShowSuggestions(false);
    }, []);

    return (
        <SearchContext.Provider
            value={{
                query,
                suggestions,
                showSuggestions,
                updateQuery,
                clearSearch,
                hideSuggestions,
            }}
        >
            {children}
        </SearchContext.Provider>
    );
};
