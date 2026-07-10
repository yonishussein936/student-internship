import React from 'react';
import { FiCheckCircle, FiCalendar, FiChevronRight } from 'react-icons/fi';
import styles from './EvaluationCard.module.css';

export default function EvaluationCard({ evaluation, onComplete, onSchedule, onViewDetails }) {
  const isDone = evaluation.status === 'Completed';
  const isOverdue = evaluation.status === 'Overdue';

  return (
    <div className={styles.card}>
      <div className={styles.info}>
        <p className={styles.name}>{evaluation.studentName}</p>
        <p className={styles.type}>{evaluation.type}</p>
        <div className={styles.metaRow}>
          <span className={styles.due}>Due {evaluation.dueDate}</span>
          <span
            className={`${styles.statusTag} ${
              isDone ? styles.done : isOverdue ? styles.overdue : styles.upcoming
            }`}
          >
            {evaluation.status}
          </span>
        </div>
      </div>
      <div className={styles.actions}>
        <button
          className={`${styles.actionBtn} ${styles.completeBtn}`}
          onClick={() => onComplete(evaluation.id)}
          disabled={isDone}
        >
          <FiCheckCircle /> Complete
        </button>
        <button className={styles.actionBtn} onClick={() => onSchedule(evaluation.id)}>
          <FiCalendar /> Schedule
        </button>
        <button className={styles.linkBtn} onClick={() => onViewDetails(evaluation)}>
          View details <FiChevronRight />
        </button>
      </div>
    </div>
  );
}
