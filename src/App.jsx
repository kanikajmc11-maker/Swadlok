import { useState } from 'react';
import { useCart } from './hooks/useCart.js';
import { allIndiaFoods, specialItems, testimonials, regions } from './data.js';

import Navbar        from './components/Navbar.jsx';
import Hero          from './components/Hero.jsx';
import FoodCard      from './components/FoodCard.jsx';
import CartModal     from './components/CartModal.jsx';
import Toast         from './components/Toast.jsx';
import SectionHeader from './components/SectionHeader.jsx';

import styles from './App.module.css';

export default function App() {
  const { cart, addToCart, removeFromCart, clearCart, total, itemCount } = useCart();
  const [cartOpen,  setCartOpen]  = useState(false);
  const [region,    setRegion]    = useState('All');
  const [toast,     setToast]     = useState({ show: false, msg: '' });

  const showToast = msg => {
    setToast({ show: true, msg });
    setTimeout(() => setToast(t => ({ ...t, show: false })), 2500);
  };

  const handleAdd = (food, price) => {
    addToCart(food, price);
    showToast(` ${food} added to cart!`);
  };

  const handleCheckout = () => {
    clearCart();
    setCartOpen(false);
    showToast(' Order placed! Enjoy your food!');
  };

  const scrollTo = id => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const filtered = region === 'All'
    ? allIndiaFoods
    : allIndiaFoods.filter(f => f.region === region);

  return (
    <div className={styles.app}>
      {/* Navbar */}
      <Navbar
        itemCount={itemCount}
        onCartOpen={() => setCartOpen(true)}
        onScrollTo={scrollTo}
      />

      {/* Hero */}
      <Hero onScrollTo={scrollTo} />

      {/* Featured  */}
      <section id="featured" className={`${styles.section} ${styles.sectionAlt}`}>
        <div className={styles.container}>
          <SectionHeader
            tag="Hand-Picked"
            title="Popular Dishes"
            italic="Across India"
            right={
              <button className={styles.viewAllBtn} onClick={() => scrollTo('all-states')}>
                View All →
              </button>
            }
          />
          <div className={styles.grid}>
            {allIndiaFoods.slice(0, 8).map(item => (
              <FoodCard key={item.state} item={item} onAdd={handleAdd} />
            ))}
          </div>
        </div>
      </section>

      {/*  All States  */}
      <section id="all-states" className={styles.section}>
        <div className={`${styles.container} ${styles.containerWide}`}>
          <SectionHeader
            centered
            tag="Complete Collection"
            title="Streets of Every"
            italic="State & UT"
          />

          {/* Region filters */}
          <div className={styles.filters}>
            {regions.map(r => (
              <button
                key={r}
                className={`${styles.filterBtn} ${region === r ? styles.filterActive : ''}`}
                onClick={() => setRegion(r)}
              >
                {r}{region === r ? ` (${filtered.length})` : ''}
              </button>
            ))}
          </div>

          <div className={styles.gridCentered}>
            {filtered.map(item => (
              <FoodCard key={item.state} item={item} onAdd={handleAdd} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Specials */}
      <section id="specials" className={`${styles.section} ${styles.sectionAlt}`}>
        <div className={styles.container}>
          <SectionHeader
            centered
            tag="Must-Try"
            title="Special"
            italic="Selections"
          />
          <div className={styles.specialsGrid}>
            {specialItems.map(s => (
              <SpecialCard key={s.name} item={s} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Delivery Process */}
      <section className={styles.section}>
        <div className={styles.containerNarrow}>
          <SectionHeader
            centered
            tag="How It Works"
            title="Our Delivery"
            italic="Process"
          />
          <div className={styles.steps}>
            {[
              { title: 'Locate Food',  desc: 'Browse dishes from every corner of India' },
              {  title: 'Place Order',  desc: 'Add your favourites to cart in seconds'   },
              {  title: 'Fast Delivery', desc: 'Fresh street food right at your doorstep' },
            ].map((s, i) => (
              <div key={i} className={styles.step}>
                <div className={styles.stepIcon}>{s.icon}</div>
                <p className={styles.stepNum}>Step 0{i + 1}</p>
                <h4 className={styles.stepTitle}>{s.title}</h4>
                <p className={styles.stepDesc}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Testimonials  */}
      <section id="stories" className={`${styles.section} ${styles.sectionAlt}`}>
        <div className={styles.container}>
          <SectionHeader
            centered
            tag="Testimonials"
            title="Customer"
            italic="Stories"
          />
          <div className={styles.testimonialsGrid}>
            {testimonials.map((t, i) => (
              <TestimonialCard key={i} t={t} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Footer */}
      <footer className={styles.footer}>
        <div className={styles.footerLogo}>Swadlok</div>
        <p className={styles.footerSub}>India's Street Food Safari — All 32 States & UTs</p>
        <div className={styles.footerLinks}>
          {[
            { label: 'Home', id: 'home' }, { label: 'Featured', id: 'featured' },
            { label: 'All States', id: 'all-states' }, { label: 'Specials', id: 'specials' },
            { label: 'Stories', id: 'stories' },
          ].map(l => (
            <button key={l.id} className={styles.footerBtn} onClick={() => scrollTo(l.id)}>
              {l.label}
            </button>
          ))}
        </div>
        <div className={styles.footerDivider} />
        <p className={styles.footerCopy}>© 2025 Swadlok · Celebrating India's culinary heritage 🇮🇳</p>
      </footer>

      {/* Cart Modal */}
      {cartOpen && (
        <CartModal
          cart={cart}
          total={total}
          onRemove={removeFromCart}
          onClose={() => setCartOpen(false)}
          onCheckout={handleCheckout}
        />
      )}

      {/* Toast */}
      <Toast message={toast.msg} visible={toast.show} />
    </div>
  );
}

// ── Inline sub-components

function SpecialCard({ item }) {
  const [hov, setHov] = useState(false);
  return (
    <div
      className={`${styles.specialCard} ${hov ? styles.specialHov : ''}`}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
    >
      <div className={styles.specialImgWrap}>
        <img
          src={item.img}
          alt={item.name}
          className={`${styles.specialImg} ${hov ? styles.specialImgZoom : ''}`}
        />
        <div className={styles.specialGrad} />
        <div className={styles.specialText}>
          <p className={styles.specialName}>{item.name}</p>
          <p className={styles.specialDesc}>{item.desc}</p>
        </div>
      </div>
    </div>
  );
}

function TestimonialCard({ t }) {
  return (
    <div className={styles.testimonialCard}>
      <div className={styles.testimonialTop}>
        <div className={styles.testimonialAv}>{t.av}</div>
        <div>
          <p className={styles.testimonialName}>{t.name}</p>
          <p className={styles.testimonialCity}>{t.city}</p>
        </div>
        <div className={styles.testimonialStars}>{'★'.repeat(t.stars)}</div>
      </div>
      <p className={styles.testimonialText}>"{t.text}"</p>
    </div>
  );
}
