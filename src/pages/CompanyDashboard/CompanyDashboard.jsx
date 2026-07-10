import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../../components/Sidebar/Sidebar';
import Navbar from '../../components/Navbar/Navbar';
import StatCard from '../../components/StatCard/StatCard';
import ApplicationTable from '../../components/ApplicationTable/ApplicationTable';
import TrendChart from '../../components/TrendChart/TrendChart';
import EvaluationCard from '../../components/EvaluationCard/EvaluationCard';
import PostInternshipCard from '../../components/PostInternshipCard/PostInternshipCard';
import InternshipModal from '../../components/InternshipModal/InternshipModal';
import StudentModal from '../../components/StudentModal/StudentModal';
import ConfirmationModal from '../../components/ConfirmationModal/ConfirmationModal';
import SchedulePickerModal from '../../components/SchedulePickerModal/SchedulePickerModal';
import Loader from '../../components/Loader/Loader';
import ErrorState from '../../components/ErrorState/ErrorState';
import InternshipMatches from '../../components/InternshipMatches/InternshipMatches';
import { useToast } from '../../context/ToastContext';
import useDebounce from '../../hooks/useDebounce';
import useDarkMode from '../../hooks/useDarkMode';
import { fetchDashboardData } from '../../api/mockApi';
import { statCardsSeed, companyProfile } from '../../data/dummyData';
import styles from './CompanyDashboard.module.css';

function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 18) return 'Good afternoon';
  return 'Good evening';
}

const TODAY = new Date().toLocaleDateString('en-US', {
  weekday: 'long',
  year: 'numeric',
  month: 'long',
  day: 'numeric',
});

