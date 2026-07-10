// Central dummy data source.
// In a real app each of these would come from an API/service layer —
// they're kept here as plain arrays so components stay presentational
// and the "data flow" is easy to trace end-to-end.

export const companyProfile = {
  name: 'Nimbus Robotics',
  avatar: 'https://i.pravatar.cc/100?img=13',
  role: 'HR Operations',
};

// 12+ applicants backing the Recent Applications table
export const applicationsSeed = [
  { id: 'APP-101', name: 'Ava Thompson', avatar: 'https://i.pravatar.cc/80?img=47', university: 'MIT', position: 'Frontend Engineer Intern', resumeUrl: 'https://www.orimi.com/pdf-test.pdf', status: 'Pending', appliedOn: '2026-07-01' },
  { id: 'APP-102', name: 'Liam Chen', avatar: 'https://i.pravatar.cc/80?img=12', university: 'Stanford University', position: 'Data Analyst Intern', resumeUrl: 'https://www.orimi.com/pdf-test.pdf', status: 'Reviewed', appliedOn: '2026-07-01' },
  { id: 'APP-103', name: 'Sofia Ramirez', avatar: 'https://i.pravatar.cc/80?img=32', university: 'UC Berkeley', position: 'UI/UX Design Intern', resumeUrl: 'https://www.orimi.com/pdf-test.pdf', status: 'Interview', appliedOn: '2026-06-30' },
  { id: 'APP-104', name: 'Noah Williams', avatar: 'https://i.pravatar.cc/80?img=15', university: 'Georgia Tech', position: 'Backend Engineer Intern', resumeUrl: 'https://www.orimi.com/pdf-test.pdf', status: 'Accepted', appliedOn: '2026-06-29' },
  { id: 'APP-105', name: 'Emma Davis', avatar: 'https://i.pravatar.cc/80?img=25', university: 'University of Michigan', position: 'Product Management Intern', resumeUrl: 'https://www.orimi.com/pdf-test.pdf', status: 'Rejected', appliedOn: '2026-06-29' },
  { id: 'APP-106', name: 'Ethan Martinez', avatar: 'https://i.pravatar.cc/80?img=51', university: 'Carnegie Mellon', position: 'ML Engineer Intern', resumeUrl: 'https://www.orimi.com/pdf-test.pdf', status: 'Offer Sent', appliedOn: '2026-06-28' },
  { id: 'APP-107', name: 'Olivia Johnson', avatar: 'https://i.pravatar.cc/80?img=44', university: 'University of Washington', position: 'Frontend Engineer Intern', resumeUrl: 'https://www.orimi.com/pdf-test.pdf', status: 'Pending', appliedOn: '2026-06-28' },
  { id: 'APP-108', name: 'Mason Lee', avatar: 'https://i.pravatar.cc/80?img=8', university: 'UT Austin', position: 'QA Engineer Intern', resumeUrl: 'https://www.orimi.com/pdf-test.pdf', status: 'Reviewed', appliedOn: '2026-06-27' },
  { id: 'APP-109', name: 'Isabella Garcia', avatar: 'https://i.pravatar.cc/80?img=29', university: 'NYU', position: 'Marketing Intern', resumeUrl: 'https://www.orimi.com/pdf-test.pdf', status: 'Interview', appliedOn: '2026-06-27' },
  { id: 'APP-110', name: 'Lucas Brown', avatar: 'https://i.pravatar.cc/80?img=17', university: 'University of Toronto', position: 'Data Analyst Intern', resumeUrl: 'https://www.orimi.com/pdf-test.pdf', status: 'Pending', appliedOn: '2026-06-26' },
  { id: 'APP-111', name: 'Mia Wilson', avatar: 'https://i.pravatar.cc/80?img=39', university: 'University of Toronto', position: 'UI/UX Design Intern', resumeUrl: 'https://www.orimi.com/pdf-test.pdf', status: 'Accepted', appliedOn: '2026-06-25' },
  { id: 'APP-112', name: 'Benjamin Clark', avatar: 'https://i.pravatar.cc/80?img=6', university: 'Purdue University', position: 'Backend Engineer Intern', resumeUrl: 'https://www.orimi.com/pdf-test.pdf', status: 'Rejected', appliedOn: '2026-06-24' },
  { id: 'APP-113', name: 'Charlotte Lewis', avatar: 'https://i.pravatar.cc/80?img=48', university: 'Boston University', position: 'Product Management Intern', resumeUrl: 'https://www.orimi.com/pdf-test.pdf', status: 'Reviewed', appliedOn: '2026-06-23' },
  { id: 'APP-114', name: 'James Walker', avatar: 'https://i.pravatar.cc/80?img=53', university: 'University of Illinois', position: 'ML Engineer Intern', resumeUrl: 'https://www.orimi.com/pdf-test.pdf', status: 'Pending', appliedOn: '2026-06-22' },
];

