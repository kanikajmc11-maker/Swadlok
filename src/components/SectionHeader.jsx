import styles from './SectionHeader.module.css';

export default function SectionHeader({ tag, title, italic, centered, right }) {
  return (
    <div className={`${styles.wrapper} ${centered ? styles.centered : ''}`}>
      <div>
        <p className={styles.tag}>✦ {tag}</p>
        <h2 className={styles.title}>
          {title}<br />
          <em className={styles.italic}>{italic}</em>
        </h2>
      </div>
      {right && <div>{right}</div>}
    </div>
  );
}
