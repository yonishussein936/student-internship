import React from 'react';
import { FiPlusCircle } from 'react-icons/fi';
import styles from './PostInternshipCard.module.css';

export default function PostInternshipCard({ onOpen, openCount }) {
  return (
    <div className={styles.card}>
      <div className={styles.iconWrap}>
        <FiPlusCircle />
      </div>
      <h3 className={styles.title}>Post a new internship</h3>
      <p className={styles.subtitle}>
        Reach qualified students in minutes. You have {openCount} open positions right now.
      </p>
      <button className={`${styles.button} ripple`} onClick={onOpen}>
        Post New Internship
      </button>
    </div>
  );
}