export const statusOptions = ['Pending', 'Reviewed', 'Accepted', 'Rejected', 'Interview', 'Offer Sent'];

export const statCardsSeed = [
  { id: 'active-interns', label: 'Active Interns', value: 48, trend: 8.2, direction: 'up', icon: 'interns' },
  { id: 'total-applications', label: 'Total Applications', value: 214, trend: 12.5, direction: 'up', icon: 'applications' },
  { id: 'open-positions', label: 'Open Positions', value: 9, trend: -3.1, direction: 'down', icon: 'positions' },
  { id: 'shortlisted', label: 'Shortlisted Students', value: 31, trend: 5.6, direction: 'up', icon: 'shortlisted' },
];

export const evaluationRemindersSeed = [
  { id: 'EV-1', studentName: 'Noah Williams', type: 'Mid-term Review', dueDate: '2026-07-12', status: 'Upcoming' },
  { id: 'EV-2', studentName: 'Mia Wilson', type: 'Final Evaluation', dueDate: '2026-07-14', status: 'Upcoming' },
  { id: 'EV-3', studentName: 'Ethan Martinez', type: 'Skill Assessment', dueDate: '2026-07-09', status: 'Overdue' },
  { id: 'EV-4', studentName: 'Isabella Garcia', type: 'Mid-term Review', dueDate: '2026-07-18', status: 'Upcoming' },
];

export const notificationsSeed = [
  { id: 'N-1', text: 'Ava Thompson applied for Frontend Engineer Intern', time: '10m ago', read: false },
  { id: 'N-2', text: 'Ethan Martinez\u2019s evaluation is overdue', time: '1h ago', read: false },
  { id: 'N-3', text: 'Offer accepted by Noah Williams', time: '3h ago', read: false },
  { id: 'N-4', text: 'New message from Sofia Ramirez', time: '1d ago', read: true },
  { id: 'N-5', text: 'Internship "QA Engineer Intern" is closing in 3 days', time: '2d ago', read: true },
];

export const internshipsSeed = [
  { id: 'INT-1', title: 'Frontend Engineer Intern', department: 'Engineering', location: 'Remote', duration: '3 months', salary: '$1,800/mo', deadline: '2026-07-25' },
  { id: 'INT-2', title: 'Data Analyst Intern', department: 'Data', location: 'New York, NY', duration: '6 months', salary: '$2,000/mo', deadline: '2026-08-01' },
];

// Application trend data — weekly (last 7 days), monthly (last 6 months), yearly (last 5 years)
export const trendData = {
  Weekly: [
    { label: 'Mon', applications: 12 },
    { label: 'Tue', applications: 18 },
    { label: 'Wed', applications: 9 },
    { label: 'Thu', applications: 24 },
    { label: 'Fri', applications: 30 },
    { label: 'Sat', applications: 14 },
    { label: 'Sun', applications: 7 },
  ],
  Monthly: [
    { label: 'Feb', applications: 120 },
    { label: 'Mar', applications: 145 },
    { label: 'Apr', applications: 98 },
    { label: 'May', applications: 176 },
    { label: 'Jun', applications: 210 },
    { label: 'Jul', applications: 92 },
  ],
  Yearly: [
    { label: '2022', applications: 620 },
    { label: '2023', applications: 845 },
    { label: '2024', applications: 990 },
    { label: '2025', applications: 1180 },
    { label: '2026', applications: 640 },
  ],
};
