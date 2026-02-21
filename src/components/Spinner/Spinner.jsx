import './Spinner.css';

/**
 * Loading spinner component.
 */
const Spinner = ({ size = 40, text = 'Loading...' }) => (
    <div className="spinner-container">
        <div className="spinner" style={{ width: size, height: size }}></div>
        {text && <p className="spinner-text">{text}</p>}
    </div>
);

/**
 * Skeleton placeholder for loading content.
 */
export const Skeleton = ({ width = '100%', height = 20, borderRadius = 4 }) => (
    <div
        className="skeleton"
        style={{ width, height, borderRadius }}
    />
);

export default Spinner;
