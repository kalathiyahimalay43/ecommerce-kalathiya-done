import { FaStar, FaStarHalfAlt, FaRegStar } from 'react-icons/fa';
import './StarRating.css';

/**
 * StarRating — renders a 5-star rating display with optional review count.
 */
const StarRating = ({ rating, reviewCount, size = 14 }) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalf = rating % 1 >= 0.3;

    for (let i = 1; i <= 5; i++) {
        if (i <= fullStars) {
            stars.push(<FaStar key={i} size={size} className="star-filled" />);
        } else if (i === fullStars + 1 && hasHalf) {
            stars.push(<FaStarHalfAlt key={i} size={size} className="star-filled" />);
        } else {
            stars.push(<FaRegStar key={i} size={size} className="star-empty" />);
        }
    }

    return (
        <div className="star-rating">
            <div className="stars">{stars}</div>
            {reviewCount !== undefined && (
                <span className="review-count">{reviewCount.toLocaleString()}</span>
            )}
        </div>
    );
};

export default StarRating;
