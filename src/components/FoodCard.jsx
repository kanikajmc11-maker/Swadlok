import { useState } from 'react';
import { regionColors } from '../data.js';
import styles from './FoodCard.module.css';

export default function FoodCard({ item, onAdd }) {
  const [hov, setHov] = useState(false);
  const rc = regionColors[item.region] || '#E8610A';

  return (
    <div
      className={`${styles.card} ${hov ? styles.hovered : ''}`}
      style={{ '--region-color': rc }}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
    >
      {/* Image */}
      <div className={styles.imgWrap}>
        <img
          src={item.img}
          alt={item.food}
          className={`${styles.img} ${hov ? styles.imgZoom : ''}`}
        />
        <div className={styles.gradient} />
        <span className={styles.regionBadge} style={{ background: rc }}>
          {item.region}
        </span>
        <span className={styles.priceBadge}>₹{item.price}</span>
      </div>

      {/* Body */}
      <div className={styles.body}>
        <p className={styles.stateName}>{item.state}</p>
        <h3 className={styles.foodName}>{item.food}</h3>
        <button
          className={`${styles.addBtn} ${hov ? styles.addBtnActive : ''}`}
          onClick={() => onAdd(item.food, item.price)}
        >
          {hov ? 'Add to Cart →' : '+ Add to Cart'}
        </button>
      </div>
    </div>
  );
}
