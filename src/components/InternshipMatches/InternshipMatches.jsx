import React from 'react';
import { FiBriefcase, FiMapPin, FiClock } from 'react-icons/fi';
import styles from './InternshipMatches.module.css';

/**
 * The navbar search is supposed to filter applicants, students, and
 * internship postings at once. ApplicationTable already covers
 * applicants/students; this surfaces the internship-posting matches
 * since internship postings aren't otherwise rendered on this page.
 */
export default function InternshipMatches({ internships, searchTerm }) {
  if (!searchTerm.trim() || internships.length === 0) return null;

  return (
    <div className={styles.wrap}>
      <p className={styles.label}>
        Internship postings matching "{searchTerm}"
      </p>
      <div className={styles.list}>
        {internships.map((job) => (
          <div key={job.id} className={styles.card}>
            <span className={styles.iconWrap}>
              <FiBriefcase />
            </span>
            <div className={styles.body}>
              <p className={styles.title}>{job.title}</p>
              <div className={styles.metaRow}>
                <span className={styles.metaItem}>
                  <FiMapPin /> {job.location}
                </span>
                <span className={styles.metaItem}>
                  <FiClock /> {job.duration}
                </span>
                <span className={styles.dept}>{job.department}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
