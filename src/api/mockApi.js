// Mock API layer.
//
// Every "real" data source the dashboard needs is fetched through one
// of these functions instead of importing the seed arrays directly.
// Each one returns a Promise and simulates network latency with
// setTimeout, and can simulate a failure (rejected Promise) so the
// dashboard's loading / error / success states are all genuinely
// exercised rather than assumed.

import {
  applicationsSeed,
  internshipsSeed,
  notificationsSeed,
  evaluationRemindersSeed,
} from '../data/dummyData';

const NETWORK_DELAY_MS = 600;

function request(payload, { shouldFail = false } = {}) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (shouldFail) {
        reject(new Error('Network request failed. The server did not respond.'));
      } else {
        // Return a deep-ish copy so callers can't accidentally mutate the seed.
        resolve(JSON.parse(JSON.stringify(payload)));
      }
    }, NETWORK_DELAY_MS);
  });
}

export function fetchApplications(options) {
  return request(applicationsSeed, options);
}

export function fetchInternships(options) {
  return request(internshipsSeed, options);
}

export function fetchNotifications(options) {
  return request(notificationsSeed, options);
}

export function fetchEvaluations(options) {
  return request(evaluationRemindersSeed, options);
}

/**
 * Loads everything the dashboard needs in parallel. `shouldFail` lets
 * the dashboard demonstrate a genuine failed-request / retry flow
 * (wired to a "Simulate error" control in the header) instead of only
 * ever showing the happy path.
 */
export function fetchDashboardData({ shouldFail = false } = {}) {
  return Promise.all([
    fetchApplications({ shouldFail }),
    fetchInternships({ shouldFail }),
    fetchNotifications({ shouldFail }),
    fetchEvaluations({ shouldFail }),
  ]).then(([applications, internships, notifications, evaluations]) => ({
    applications,
    internships,
    notifications,
    evaluations,
  }));
}
