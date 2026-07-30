import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import styles from './ReviewModal.module.css';

function Stars({ rating }) {
  return (
    <span className={styles.stars} aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, i) => (
        <span key={i} className={i < rating ? styles.starFilled : styles.starEmpty}>
          ★
        </span>
      ))}
    </span>
  );
}

export default function ReviewModal({ shoeName, reviews, onClose }) {
  const closeRef = useRef(null);

  useEffect(() => {
    closeRef.current?.focus();
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = prev; };
  }, []);

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose]);

  const avg = (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1);

  return createPortal(
    <div
      className={styles.backdrop}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`Reviews for ${shoeName}`}
    >
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <div className={styles.header}>
          <div>
            <h2 className={styles.title}>{shoeName}</h2>
            <div className={styles.summary}>
              <Stars rating={Math.round(avg)} />
              <span className={styles.avgScore}>{avg}</span>
              <span className={styles.count}>({reviews.length} reviews)</span>
            </div>
          </div>
          <button
            ref={closeRef}
            className={styles.closeBtn}
            onClick={onClose}
            aria-label="Close reviews"
          >
            ✕
          </button>
        </div>

        <div className={styles.list}>
          {reviews.map((review, i) => (
            <div key={i} className={styles.review}>
              <div className={styles.reviewTop}>
                <Stars rating={review.rating} />
                <div className={styles.reviewer}>
                  <span className={styles.reviewerName}>{review.name}</span>
                  <span className={styles.reviewerLocation}>{review.location}</span>
                </div>
              </div>
              <p className={styles.reviewText}>{review.text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>,
    document.body
  );
}
