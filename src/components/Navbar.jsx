import { useState, useEffect } from 'react';
import styles from './Navbar.module.css';

export default function Navbar({ itemCount, onCartOpen, onScrollTo }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);

  const navLinks = [
    { label: 'Home',       id: 'home'       },
    { label: 'Featured',   id: 'featured'   },
    { label: 'All States', id: 'all-states' },
    { label: 'Specials',   id: 'specials'   },
    { label: 'Stories',    id: 'stories'    },
  ];

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
      <div
        className={styles.logo}
        onClick={() => onScrollTo('home')}
      >
        Swadlok
      </div>

      <nav className={styles.nav}>
        {navLinks.map(l => (
          <button
            key={l.id}
            className={styles.navBtn}
            onClick={() => onScrollTo(l.id)}
          >
            {l.label}
          </button>
        ))}

        <button
          className={`${styles.cartBtn} ${itemCount > 0 ? styles.cartActive : ''}`}
          onClick={onCartOpen}
        >
          🛒
          {itemCount > 0 && (
            <span className={styles.cartBadge}>{itemCount}</span>
          )}
          Cart
        </button>
      </nav>
    </header>
  );
}
