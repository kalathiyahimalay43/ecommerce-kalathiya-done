import { useState, useEffect, useMemo } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { FaFilter, FaTimes, FaSortAmountDown } from 'react-icons/fa';
import ProductCard from '../../components/ProductCard/ProductCard';
import { products, categories } from '../../data/products';
import './ProductListing.css';

const SORT_OPTIONS = [
    { value: 'featured', label: 'Featured' },
    { value: 'price-asc', label: 'Price: Low to High' },
    { value: 'price-desc', label: 'Price: High to Low' },
    { value: 'rating', label: 'Top Rated' },
    { value: 'reviews', label: 'Most Reviewed' },
];

const PRICE_RANGES = [
    { label: 'Under $25', min: 0, max: 25 },
    { label: '$25 to $50', min: 25, max: 50 },
    { label: '$50 to $100', min: 50, max: 100 },
    { label: '$100 to $200', min: 100, max: 200 },
    { label: '$200 & Above', min: 200, max: Infinity },
];

const ProductListing = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const [filterOpen, setFilterOpen] = useState(false);

    const activeCategory = searchParams.get('category') || '';
    const activeSearch = searchParams.get('search') || '';
    const activeSort = searchParams.get('sort') || 'featured';
    const activePriceRange = searchParams.get('price') || '';
    const activeRating = parseInt(searchParams.get('rating') || '0');

    const updateParam = (key, value) => {
        const params = new URLSearchParams(searchParams);
        if (value) {
            params.set(key, value);
        } else {
            params.delete(key);
        }
        setSearchParams(params);
    };

    const clearFilters = () => {
        setSearchParams({});
    };

    // Filter & sort products
    const filtered = useMemo(() => {
        let result = [...products];

        // Category filter
        if (activeCategory) {
            result = result.filter((p) => p.category === activeCategory);
        }

        // Search filter
        if (activeSearch) {
            const q = activeSearch.toLowerCase();
            result = result.filter(
                (p) =>
                    p.title.toLowerCase().includes(q) ||
                    p.description.toLowerCase().includes(q) ||
                    p.category.toLowerCase().includes(q)
            );
        }

        // Price filter
        if (activePriceRange) {
            const range = PRICE_RANGES[parseInt(activePriceRange)];
            if (range) {
                result = result.filter((p) => p.price >= range.min && p.price < range.max);
            }
        }

        // Rating filter
        if (activeRating > 0) {
            result = result.filter((p) => p.rating >= activeRating);
        }

        // Sorting
        switch (activeSort) {
            case 'price-asc':
                result.sort((a, b) => a.price - b.price);
                break;
            case 'price-desc':
                result.sort((a, b) => b.price - a.price);
                break;
            case 'rating':
                result.sort((a, b) => b.rating - a.rating);
                break;
            case 'reviews':
                result.sort((a, b) => b.reviewCount - a.reviewCount);
                break;
            default:
                break;
        }

        return result;
    }, [activeCategory, activeSearch, activeSort, activePriceRange, activeRating]);

    const hasActiveFilters = activeCategory || activeSearch || activePriceRange || activeRating > 0;

    return (
        <div className="product-listing" id="product-listing-page">
            {/* ── Breadcrumb & Header ────────────── */}
            <div className="product-listing__header container">
                <div className="product-listing__breadcrumb">
                    <Link to="/">Home</Link> / <span>{activeCategory ? categories.find((c) => c.id === activeCategory)?.name : 'All Products'}</span>
                </div>
                <div className="product-listing__top-bar">
                    <div className="product-listing__info">
                        <h1>{activeSearch ? `Results for "${activeSearch}"` : activeCategory ? categories.find((c) => c.id === activeCategory)?.name : 'All Products'}</h1>
                        <span className="product-listing__count">{filtered.length} results</span>
                    </div>
                    <div className="product-listing__controls">
                        <button
                            className="product-listing__filter-toggle btn btn-outline"
                            onClick={() => setFilterOpen(!filterOpen)}
                        >
                            <FaFilter /> Filters
                        </button>
                        <div className="product-listing__sort">
                            <FaSortAmountDown size={14} />
                            <select
                                value={activeSort}
                                onChange={(e) => updateParam('sort', e.target.value)}
                            >
                                {SORT_OPTIONS.map((opt) => (
                                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                                ))}
                            </select>
                        </div>
                    </div>
                </div>

                {hasActiveFilters && (
                    <div className="product-listing__active-filters">
                        {activeCategory && (
                            <button className="product-listing__filter-tag" onClick={() => updateParam('category', '')}>
                                {categories.find((c) => c.id === activeCategory)?.name} <FaTimes />
                            </button>
                        )}
                        {activeSearch && (
                            <button className="product-listing__filter-tag" onClick={() => updateParam('search', '')}>
                                "{activeSearch}" <FaTimes />
                            </button>
                        )}
                        {activePriceRange && (
                            <button className="product-listing__filter-tag" onClick={() => updateParam('price', '')}>
                                {PRICE_RANGES[parseInt(activePriceRange)]?.label} <FaTimes />
                            </button>
                        )}
                        {activeRating > 0 && (
                            <button className="product-listing__filter-tag" onClick={() => updateParam('rating', '')}>
                                {activeRating}+ Stars <FaTimes />
                            </button>
                        )}
                        <button className="product-listing__clear-all" onClick={clearFilters}>
                            Clear All
                        </button>
                    </div>
                )}
            </div>

            {/* ── Main Content ──────────────────── */}
            <div className="product-listing__main container">
                {/* Sidebar Filters */}
                <aside className={`product-listing__sidebar ${filterOpen ? 'open' : ''}`}>
                    <div className="product-listing__sidebar-header">
                        <h3>Filters</h3>
                        <button className="product-listing__sidebar-close" onClick={() => setFilterOpen(false)}>
                            <FaTimes />
                        </button>
                    </div>

                    {/* Category Filter */}
                    <div className="product-listing__filter-group">
                        <h4>Category</h4>
                        <label className={`product-listing__filter-option ${!activeCategory ? 'active' : ''}`}>
                            <input type="radio" name="category" checked={!activeCategory} onChange={() => updateParam('category', '')} />
                            All Categories
                        </label>
                        {categories.map((cat) => (
                            <label
                                key={cat.id}
                                className={`product-listing__filter-option ${activeCategory === cat.id ? 'active' : ''}`}
                            >
                                <input type="radio" name="category" checked={activeCategory === cat.id} onChange={() => updateParam('category', cat.id)} />
                                {cat.icon} {cat.name}
                            </label>
                        ))}
                    </div>

                    {/* Price Filter */}
                    <div className="product-listing__filter-group">
                        <h4>Price</h4>
                        <label className={`product-listing__filter-option ${!activePriceRange ? 'active' : ''}`}>
                            <input type="radio" name="price" checked={!activePriceRange} onChange={() => updateParam('price', '')} />
                            Any Price
                        </label>
                        {PRICE_RANGES.map((range, i) => (
                            <label
                                key={i}
                                className={`product-listing__filter-option ${activePriceRange === String(i) ? 'active' : ''}`}
                            >
                                <input type="radio" name="price" checked={activePriceRange === String(i)} onChange={() => updateParam('price', String(i))} />
                                {range.label}
                            </label>
                        ))}
                    </div>

                    {/* Rating Filter */}
                    <div className="product-listing__filter-group">
                        <h4>Customer Rating</h4>
                        {[4, 3, 2, 1].map((r) => (
                            <label
                                key={r}
                                className={`product-listing__filter-option ${activeRating === r ? 'active' : ''}`}
                            >
                                <input type="radio" name="rating" checked={activeRating === r} onChange={() => updateParam('rating', activeRating === r ? '' : String(r))} />
                                {'★'.repeat(r)}{'☆'.repeat(5 - r)} & Up
                            </label>
                        ))}
                    </div>
                </aside>

                {/* Product Grid */}
                <div className="product-listing__grid-container">
                    {filtered.length > 0 ? (
                        <div className="product-listing__grid">
                            {filtered.map((product) => (
                                <ProductCard key={product.id} product={product} />
                            ))}
                        </div>
                    ) : (
                        <div className="product-listing__empty">
                            <h2>No products found</h2>
                            <p>Try adjusting your filters or search terms.</p>
                            <button className="btn btn-primary" onClick={clearFilters}>
                                Clear Filters
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ProductListing;