export default function CompanyDashboard() {
  const navigate = useNavigate();
  const { showToast } = useToast();

  // ---- Global page-level state -------------------------------------------------
  // `loading` / `loadError` are driven by real Promise-based calls to
  // src/api/mockApi.js rather than assumed — see loadDashboardData below.
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(null);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [isDark, toggleDark] = useDarkMode();
  const [searchTerm, setSearchTerm] = useState('');
  const debouncedSearch = useDebounce(searchTerm, 200);

  const [applications, setApplications] = useState([]);
  const [internships, setInternships] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [evaluations, setEvaluations] = useState([]);

  // Modal / dialog state
  const [isInternshipModalOpen, setInternshipModalOpen] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [logoutConfirmOpen, setLogoutConfirmOpen] = useState(false);
  const [deleteTargetId, setDeleteTargetId] = useState(null);
  const [scheduleTarget, setScheduleTarget] = useState(null);

  // Fetches everything the dashboard needs through the mock API layer.
  // `shouldFail` is only ever true when the person clicks "Simulate
  // error" in the header — it exists so the Error state + Retry flow
  // is something you can actually see, not just code that's never hit.
  const loadDashboardData = useCallback((shouldFail = false) => {
    setLoading(true);
    setLoadError(null);
    fetchDashboardData({ shouldFail })
      .then((data) => {
        setApplications(data.applications);
        setInternships(data.internships);
        setNotifications(data.notifications);
        setEvaluations(data.evaluations);
        setLoading(false);
      })
      .catch((err) => {
        setLoadError(err.message);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    loadDashboardData(false);
  }, [loadDashboardData]);

  // ---- Derived / computed data ---------------------------------------------------
  const filteredApplications = useMemo(() => {
    const term = debouncedSearch.trim().toLowerCase();
    if (!term) return applications;
    return applications.filter(
      (app) =>
        app.name.toLowerCase().includes(term) ||
        app.position.toLowerCase().includes(term) ||
        app.university.toLowerCase().includes(term)
    );
  }, [applications, debouncedSearch]);

  // Search also covers internship postings (title/department/location),
  // surfaced via <InternshipMatches> since postings aren't otherwise
  // shown on this page.
  const filteredInternshipMatches = useMemo(() => {
    const term = debouncedSearch.trim().toLowerCase();
    if (!term) return [];
    return internships.filter(
      (job) =>
        job.title.toLowerCase().includes(term) ||
        job.department.toLowerCase().includes(term) ||
        job.location.toLowerCase().includes(term)
    );
  }, [internships, debouncedSearch]);

  const openPositionsCount = internships.length;

  const stats = useMemo(
    () =>
      statCardsSeed.map((card) =>
        card.id === 'total-applications'
          ? { ...card, value: applications.length }
          : card.id === 'open-positions'
          ? { ...card, value: openPositionsCount }
          : card
      ),
    [applications.length, openPositionsCount]
  );

  // ---- Handlers: notifications -----------------------------------------------
  const handleMarkAllRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  }, []);

  const handleDeleteNotification = useCallback((id) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  }, []);

  // ---- Handlers: applications table -------------------------------------------
  const handleApprove = useCallback(
    (id) => {
      setApplications((prev) =>
        prev.map((a) => (a.id === id ? { ...a, status: 'Accepted' } : a))
      );
      showToast('Application accepted.', 'success');
    },
    [showToast]
  );

  const handleReject = useCallback(
    (id) => {
      setApplications((prev) =>
        prev.map((a) => (a.id === id ? { ...a, status: 'Rejected' } : a))
      );
      showToast('Application rejected.', 'error');
    },
    [showToast]
  );

  const requestDelete = useCallback((id) => setDeleteTargetId(id), []);

  const confirmDelete = useCallback(() => {
    setApplications((prev) => prev.filter((a) => a.id !== deleteTargetId));
    setDeleteTargetId(null);
    showToast('Application deleted.', 'info');
  }, [deleteTargetId, showToast]);

  // ---- Handlers: internship posting -------------------------------------------
  const handlePostInternship = useCallback(
    (form) => {
      const newInternship = { id: `INT-${Date.now()}`, ...form };
      setInternships((prev) => [newInternship, ...prev]);
      setInternshipModalOpen(false);
      showToast(`"${form.title}" was posted successfully.`, 'success');
    },
    [showToast]
  );

  // ---- Handlers: evaluations ----------------------------------------------------
  const handleCompleteEvaluation = useCallback(
    (id) => {
      setEvaluations((prev) =>
        prev.map((e) => (e.id === id ? { ...e, status: 'Completed' } : e))
      );
      showToast('Evaluation marked as complete.', 'success');
    },
    [showToast]
  );

  const handleScheduleConfirm = useCallback(
    (date) => {
      setEvaluations((prev) =>
        prev.map((e) => (e.id === scheduleTarget.id ? { ...e, dueDate: date, status: 'Upcoming' } : e))
      );
      setScheduleTarget(null);
      showToast('Evaluation rescheduled.', 'success');
    },
    [scheduleTarget, showToast]
  );

  // ---- Handlers: logout -----------------------------------------------------
  const handleLogoutConfirm = useCallback(() => {
    setLogoutConfirmOpen(false);
    showToast('You have been logged out.', 'info');
    // In a real app this would clear auth state and redirect; here we
    // just demonstrate the navigation call.
    navigate('/');
  }, [navigate, showToast]);

  return (
    <div className={styles.shell}>
      <Sidebar
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed((v) => !v)}
        onRequestLogout={() => setLogoutConfirmOpen(true)}
      />

      <div
        className={styles.main}
        style={{
          marginLeft: sidebarCollapsed ? 'var(--sidebar-w-collapsed)' : 'var(--sidebar-w)',
        }}
      >
        <Navbar
          searchValue={searchTerm}
          onSearchChange={setSearchTerm}
          notifications={notifications}
          onMarkAllRead={handleMarkAllRead}
          onDeleteNotification={handleDeleteNotification}
          onPostInternship={() => setInternshipModalOpen(true)}
          isDark={isDark}
          onToggleDark={toggleDark}
          onToggleSidebar={() => setSidebarCollapsed((v) => !v)}
        />

        <div className={styles.content}>
          <header className={styles.pageHeader}>
            <div>
              <h1 className={styles.pageTitle}>Company Dashboard</h1>
              <p className={styles.pageSubtitle}>
                {getGreeting()}, {companyProfile.name} · Welcome back
              </p>
            </div>
            <div className={styles.headerRight}>
              <span className={styles.dateChip}>{TODAY}</span>
              <button
                className={styles.simulateErrorBtn}
                onClick={() => loadDashboardData(true)}
                title="Demonstrates the error state + retry flow"
              >
                Simulate error
              </button>
            </div>
          </header>

          {loading ? (
            <Loader label="Loading your dashboard…" />
          ) : loadError ? (
            <ErrorState
              title="Couldn't load the dashboard"
              message={loadError}
              onRetry={() => loadDashboardData(false)}
            />
          ) : (
            <>
              <section className={styles.statsGrid}>
                {stats.map((card) => (
                  <StatCard key={card.id} {...card} />
                ))}
              </section>

              <div className={styles.columns}>
                <div className={styles.leftColumn}>
                  <InternshipMatches
                    internships={filteredInternshipMatches}
                    searchTerm={debouncedSearch}
                  />
                  <ApplicationTable
                    applications={filteredApplications}
                    onViewStudent={setSelectedStudent}
                    onApprove={handleApprove}
                    onReject={handleReject}
                    onDelete={requestDelete}
                  />
                  <TrendChart />
                </div>

                <div className={styles.rightColumn}>
                  <PostInternshipCard
                    onOpen={() => setInternshipModalOpen(true)}
                    openCount={openPositionsCount}
                  />

                  <div className={styles.evaluationsCard}>
                    <h3 className={styles.sectionTitle}>Evaluation Reminders</h3>
                    {evaluations.length === 0 ? (
                      <p className={styles.emptyText}>No evaluations due. Nice work!</p>
                    ) : (
                      evaluations.map((ev) => (
                        <EvaluationCard
                          key={ev.id}
                          evaluation={ev}
                          onComplete={handleCompleteEvaluation}
                          onSchedule={() =>
                            setScheduleTarget(evaluations.find((e) => e.id === ev.id))
                          }
                          onViewDetails={() =>
                            showToast(`${ev.studentName} · ${ev.type}`, 'info')
                          }
                        />
                      ))
                    )}
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Modals & dialogs */}
      <InternshipModal
        open={isInternshipModalOpen}
        onClose={() => setInternshipModalOpen(false)}
        onSubmit={handlePostInternship}
      />

      <StudentModal student={selectedStudent} onClose={() => setSelectedStudent(null)} />

      <ConfirmationModal
        open={Boolean(deleteTargetId)}
        title="Delete this application?"
        message="This will permanently remove the applicant from your pipeline."
        confirmLabel="Delete"
        tone="danger"
        onConfirm={confirmDelete}
        onCancel={() => setDeleteTargetId(null)}
      />

      <ConfirmationModal
        open={logoutConfirmOpen}
        title="Log out of InternHub?"
        message="You'll need to sign in again to access the company dashboard."
        confirmLabel="Log out"
        tone="danger"
        onConfirm={handleLogoutConfirm}
        onCancel={() => setLogoutConfirmOpen(false)}
      />

      <SchedulePickerModal
        open={Boolean(scheduleTarget)}
        evaluation={scheduleTarget}
        onCancel={() => setScheduleTarget(null)}
        onConfirm={handleScheduleConfirm}
      />
    </div>
  );
}
