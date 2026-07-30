import { useRef, useState, useEffect } from 'react';
import ShoeCard from '../ShoeCard/ShoeCard';
import styles from './ShoeGrid.module.css';

const EXIT_MS = 260;

const SORT_OPTIONS = [
  { key: 'price-asc',  label: 'Price: Low → High' },
  { key: 'price-desc', label: 'Price: High → Low' },
];

function sortShoes(shoes, sortBy) {
  const copy = [...shoes];
  if (sortBy === 'price-asc')  return copy.sort((a, b) => a.price - b.price);
  if (sortBy === 'price-desc') return copy.sort((a, b) => b.price - a.price);
  return copy;
}

export default function ShoeGrid({ shoes, view, onViewChange, onAddToBag }) {
  // displayView is what's actually rendered — lags behind `view` by the exit animation
  const [displayView, setDisplayView] = useState(view);
  const [isExiting, setIsExiting] = useState(false);
  const [sortBy, setSortBy] = useState(null);
  const trackRef = useRef(null);

  useEffect(() => {
    if (view === displayView) return;
    setIsExiting(true);
    const t = setTimeout(() => {
      setDisplayView(view);
      setIsExiting(false);
    }, EXIT_MS);
    return () => clearTimeout(t);
  }, [view]);

  const scroll = (direction) => {
    trackRef.current?.scrollBy({
      left: direction === 'next' ? 300 : -300,
      behavior: 'smooth',
    });
  };

  const bestSellers = shoes.filter((s) => s.isBestSeller);
  const isGrid = displayView === 'grid';
  const sortedShoes = sortShoes(shoes, sortBy);

  return (
    <section className={styles.section}>
      <div className={styles.header}>
        <div>
          <h2 className={styles.title}>{isGrid ? 'All Shoes' : 'Best Sellers'}</h2>
          <p className={styles.subtitle}>
            {isGrid ? (
              <>
                Showing all {shoes.length} styles.{' '}
                <button className={styles.shopAll} onClick={() => onViewChange('carousel')}>
                  ← Back to Best Sellers
                </button>
              </>
            ) : (
              <>
                Our most-loved styles, right now.{' '}
                <button className={styles.shopAll} onClick={() => onViewChange('grid')}>
                  Shop All →
                </button>
              </>
            )}
          </p>
        </div>
        {isGrid ? (
          <div className={styles.sortPills} role="group" aria-label="Sort shoes">
            {SORT_OPTIONS.map((opt) => (
              <button
                key={opt.key}
                className={`${styles.sortPill} ${sortBy === opt.key ? styles.sortPillActive : ''}`}
                onClick={() => setSortBy(opt.key)}
                aria-pressed={sortBy === opt.key}
              >
                {opt.label}
              </button>
            ))}
          </div>
        ) : (
          <div className={styles.controls}>
            <button className={styles.arrow} onClick={() => scroll('prev')} aria-label="Scroll left">&#8592;</button>
            <button className={styles.arrow} onClick={() => scroll('next')} aria-label="Scroll right">&#8594;</button>
          </div>
        )}
      </div>

      <div className={isExiting ? styles.exiting : ''}>
        {isGrid ? (
          <div className={styles.grid}>
            {sortedShoes.map((shoe, i) => (
              <div
                key={shoe.id}
                className={styles.gridItem}
                style={{ animationDelay: `${i * 45}ms` }}
              >
                <ShoeCard shoe={shoe} className={styles.gridCard} onAddToBag={onAddToBag} />
              </div>
            ))}
          </div>
        ) : (
          <div className={styles.track} ref={trackRef}>
            {bestSellers.map((shoe) => (
              <ShoeCard key={shoe.id} shoe={shoe} onAddToBag={onAddToBag} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
