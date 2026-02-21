import { useState, useRef, useEffect } from 'react';

/**
 * LazyImage — uses IntersectionObserver to lazy-load images.
 */
const LazyImage = ({ src, alt, className = '', style = {} }) => {
    const [loaded, setLoaded] = useState(false);
    const [isVisible, setIsVisible] = useState(false);
    const imgRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.disconnect();
                }
            },
            { rootMargin: '200px' }
        );

        if (imgRef.current) {
            observer.observe(imgRef.current);
        }

        return () => observer.disconnect();
    }, []);

    return (
        <div ref={imgRef} className={className} style={{ ...style, position: 'relative', overflow: 'hidden' }}>
            {!loaded && (
                <div
                    className="skeleton"
                    style={{
                        position: 'absolute',
                        inset: 0,
                        zIndex: 1,
                    }}
                />
            )}
            {isVisible && (
                <img
                    src={src}
                    alt={alt}
                    onLoad={() => setLoaded(true)}
                    style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        opacity: loaded ? 1 : 0,
                        transition: 'opacity 0.3s ease',
                    }}
                />
            )}
        </div>
    );
};

export default LazyImage;
