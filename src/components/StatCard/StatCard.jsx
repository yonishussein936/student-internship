import React, { useEffect, useRef, useState } from 'react';
import { FiUsers, FiFileText, FiBriefcase, FiStar, FiTrendingUp, FiTrendingDown } from 'react-icons/fi';
import styles from './StatCard.module.css';

const ICON_MAP = {
  interns: <FiUsers />,
  applications: <FiFileText />,
  positions: <FiBriefcase />,
  shortlisted: <FiStar />,
};

/**
 * Animates from 0 -> value whenever `value` changes, using
 * requestAnimationFrame rather than setInterval for smoothness.
 */
function useCountUp(value, duration = 800) {
  const [display, setDisplay] = useState(0);
  const frameRef = useRef();

  useEffect(() => {
    const start = performance.now();
    const from = 0;

    function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(from + (value - from) * eased));
      if (progress < 1) {
        frameRef.current = requestAnimationFrame(tick);
      }
    }

    frameRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameRef.current);
  }, [value, duration]);

  return display;
}

export default function StatCard({ label, value, trend, direction, icon }) {
  const animated = useCountUp(value);
  const isUp = direction === 'up';

  return (
    <div className={styles.card}>
      <div className={styles.topRow}>
        <span className={styles.iconWrap}>{ICON_MAP[icon]}</span>
        <span className={`${styles.trend} ${isUp ? styles.up : styles.down}`}>
          {isUp ? <FiTrendingUp /> : <FiTrendingDown />}
          {Math.abs(trend)}%
        </span>
      </div>
      <p className={styles.value}>{animated.toLocaleString()}</p>
      <p className={styles.label}>{label}</p>
    </div>
  );
}
