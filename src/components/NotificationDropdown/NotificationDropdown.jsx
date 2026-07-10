import React from 'react';
import { FiCheck, FiTrash2, FiBell } from 'react-icons/fi';
import styles from './NotificationDropdown.module.css';

export default function NotificationDropdown({ notifications, onMarkAllRead, onDelete }) {
  return (
    <div className={styles.dropdown}>
      <div className={styles.header}>
        <span className={styles.title}>Notifications</span>
        <button className={styles.markAll} onClick={onMarkAllRead}>
          Mark all as read
        </button>
      </div>

      <div className={styles.list}>
        {notifications.length === 0 ? (
          <div className={styles.empty}>
            <FiBell />
            <span>You're all caught up</span>
          </div>
        ) : (
          notifications.map((n) => (
            <div key={n.id} className={`${styles.item} ${n.read ? styles.read : ''}`}>
              {!n.read && <span className={styles.dot} />}
              <div className={styles.itemBody}>
                <p className={styles.itemText}>{n.text}</p>
                <span className={styles.itemTime}>{n.time}</span>
              </div>
              <button
                className={styles.deleteBtn}
                onClick={() => onDelete(n.id)}
                aria-label="Delete notification"
              >
                <FiTrash2 />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
