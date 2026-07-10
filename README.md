# InternHub — Company Dashboard

A standalone **Company Dashboard** page for a Student Internship Management
System, built with React 18, React Router, CSS Modules, React Icons, and
Recharts. Only the dashboard page was requested, so the other sidebar
destinations (`/internships`, `/applications`, etc.) are lightweight
placeholder routes — real pages for those would be separate features.

## Getting started

```bash
npm install
npm run dev       # http://localhost:5173
npm run build      # production build to /dist
```

## Design direction

The theme ("Growth Ledger") treats the dashboard like a recruiting pipeline
readout rather than a generic admin template: a deep-ink sidebar with a
sprout-green accent for "growth/progress," Sora for headings, Inter for body
text, and IBM Plex Mono for the stat numbers so they read like a live data
feed rather than static labels. Colors, radii, and spacing all live in
`src/styles/variables.css` as CSS custom properties, including a `[data-theme
='dark']` override block for the dark-mode toggle.

## Loading / Error / Empty states

All three are real, not just styled placeholders:

- **Loading** — `src/api/mockApi.js` returns Promises with a simulated
  600ms delay; `Loader` shows while they're in flight.
- **Error** — click **"Simulate error"** next to the date chip in the
  header. It re-runs the same fetch with a flag that makes every mock
  endpoint reject, which renders `ErrorState` with a **Retry** button
  that re-fetches successfully.
- **Empty** — clear the applications table down to zero results (e.g.
  filter by a status with nothing left, or delete rows) to see
  `EmptyState`; the evaluations panel has its own empty copy too.

## Search coverage

The navbar search filters the applications table by student name,
university, and position (debounced 200ms). It also matches internship
postings by title, department, and location — since postings aren't
otherwise displayed on this page, matches surface in a dedicated
"Internship postings matching…" panel above the table (see
`InternshipMatches`).

## Folder structure

```
src/
  components/
    Sidebar/                 Fixed left nav, active-route highlight, collapse
    Navbar/                  Search, notifications, help, post-internship, avatar
    NotificationDropdown/    Unread badge, mark-all-read, delete
    StatCard/                Reusable animated stat tile
    ApplicationTable/        Sort + filter + paginate + status badges + actions
    TrendChart/              Recharts bar chart, weekly/monthly/yearly toggle
    EvaluationCard/          Complete / Schedule / View details actions
    PostInternshipCard/      CTA card that opens InternshipModal
    InternshipModal/         Validated "post a new internship" form
    StudentModal/            Student detail popup opened from the table
    ConfirmationModal/       Generic yes/no dialog (logout, delete)
    SchedulePickerModal/     Date picker used by "Schedule" on evaluations
    Toast/                   Toast stack rendered by ToastContext
    Loader/                  Spinner shown while mockApi requests are in flight
    EmptyState/              Shown when a filtered list has zero results
    ErrorState/              Shown when a mockApi request rejects; has Retry
    InternshipMatches/       Search results panel for matching internship postings
  api/
    mockApi.js                Promise-based mock endpoints (with simulated latency + failure)
  pages/
    CompanyDashboard/        The requested page — owns almost all state
    Internships/ Applications/ Attendance/ Evaluations/ Reports/ Settings/
      Placeholder routes so Sidebar links resolve to something real
  data/
    dummyData.js             All seed data (14 applicants, notifications, etc.)
  hooks/
    useDebounce.js            Debounces the navbar search input
    useToggle.js               Generic boolean toggle
    useDarkMode.js              Applies data-theme to <html>, drives dark mode
  context/
    ToastContext.jsx           App-wide toast() function + rendering
  styles/
    variables.css               Design tokens (colors, type, radii, shadows)
    globals.css                 Reset + ripple utility + reduced-motion guard
```

## How data flows

1. **`dummyData.js`** is the single source of truth for seed data — 14
   applicants, notifications, evaluation reminders, internships, and the
   weekly/monthly/yearly trend series.

2. **`CompanyDashboard.jsx`** loads that seed data into `useState` on mount
   and owns essentially every piece of shared state: `applications`,
   `internships`, `notifications`, `evaluations`, the search term, which
   modal (if any) is open, and dark mode / sidebar-collapsed. It never talks
   to a real API — the "loading" state is a 550ms `setTimeout` standing in
   for a fetch, so `Loader` has somewhere real to render.

3. **Search** — `Navbar` is a controlled input; every keystroke calls
   `setSearchTerm` on the page. A `useDebounce` hook delays the actual
   filtering by 200ms so large tables don't re-render on every character.
   The debounced value flows into a `useMemo`'d `filteredApplications`
   array that's the *only* thing `ApplicationTable` ever receives — the
   table itself is unaware search even exists; it only owns its own
   status-filter/sort/pagination state, which is layered on top of
   whatever list it's handed.

4. **Table actions** (approve / reject / delete) call handlers passed down
   as props. Approve/Reject update the matching application's `status`
   directly in state — no id ever needs a page reload. Delete is one level
   removed: clicking the trash icon sets `deleteTargetId`, which opens the
   shared `ConfirmationModal`; only confirming there actually removes the
   row and fires a toast.

5. **Post Internship** — Clicking either the navbar button or the
   `PostInternshipCard` CTA opens `InternshipModal`. On submit, after
   client-side validation, the new internship is prepended to the
   `internships` array, which in turn increases the "Open Positions" stat
   (computed live via `useMemo`, not hardcoded) and shows a success toast.

6. **Evaluations** — `Complete` flips an evaluation's status in place.
   `Schedule` opens `SchedulePickerModal` for that one evaluation
   (`scheduleTarget`); confirming a date writes it back into the
   `evaluations` array and closes the modal.

7. **Notifications** — the bell's badge count is derived from
   `notifications.filter(n => !n.read).length` on every render, so marking
   all as read or deleting one instantly updates the number with no extra
   state to keep in sync.

8. **Toasts** — any handler that wants to confirm an action calls
   `showToast(message, variant)` from `useToast()` (backed by
   `ToastContext`), which appends to a `toasts` array rendered by the
   always-mounted `<ToastStack />`; each toast removes itself after ~3.2s.

9. **Logout** — Sidebar never logs out directly; it only requests
   confirmation. Confirming in `ConfirmationModal` is what actually fires
   the toast and (in this demo) navigates back to `/`.

In short: **dumb, reusable components down; state and side effects up.**
Every modal, table, and card is a pure function of props — all the actual
mutation happens in `CompanyDashboard.jsx`, which is what makes it
straightforward to swap the dummy arrays for real API calls later without
touching any component internals.
