import React from 'react';
import styles from './Evaluations.module.css';

/**
 * Placeholder route — the task only asked for the Company Dashboard
 * page, so these exist purely so Sidebar navigation has somewhere
 * real to land instead of a 404.
 */
export default function Evaluations() {
  return (
    <div className={styles.wrap}>
      <h1 className={styles.title}>Evaluations</h1>
      <p className={styles.text}>The Evaluations page isn't part of this build — only the Company Dashboard was requested.</p>
    </div>
  );
}
