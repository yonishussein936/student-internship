import React, { useState } from 'react';
import { FiX } from 'react-icons/fi';
import styles from './SchedulePickerModal.module.css';

export default function SchedulePickerModal({ open, evaluation, onCancel, onConfirm }) {
  const [date, setDate] = useState('');

  if (!open) return null;

  return (
    <div className={styles.overlay} onMouseDown={onCancel}>
      <div className={styles.dialog} onMouseDown={(e) => e.stopPropagation()}>
        <div className={styles.header}>
          <h3>Schedule evaluation</h3>
          <button className={styles.closeBtn} onClick={onCancel} aria-label="Close">
            <FiX />
          </button>
        </div>
        <p className={styles.subtitle}>
          Choose a new date for {evaluation?.studentName}&rsquo;s {evaluation?.type}.
        </p>
        <input
          type="date"
          className={styles.dateInput}
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
        <div className={styles.actions}>
          <button className={styles.cancelBtn} onClick={onCancel}>
            Cancel
          </button>
          <button
            className={styles.confirmBtn}
            disabled={!date}
            onClick={() => onConfirm(date)}
          >
            Confirm date
          </button>
        </div>
      </div>
    </div>
  );
}
