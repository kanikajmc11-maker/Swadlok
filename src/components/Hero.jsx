import styles from './Hero.module.css';

const floatEmojis = ['🍛','🥘','🫓','🍜','🥙','🧆','🍚','🌶️'];

export default function Hero({ onScrollTo }) {
  return (
    <section id="home" className={styles.hero}>
      {/* Background orbs */}
      <div className={styles.orb} />
      <div className={`${styles.ring} anim-pulse`} />

      {/* Floating emojis */}
      {floatEmojis.map((e, i) => (
        <span
          key={i}
          className={`${styles.floatEmoji} anim-float`}
          style={{
            top: `${8 + i * 11}%`,
            left:  i % 2 === 0 ? `${4 + i * 2}%` : undefined,
            right: i % 2 !== 0 ? `${4 + i * 2}%` : undefined,
            animationDelay: `${i * 0.6}s`,
          }}
        >{e}</span>
      ))}

      {/* Content */}
      <div className={styles.content}>
        <div className={`${styles.tag} anim-fadeup-1`}>
          🌶️ India's Culinary Heritage
        </div>

        <h1 className={`${styles.heading} anim-fadeup-2`}>
          Every State,<br />
          <em className={styles.accent}>Every Flavor</em>
        </h1>

        <p className={`${styles.sub} anim-fadeup-3`}>
          From Varanasi's Kachori to Kolkata's Puchka — a street food safari
          across all 29 states and 9 UTs of India.
        </p>

        <div className={`${styles.buttons} anim-fadeup-4`}>
          <button
            className={styles.btnPrimary}
            onClick={() => onScrollTo('featured')}
          >
            Explore Featured →
          </button>
          <button
            className={styles.btnSecondary}
            onClick={() => onScrollTo('all-states')}
          >
            All 32 States & UTs
          </button>
        </div>

        {/* Stats */}
        <div className={styles.stats}>
          {[['36', 'States & UTs'], ['100+', 'Dishes'], ['4.9★', 'Rating']].map(([n, l], i) => (
            <div
              key={l}
              className={styles.stat}
              style={{ borderRight: i < 2 ? '1px solid #EDD5C0' : 'none' }}
            >
              <span className={styles.statNum}>{n}</span>
              <span className={styles.statLabel}>{l}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
