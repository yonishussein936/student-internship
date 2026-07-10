import React from 'react';
import { FiAlertOctagon, FiRefreshCw } from 'react-icons/fi';
import styles from './ErrorState.module.css';

export default function ErrorState({
  title = 'Something went wrong',
  message = 'We could not load this data. Please try again.',
  onRetry,
}) {
  return (
    <div className={styles.wrap} role="alert">
      <div className={styles.icon}>
        <FiAlertOctagon />
      </div>
      <p className={styles.title}>{title}</p>
      <p className={styles.message}>{message}</p>
      {onRetry && (
        <button className={`${styles.retryBtn} ripple`} onClick={onRetry}>
          <FiRefreshCw /> Retry
        </button>
      )}
    </div>
  );
}
