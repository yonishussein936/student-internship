import React, { useMemo, useState, useCallback } from 'react';
import {
  FiChevronUp,
  FiChevronDown,
  FiFileText,
  FiEye,
  FiCheck,
  FiX,
  FiTrash2,
} from 'react-icons/fi';
import { statusOptions } from '../../data/dummyData';
import EmptyState from '../EmptyState/EmptyState';
import styles from './ApplicationTable.module.css';

const PAGE_SIZE = 6;

const STATUS_STYLE = {
  Pending: styles.statusPending,
  Reviewed: styles.statusReviewed,
  Accepted: styles.statusAccepted,
  Rejected: styles.statusRejected,
  Interview: styles.statusInterview,
  'Offer Sent': styles.statusOffer,
};

/**
 * `applications` is the already-search-filtered list from the parent
 * (the navbar search box filters across the whole dashboard). This
 * component owns its own status-filter, sort, and pagination state
 * since those are table-local concerns.
 */
export default function ApplicationTable({
  applications,
  onViewStudent,
  onApprove,
  onReject,
  onDelete,
}) {
  const [statusFilter, setStatusFilter] = useState('All');
  const [sortKey, setSortKey] = useState('appliedOn');
  const [sortDir, setSortDir] = useState('desc');
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    if (statusFilter === 'All') return applications;
    return applications.filter((a) => a.status === statusFilter);
  }, [applications, statusFilter]);

  const sorted = useMemo(() => {
    const list = [...filtered];
    list.sort((a, b) => {
      const av = a[sortKey];
      const bv = b[sortKey];
      if (av < bv) return sortDir === 'asc' ? -1 : 1;
      if (av > bv) return sortDir === 'asc' ? 1 : -1;
      return 0;
    });
    return list;
  }, [filtered, sortKey, sortDir]);

  const totalPages = Math.max(1, Math.ceil(sorted.length / PAGE_SIZE));
  const pageSafe = Math.min(page, totalPages);
  const pageItems = sorted.slice((pageSafe - 1) * PAGE_SIZE, pageSafe * PAGE_SIZE);

  const handleSort = useCallback(
    (key) => {
      if (sortKey === key) {
        setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
      } else {
        setSortKey(key);
        setSortDir('asc');
      }
      setPage(1);
    },
    [sortKey]
  );

  const SortHeader = ({ label, sortField }) => (
    <button className={styles.sortHeader} onClick={() => handleSort(sortField)}>
      {label}
      {sortKey === sortField &&
        (sortDir === 'asc' ? <FiChevronUp /> : <FiChevronDown />)}
    </button>
  );

  return (
    <div className={styles.wrap}>
      <div className={styles.toolbar}>
        <h3 className={styles.title}>Recent Applications</h3>
        <select
          className={styles.filterSelect}
          value={statusFilter}
          onChange={(e) => {
            setStatusFilter(e.target.value);
            setPage(1);
          }}
        >
          <option value="All">All statuses</option>
          {statusOptions.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>

      <div className={styles.tableScroll}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th></th>
              <th><SortHeader label="Student" sortField="name" /></th>
              <th><SortHeader label="University" sortField="university" /></th>
              <th><SortHeader label="Position" sortField="position" /></th>
              <th>Resume</th>
              <th><SortHeader label="Status" sortField="status" /></th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {pageItems.map((app) => (
              <tr key={app.id} className={styles.row}>
                <td>
                  <img className={styles.avatar} src={app.avatar} alt={app.name} />
                </td>
                <td>
                  <button className={styles.nameBtn} onClick={() => onViewStudent(app)}>
                    {app.name}
                  </button>
                </td>
                <td className={styles.muted}>{app.university}</td>
                <td className={styles.muted}>{app.position}</td>
                <td>
                  <a
                    href={app.resumeUrl}
                    target="_blank"
                    rel="noreferrer"
                    className={styles.resumeLink}
                    aria-label={`Open ${app.name}'s resume`}
                  >
                    <FiFileText />
                  </a>
                </td>
                <td>
                  <span className={`${styles.statusBadge} ${STATUS_STYLE[app.status]}`}>
                    {app.status}
                  </span>
                </td>
                <td>
                  <div className={styles.actionsRow}>
                    <button
                      className={styles.actionBtn}
                      title="View"
                      onClick={() => onViewStudent(app)}
                    >
                      <FiEye />
                    </button>
                    <button
                      className={`${styles.actionBtn} ${styles.approveBtn}`}
                      title="Approve"
                      onClick={() => onApprove(app.id)}
                    >
                      <FiCheck />
                    </button>
                    <button
                      className={`${styles.actionBtn} ${styles.rejectBtn}`}
                      title="Reject"
                      onClick={() => onReject(app.id)}
                    >
                      <FiX />
                    </button>
                    <button
                      className={`${styles.actionBtn} ${styles.deleteBtn}`}
                      title="Delete"
                      onClick={() => onDelete(app.id)}
                    >
                      <FiTrash2 />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {pageItems.length === 0 && (
          <EmptyState
            title="No applications match"
            message="Try a different status filter or search term."
          />
        )}
      </div>

      {sorted.length > 0 && (
        <div className={styles.pagination}>
          <span className={styles.pageInfo}>
            Page {pageSafe} of {totalPages} · {sorted.length} applicants
          </span>
          <div className={styles.pageBtns}>
            <button
              className={styles.pageBtn}
              disabled={pageSafe === 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
            >
              Prev
            </button>
            <button
              className={styles.pageBtn}
              disabled={pageSafe === totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
