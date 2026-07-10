import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  FiGrid,
  FiBriefcase,
  FiFileText,
  FiCheckSquare,
  FiClipboard,
  FiBarChart2,
  FiSettings,
  FiLogOut,
  FiMenu,
} from 'react-icons/fi';
import styles from './Sidebar.module.css';

const NAV_ITEMS = [
  { to: '/', label: 'Dashboard', icon: <FiGrid />, end: true },
  { to: '/internships', label: 'Internships', icon: <FiBriefcase /> },
  { to: '/applications', label: 'Applications', icon: <FiFileText /> },
  { to: '/attendance', label: 'Attendance', icon: <FiCheckSquare /> },
  { to: '/evaluations', label: 'Evaluations', icon: <FiClipboard /> },
  { to: '/reports', label: 'Reports', icon: <FiBarChart2 /> },
  { to: '/settings', label: 'Settings', icon: <FiSettings /> },
];

/**
 * Left navigation. `collapsed` drives the icon-only rail on
 * tablet/mobile widths; `onRequestLogout` opens the confirmation
 * modal owned by the dashboard page (logout should never be instant).
 */
export default function Sidebar({ collapsed, onToggleCollapse, onRequestLogout }) {
  return (
    <aside className={`${styles.sidebar} ${collapsed ? styles.collapsed : ''}`}>
      <div className={styles.brandRow}>
        <div className={styles.logoMark} aria-hidden="true">
          IH
        </div>
        {!collapsed && <span className={styles.brandName}>InternHub</span>}
        <button
          className={styles.collapseBtn}
          onClick={onToggleCollapse}
          aria-label="Toggle sidebar"
        >
          <FiMenu />
        </button>
      </div>

      <nav className={styles.nav}>
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            className={({ isActive }) =>
              `${styles.navItem} ${isActive ? styles.active : ''}`
            }
            title={collapsed ? item.label : undefined}
          >
            <span className={styles.rail} aria-hidden="true" />
            <span className={styles.navIcon}>{item.icon}</span>
            {!collapsed && <span className={styles.navLabel}>{item.label}</span>}
          </NavLink>
        ))}
      </nav>

      <button
        className={`${styles.navItem} ${styles.logout} ripple`}
        onClick={onRequestLogout}
        title={collapsed ? 'Logout' : undefined}
      >
        <span className={styles.navIcon}>
          <FiLogOut />
        </span>
        {!collapsed && <span className={styles.navLabel}>Logout</span>}
      </button>
    </aside>
  );
}
