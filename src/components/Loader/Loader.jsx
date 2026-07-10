import React from 'react';
import styles from './Loader.module.css';

export default function Loader({ label = 'Loading…', size = 'md' }) {
  return (
    <div className={`${styles.wrap} ${styles[size]}`} role="status" aria-live="polite">
      <span className={styles.spinner} />
      {label && <span className={styles.label}>{label}</span>}
    </div>
  );
}
