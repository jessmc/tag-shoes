import { useState, useEffect } from 'react';
import shoes from './data/shoes.json';
import ShoeGrid from './components/ShoeGrid/ShoeGrid';
import './App.css';

function getInitialTheme() {
  try {
    return localStorage.getItem('tag-shoes-theme') || 'dark';
  } catch {
    return 'dark';
  }
}

export default function App() {
  const [theme, setTheme] = useState(getInitialTheme);
  const [shopView, setShopView] = useState('carousel');
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try { localStorage.setItem('tag-shoes-theme', theme); } catch {}
  }, [theme]);

  const toggleTheme = () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'));
  const isLight = theme === 'light';

  return (
    <div className="app">
      <header className="site-header">
        <div className="container">
          <div className="brand">
            <span className="brand-bolt">⚡</span>
            <span className="brand-tag">TAG</span>
            <span className="brand-shoes">SHOES</span>
          </div>
          <nav className="nav">
            <a href="#shoes" onClick={() => setShopView('carousel')}>Best Sellers</a>
            <a
              href="#shoes"
              className="nav-shop-all"
              onClick={() => setShopView('grid')}
            >Shop All</a>
            <a href="#about">About</a>
            <button
              className="cart-btn"
              aria-label={`Shopping bag, ${cartCount} item${cartCount !== 1 ? 's' : ''}`}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
                <line x1="3" y1="6" x2="21" y2="6"/>
                <path d="M16 10a4 4 0 0 1-8 0"/>
              </svg>
              {cartCount > 0 && (
                <span key={cartCount} className="cart-badge">{cartCount}</span>
              )}
            </button>
            <button
              className="theme-toggle"
              onClick={toggleTheme}
              aria-label={isLight ? 'Switch to dark mode' : 'Switch to light mode'}
            >
              <span className="theme-toggle-dot">{isLight ? '◑' : '◕'}</span>
              {isLight ? 'Dark' : 'Light'}
            </button>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="container">
            <div className="hero-content">
              <p className="hero-eyebrow">New arrivals every week</p>
              <h1 className="hero-title">
                Find your <br />
                <span className="hero-accent">perfect pair.</span>
              </h1>
            </div>
          </div>

          <div className="hero-bolt" aria-hidden="true">
            <svg className="bolt-svg" viewBox="0 0 100 200" xmlns="http://www.w3.org/2000/svg">
              <path d="M68 0 L18 108 L50 108 L32 200 L82 78 L52 78 Z" fill="#E8F500" />
            </svg>
          </div>
        </section>

        <section id="shoes" className="container">
          <ShoeGrid shoes={shoes} view={shopView} onViewChange={setShopView} onAddToBag={() => setCartCount((c) => c + 1)} />
        </section>

        <section id="about" className="container">
          <div className="about-card">
            <h2>About this project</h2>
            <p>
              Built with <strong>React + Vite</strong> as a take-home / portfolio demo showcasing a best-selling shoe carousel.
            </p>
            <ul>
              <li>Horizontally-scrollable carousel with prev / next controls and scroll-snap</li>
              <li>
                <strong>Color swatches</strong> — clicking a swatch swaps the product image to the matching colorway in real time (local state per card, no prop drilling)
              </li>
              <li>Sale prices with <s>strikethrough original price</s></li>
              <li><strong>Best Seller</strong> badge driven by data</li>
              <li>Dark / light theme toggle, persisted to localStorage</li>
              <li>CSS Modules for scoped, collision-free styles</li>
              <li>Accessible markup — ARIA labels on swatches, carousel controls, and theme toggle</li>
              <li>Lazy-loaded images</li>
            </ul>
            <h3>Run locally</h3>
            <pre className="code-block">
{`git clone <repo-url>
cd tag-shoes
npm install
npm run dev`}
            </pre>
            <p>
              Then open <code>http://localhost:5173</code> in your browser.
            </p>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container">
          <p>TAG Shoes &mdash; demo project &copy; 2025</p>
        </div>
      </footer>
    </div>
  );
}
