import React from 'react';
import { FiX, FiFileText, FiMail, FiMapPin } from 'react-icons/fi';
import styles from './StudentModal.module.css';

export default function StudentModal({ student, onClose }) {
  if (!student) return null;

  return (
    <div className={styles.overlay} onMouseDown={onClose}>
      <div className={styles.dialog} onMouseDown={(e) => e.stopPropagation()}>
        <button className={styles.closeBtn} onClick={onClose} aria-label="Close">
          <FiX />
        </button>

        <div className={styles.header}>
          <img className={styles.avatar} src={student.avatar} alt={student.name} />
          <div>
            <h3 className={styles.name}>{student.name}</h3>
            <p className={styles.position}>{student.position}</p>
          </div>
        </div>

        <div className={styles.details}>
          <div className={styles.detailRow}>
            <FiMapPin />
            <span>{student.university}</span>
          </div>
          <div className={styles.detailRow}>
            <FiMail />
            <span>{student.name.toLowerCase().replace(' ', '.')}@student.edu</span>
          </div>
          <div className={styles.detailRow}>
            <FiFileText />
            <a href={student.resumeUrl} target="_blank" rel="noreferrer">
              View resume (PDF)
            </a>
          </div>
        </div>

        <div className={styles.metaGrid}>
          <div>
            <span className={styles.metaLabel}>Applied on</span>
            <p className={styles.metaValue}>{student.appliedOn}</p>
          </div>
          <div>
            <span className={styles.metaLabel}>Status</span>
            <p className={styles.metaValue}>{student.status}</p>
          </div>
          <div>
            <span className={styles.metaLabel}>Application ID</span>
            <p className={styles.metaValue}>{student.id}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
