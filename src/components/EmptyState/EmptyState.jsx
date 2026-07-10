import React from 'react';
import { FiInbox } from 'react-icons/fi';
import styles from './EmptyState.module.css';

export default function EmptyState({ icon, title = 'Nothing here yet', message }) {
  return (
    <div className={styles.wrap}>
      <div className={styles.icon}>{icon || <FiInbox />}</div>
      <p className={styles.title}>{title}</p>
      {message && <p className={styles.message}>{message}</p>}
    </div>
  );
}
