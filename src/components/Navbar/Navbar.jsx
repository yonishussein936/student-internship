import React, { useRef, useState } from 'react';
import { FiSearch, FiBell, FiHelpCircle, FiPlus, FiMoon, FiSun, FiMenu } from 'react-icons/fi';
import NotificationDropdown from '../NotificationDropdown/NotificationDropdown';
import { companyProfile } from '../../data/dummyData';
import styles from './Navbar.module.css';

/**
 * Top navbar. Owns the search input's local text state and calls
 * `onSearchChange` on every keystroke — the actual filtering/debounce
 * lives in the dashboard page so multiple sections (table, etc.) can
 * react to the same query.
 */
export default function Navbar({
  onSearchChange,
  searchValue,
  notifications,
  onMarkAllRead,
  onDeleteNotification,
  onPostInternship,
  isDark,
  onToggleDark,
  onToggleSidebar,
}) {
  const [notifOpen, setNotifOpen] = useState(false);
  const notifRef = useRef(null);
  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <header className={styles.navbar}>
      <button className={styles.mobileMenuBtn} onClick={onToggleSidebar} aria-label="Toggle menu">
        <FiMenu />
      </button>

      <div className={styles.searchWrap}>
        <FiSearch className={styles.searchIcon} />
        <input
          className={styles.searchInput}
          type="text"
          placeholder="Search applicants, internships, students…"
          value={searchValue}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>

      <div className={styles.actions}>
        <button className={styles.iconBtn} onClick={onToggleDark} aria-label="Toggle dark mode">
          {isDark ? <FiSun /> : <FiMoon />}
        </button>

        <button className={styles.iconBtn} aria-label="Help">
          <FiHelpCircle />
        </button>

        <div className={styles.notifWrap} ref={notifRef}>
          <button
            className={styles.iconBtn}
            onClick={() => setNotifOpen((v) => !v)}
            aria-label="Notifications"
          >
            <FiBell />
            {unreadCount > 0 && <span className={styles.badge}>{unreadCount}</span>}
          </button>
          {notifOpen && (
            <>
              <div className={styles.backdrop} onClick={() => setNotifOpen(false)} />
              <NotificationDropdown
                notifications={notifications}
                onMarkAllRead={onMarkAllRead}
                onDelete={onDeleteNotification}
              />
            </>
          )}
        </div>

        <button className={`${styles.postBtn} ripple`} onClick={onPostInternship}>
          <FiPlus />
          <span className={styles.postBtnLabel}>Post Internship</span>
        </button>

        <img className={styles.avatar} src={companyProfile.avatar} alt={companyProfile.name} />
      </div>
    </header>
  );
}
