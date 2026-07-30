import { useState, useEffect, useRef } from 'react';
import styles from './ShoeCard.module.css';
import ReviewModal from '../ReviewModal/ReviewModal';

function avgRating(reviews) {
  return reviews.reduce((s, r) => s + r.rating, 0) / reviews.length;
}

export default function ShoeCard({ shoe, className = '', onAddToBag }) {
  const [activeColor, setActiveColor] = useState(0);
  const [selectedSize, setSelectedSize] = useState(null);
  const [added, setAdded] = useState(false);
  const [reviewsOpen, setReviewsOpen] = useState(false);
  const [quickShopOpen, setQuickShopOpen] = useState(false);
  const cardRef = useRef(null);

  useEffect(() => {
    if (!quickShopOpen) return;
    const handleClickOutside = (e) => {
      if (cardRef.current && !cardRef.current.contains(e.target)) {
        setQuickShopOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [quickShopOpen]);

  const { name, description, price, originalPrice, isBestSeller, colors, sizes, reviews } = shoe;
  const isOnSale = originalPrice !== null;
  const currentColor = colors[activeColor];
  const avg = avgRating(reviews);
  const fullStars = Math.round(avg);

  const handleSwatchClick = (index) => {
    setActiveColor(index);
    setSelectedSize(null);
    setAdded(false);
  };

  const openQuickShop = () => setQuickShopOpen(true);
  const closeQuickShop = () => setQuickShopOpen(false);

  const handleAddToBag = () => {
    if (!selectedSize) return;
    setAdded(true);
    onAddToBag?.();
    setTimeout(() => setAdded(false), 1800);
  };

  return (
    <>
      <article ref={cardRef} className={`${styles.card} ${className}`}>
        <div
          className={styles.imageWrapper}
          onClick={openQuickShop}
          role="button"
          tabIndex={quickShopOpen ? -1 : 0}
          aria-label={`Quick shop ${name}`}
          aria-expanded={quickShopOpen}
          onKeyDown={(e) => e.key === 'Enter' && openQuickShop()}
        >
          {isBestSeller && (
            <span className={styles.badge}>Best Seller</span>
          )}

          <img
            key={activeColor}
            src={currentColor.image}
            alt={`${name} in ${currentColor.name}`}
            className={styles.image}
            loading="lazy"
          />

          {!quickShopOpen && (
            <span className={styles.quickShopHint} aria-hidden="true">Quick Shop</span>
          )}

          <div
            className={`${styles.quickShop} ${quickShopOpen ? styles.quickShopOpen : ''}`}
            onClick={(e) => e.stopPropagation()}
            role="group"
            aria-label="Quick shop"
          >
            <button className={styles.closeBtn} onClick={closeQuickShop} aria-label="Close quick shop">×</button>
            <div className={styles.sizeGrid}>
              {sizes.map((size) => (
                <button
                  key={size}
                  className={`${styles.sizeBtn} ${selectedSize === size ? styles.sizeBtnActive : ''}`}
                  onClick={() => setSelectedSize(size)}
                  aria-pressed={selectedSize === size}
                  aria-label={`Size ${size}`}
                >
                  {size % 1 === 0 ? size : size.toFixed(1)}
                </button>
              ))}
            </div>
            <button
              className={`${styles.addBtn} ${added ? styles.addBtnAdded : ''} ${!selectedSize ? styles.addBtnDisabled : ''}`}
              onClick={handleAddToBag}
              disabled={!selectedSize}
              aria-label={added ? 'Added to bag' : selectedSize ? `Add size ${selectedSize} to bag` : 'Select a size first'}
            >
              {added ? '✓ Added to Bag' : selectedSize ? 'Add to Bag' : 'Select a Size'}
            </button>
          </div>
        </div>

        <div className={styles.body}>
          <h3 className={styles.name}>{name}</h3>
          <p className={styles.description}>{description}</p>

          <div className={styles.swatches} role="group" aria-label="Color options">
            {colors.map((color, index) => (
              <button
                key={color.name}
                className={`${styles.swatch} ${index === activeColor ? styles.swatchActive : ''}`}
                style={{ backgroundColor: color.hex }}
                onClick={() => handleSwatchClick(index)}
                aria-label={color.name}
                aria-pressed={index === activeColor}
                title={color.name}
              />
            ))}
          </div>
          <p className={styles.colorLabel}>{currentColor.name}</p>

          <div className={styles.pricing}>
            <span className={`${styles.price} ${isOnSale ? styles.salePrice : ''}`}>
              ${price.toFixed(2)}
            </span>
            {isOnSale && (
              <span className={styles.originalPrice}>
                ${originalPrice.toFixed(2)}
              </span>
            )}
          </div>
        </div>

        <div className={styles.reviewsBar}>
          <span className={styles.reviewStars} aria-hidden="true">
            {Array.from({ length: 5 }, (_, i) => (
              <span key={i} className={i < fullStars ? styles.starFilled : styles.starEmpty}>★</span>
            ))}
          </span>
          <span className={styles.reviewAvg}>{avg.toFixed(1)}</span>
          <button
            className={styles.reviewLink}
            onClick={() => setReviewsOpen(true)}
          >
            {reviews.length} reviews
          </button>
        </div>
      </article>

      {reviewsOpen && (
        <ReviewModal
          shoeName={name}
          reviews={reviews}
          onClose={() => setReviewsOpen(false)}
        />
      )}
    </>
  );
}
