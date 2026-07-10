import React, { useEffect } from 'react';
import { FiAlertTriangle } from 'react-icons/fi';
import styles from './ConfirmationModal.module.css';

/**
 * Generic yes/no confirmation dialog reused for logout and delete
 * actions. Kept intentionally dumb — the caller owns what "confirm"
 * means and passes in copy + a callback.
 */
export default function ConfirmationModal({
  open,
  title = 'Are you sure?',
  message = 'This action cannot be undone.',
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  tone = 'danger',
  onConfirm,
  onCancel,
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && onCancel();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onCancel]);

  if (!open) return null;

  return (
    <div className={styles.overlay} onMouseDown={onCancel}>
      <div
        className={styles.dialog}
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="confirm-title"
        onMouseDown={(e) => e.stopPropagation()}
      >
        <div className={`${styles.iconWrap} ${tone === 'danger' ? styles.danger : styles.neutral}`}>
          <FiAlertTriangle />
        </div>
        <h3 id="confirm-title" className={styles.title}>
          {title}
        </h3>
        <p className={styles.message}>{message}</p>
        <div className={styles.actions}>
          <button className={`${styles.btn} ${styles.cancelBtn} ripple`} onClick={onCancel}>
            {cancelLabel}
          </button>
          <button
            className={`${styles.btn} ${tone === 'danger' ? styles.dangerBtn : styles.confirmBtn} ripple`}
            onClick={onConfirm}
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
