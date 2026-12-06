import {
  AcademicLevel,
  Announcement,
  AnnouncementCategory,
  Department,
  NotificationItem,
  StudentProfile,
} from '../types/compupulse';

export const DEPARTMENTS: Department[] = [
  'Computer Science',
  'Software Engineering',
  'Cyber Security',
  'Data Science',
  'Information Systems',
  'ICT',
];

export const ACADEMIC_LEVELS: AcademicLevel[] = [
  '100',
  '200',
  '300',
  '400',
  '500',
];

export const CATEGORIES: AnnouncementCategory[] = [
  'Dues',
  'Registration',
  'Submissions',
  'Events',
];

export const DEFAULT_PROFILE: StudentProfile = {
  name: 'Divine Okukpe',
  department: 'Computer Science',
  level: '200',
  preferences: {
    departmentUpdates: true,
    deadlineReminders: true,
    duesAndRegistration: true,
    facultyEvents: true,
  },
};

function makeRelativeIso(daysOffset: number, hours: number, minutes: number): string {
  const d = new Date();
  d.setDate(d.getDate() + daysOffset);
  d.setHours(hours, minutes, 0, 0);
  return d.toISOString();
}

function makeHoursAgoIso(hoursAgo: number): string {
  const d = new Date(Date.now() - hoursAgo * 60 * 60 * 1000);
  return d.toISOString();
}

export function createSeedAnnouncements(): Announcement[] {
  return [
    {
      id: 'ann-course-form',
      title: 'Signed course form to faculty office',
      description:
        'All students who have completed online portal registration must print two copies of their course form, obtain their Course Adviser signature, and submit the signed copy to the Faculty Officer at Block C, Room 104 before 4:00 PM. Late submissions will not be processed for the semester examination list.',
      category: 'Registration',
      department: 'All Departments',
      level: 'All Levels',
      publisherName: 'Faculty Officer',
      publisherRole: 'Faculty of Computing Registry',
      postedAt: makeHoursAgoIso(3),
      postedLabel: '3 hrs ago',
      dueDate: makeRelativeIso(3, 16, 0),
      isDeadline: true,
      venue: 'Faculty Office, Block C Room 104',
    },
    {
      id: 'ann-faculty-levy',
      title: 'Faculty registration levy: submit receipt by Friday',
      description:
        'Students are reminded to pay the approved Faculty of Computing registration levy via the university remita portal and bring the printed official bursary receipt to the Faculty Finance Desk for verification. Receipts are required to clear your name on the final examination docket.',
      category: 'Dues',
      department: 'All Departments',
      level: 'All Levels',
      publisherName: 'Faculty Officer',
      publisherRole: 'Faculty Finance Desk',
      postedAt: makeHoursAgoIso(2),
      postedLabel: '2 hrs ago',
      dueDate: makeRelativeIso(5, 15, 0),
      isDeadline: true,
      venue: 'Faculty Finance Desk, Ground Floor',
    },
    {
      id: 'ann-dept-reg',
      title: 'Departmental course registration closes Thursday',
      description:
        'Complete portal registration, verify your core and elective credit load (minimum 18 units, maximum 24 units), and then submit your signed course form at the faculty office. Students with carry-over courses must seek adviser clearance first.',
      category: 'Registration',
      department: 'Computer Science',
      level: 'All Levels',
      publisherName: 'Head of Department',
      publisherRole: 'Dept. of Computer Science',
      postedAt: makeHoursAgoIso(1),
      postedLabel: '1 hr ago',
      dueDate: makeRelativeIso(4, 17, 0),
      isDeadline: true,
      isFeatured: true,
      venue: 'Student Portal & CS Dept. Office',
    },
    {
      id: 'ann-csc201-assign',
      title: 'CSC 201 assignment: upload to the course portal',
      description:
        'Submit your Data Structures & Algorithms Problem Set 3 (linked lists, stacks, and complexity analysis) as a single PDF or zipped source directory on the LMS course portal. Ensure your matriculation number is clearly written on page 1.',
      category: 'Submissions',
      department: 'Computer Science',
      level: '200',
      publisherName: 'Dr. E. Okafor',
      publisherRole: 'Course Lecturer · CSC 201',
      postedAt: makeHoursAgoIso(5),
      postedLabel: 'Today, 10:15 AM',
      dueDate: makeRelativeIso(6, 23, 59),
      isDeadline: true,
      venue: 'Faculty LMS Portal',
    },
    {
      id: 'ann-group-project',
      title: 'Group project reports due Monday, 9:00 AM',
      description:
        'All 200-level ENT201 and software practical groups must submit their bound project brief and digital copy through their group leader before 9:00 AM on Monday. Include full group member names and matriculation numbers.',
      category: 'Submissions',
      department: 'Computer Science',
      level: '200',
      publisherName: 'Class Rep',
      publisherRole: '200L CS Representative',
      postedAt: makeHoursAgoIso(24),
      postedLabel: 'Yesterday',
      dueDate: makeRelativeIso(8, 9, 0),
      isDeadline: true,
      venue: 'Computing Lab 2 Desk',
    },
    {
      id: 'ann-cs-orientation',
      title: 'Departmental orientation talk, Friday 2:00 PM',
      description:
        'Join the Department of Computer Science academic advisers, final-year mentors, and NACOS executives for an orientation briefing on semester expectations, laboratory ethics, and internship preparation.',
      category: 'Events',
      department: 'Computer Science',
      level: 'All Levels',
      publisherName: 'Dept. Rep',
      publisherRole: 'Computer Science Student Rep',
      postedAt: makeHoursAgoIso(28),
      postedLabel: 'Yesterday',
      dueDate: makeRelativeIso(5, 14, 0),
      isDeadline: false,
      venue: 'Main Computing Auditorium',
    },
    {
      id: 'ann-se-featured',
      title: 'SEN 204 UML lab specification & Git repository freeze',
      description:
        'Software Engineering 200-level teams must push their final UML class diagrams, sequence diagrams, and README documentation to the departmental Git server before the freeze window closes.',
      category: 'Submissions',
      department: 'Software Engineering',
      level: '200',
      publisherName: 'Engr. T. Balogun',
      publisherRole: 'Course Coordinator · SEN 204',
      postedAt: makeHoursAgoIso(4),
      postedLabel: '4 hrs ago',
      dueDate: makeRelativeIso(7, 18, 0),
      isDeadline: true,
      isFeatured: true,
      venue: 'SE GitLab Server',
    },
    {
      id: 'ann-se-dues',
      title: 'Software Engineering studio & handbook dues',
      description:
        'All Software Engineering students should complete departmental studio maintenance and handbook dues with the departmental treasurer. Verified receipts will be used to issue lab access cards.',
      category: 'Dues',
      department: 'Software Engineering',
      level: 'All Levels',
      publisherName: 'SE Dept. Treasurer',
      publisherRole: 'Authorised Student Representative',
      postedAt: makeHoursAgoIso(19),
      postedLabel: 'Yesterday',
      dueDate: makeRelativeIso(10, 16, 0),
      isDeadline: true,
      venue: 'SE Lounge, Room 202',
    },
    {
      id: 'ann-se-clinic',
      title: 'Clean architecture & Git workflow clinic',
      description:
        'Hands-on departmental session covering branching strategies, pull request reviews, and automated testing for 100–300 level Software Engineering students.',
      category: 'Events',
      department: 'Software Engineering',
      level: 'All Levels',
      publisherName: 'Dept. Rep',
      publisherRole: 'Software Engineering Rep',
      postedAt: makeHoursAgoIso(36),
      postedLabel: '2 days ago',
      dueDate: makeRelativeIso(9, 13, 0),
      isDeadline: false,
      venue: 'Software Studio B',
    },
    {
      id: 'ann-cyb-featured',
      title: 'CYB 301 network hardening lab report due',
      description:
        'Upload your firewall configuration audit and packet capture analysis report for CYB 301. Ensure all screenshots include your terminal hostname and timestamp.',
      category: 'Submissions',
      department: 'Cyber Security',
      level: '300',
      publisherName: 'Dr. K. Ibrahim',
      publisherRole: 'Head of Cyber Security',
      postedAt: makeHoursAgoIso(6),
      postedLabel: '6 hrs ago',
      dueDate: makeRelativeIso(6, 20, 0),
      isDeadline: true,
      isFeatured: true,
      venue: 'Security Sandbox Portal',
    },
    {
      id: 'ann-cyb-reg',
      title: 'Cyber Security lab access key registration',
      description:
        'Students enrolled in practical forensics and network defense modules must register their student ID cards at the Cyber Security Lab reception for biometric and sandbox clearance.',
      category: 'Registration',
      department: 'Cyber Security',
      level: 'All Levels',
      publisherName: 'Lab Technologist',
      publisherRole: 'Cyber Security Lab',
      postedAt: makeHoursAgoIso(22),
      postedLabel: 'Yesterday',
      dueDate: makeRelativeIso(8, 15, 0),
      isDeadline: true,
      venue: 'Forensics Lab, Block B',
    },
    {
      id: 'ann-cyb-ctf',
      title: 'Introductory Capture The Flag (CTF) team briefing',
      description:
        'Interested students across all levels in Cyber Security are invited to the semester CTF team selection and practice briefing.',
      category: 'Events',
      department: 'Cyber Security',
      level: 'All Levels',
      publisherName: 'Cyber Club Lead',
      publisherRole: 'Authorised Student Representative',
      postedAt: makeHoursAgoIso(40),
      postedLabel: '2 days ago',
      dueDate: makeRelativeIso(11, 15, 30),
      isDeadline: false,
      venue: 'Lecture Theatre 3',
    },
    {
      id: 'ann-dts-featured',
      title: 'DTS 202 exploratory data analysis notebook submission',
      description:
        'Submit your cleaned Jupyter Notebook (.ipynb) and executive summary PDF exploring the campus energy dataset. Late uploads incur standard departmental deductions.',
      category: 'Submissions',
      department: 'Data Science',
      level: '200',
      publisherName: 'Prof. N. Adeyemi',
      publisherRole: 'Course Lecturer · DTS 202',
      postedAt: makeHoursAgoIso(5),
      postedLabel: '5 hrs ago',
      dueDate: makeRelativeIso(7, 23, 59),
      isDeadline: true,
      isFeatured: true,
      venue: 'Computing LMS',
    },
    {
      id: 'ann-dts-seminar',
      title: 'Data Science departmental seminar: Applied ML in Health',
      description:
        'Guest lecture and Q&A with alumni researchers discussing real-world data pipelines, model bias checks, and career tracks in applied machine learning.',
      category: 'Events',
      department: 'Data Science',
      level: 'All Levels',
      publisherName: 'Head of Department',
      publisherRole: 'Dept. of Data Science',
      postedAt: makeHoursAgoIso(26),
      postedLabel: 'Yesterday',
      dueDate: makeRelativeIso(12, 11, 0),
      isDeadline: false,
      venue: 'Seminar Room 1',
    },
    {
      id: 'ann-is-featured',
      title: 'IFS 205 enterprise systems case study endorsement',
      description:
        'Complete group registration for your selected ERP case study organisation and have your topic signed off by the Course Adviser before Friday afternoon.',
      category: 'Registration',
      department: 'Information Systems',
      level: '200',
      publisherName: 'Mrs. C. Eze',
      publisherRole: 'Course Adviser · Information Systems',
      postedAt: makeHoursAgoIso(7),
      postedLabel: '7 hrs ago',
      dueDate: makeRelativeIso(9, 16, 0),
      isDeadline: true,
      isFeatured: true,
      venue: 'IS Departmental Office',
    },
    {
      id: 'ann-is-workshop',
      title: 'Business process modelling & ERP demo workshop',
      description:
        'Interactive demonstration on mapping campus workflows using BPMN 2.0. Open to all Information Systems undergraduates.',
      category: 'Events',
      department: 'Information Systems',
      level: 'All Levels',
      publisherName: 'Dept. Rep',
      publisherRole: 'Information Systems Rep',
      postedAt: makeHoursAgoIso(30),
      postedLabel: 'Yesterday',
      dueDate: makeRelativeIso(11, 10, 0),
      isDeadline: false,
      venue: 'Computing Hall A',
    },
    {
      id: 'ann-ict-featured',
      title: 'ICT 203 networking practical logbook verification',
      description:
        'Bring your completed structured cabling and subnetting practical logbook to Workshop 1 for grading and signature by the senior lab technologist.',
      category: 'Submissions',
      department: 'ICT',
      level: '200',
      publisherName: 'Mr. S. Danladi',
      publisherRole: 'Senior Technologist · ICT',
      postedAt: makeHoursAgoIso(8),
      postedLabel: '8 hrs ago',
      dueDate: makeRelativeIso(6, 15, 0),
      isDeadline: true,
      isFeatured: true,
      venue: 'ICT Hardware Workshop 1',
    },
    {
      id: 'ann-ict-dues',
      title: 'ICT workshop safety gear & toolkit levy',
      description:
        '100 and 200 level ICT students should settle the semester workshop consumables levy at the departmental desk prior to mid-semester practicals.',
      category: 'Dues',
      department: 'ICT',
      level: 'All Levels',
      publisherName: 'ICT Dept. Officer',
      publisherRole: 'Dept. of ICT',
      postedAt: makeHoursAgoIso(44),
      postedLabel: '2 days ago',
      dueDate: makeRelativeIso(12, 16, 0),
      isDeadline: true,
      venue: 'ICT Departmental Desk',
    },
    {
      id: 'ann-faculty-townhall',
      title: 'Faculty of Computing Dean’s Semester Town Hall',
      description:
        'The Dean invites all students across Computer Science, Software Engineering, Cyber Security, Data Science, Information Systems, and ICT to an open academic briefing covering exam timetables, lab upgrades, and student welfare.',
      category: 'Events',
      department: 'All Departments',
      level: 'All Levels',
      publisherName: 'Office of the Dean',
      publisherRole: 'Faculty of Computing',
      postedAt: makeHoursAgoIso(14),
      postedLabel: 'Yesterday',
      dueDate: makeRelativeIso(14, 11, 0),
      isDeadline: false,
      venue: 'Faculty Main Auditorium',
    },
  ];
}

export function createSeedNotifications(
  announcements: Announcement[]
): NotificationItem[] {
  const byId = (id: string) => announcements.find((a) => a.id === id);

  const courseForm = byId('ann-course-form');
  const levy = byId('ann-faculty-levy');
  const deptReg = byId('ann-dept-reg');
  const cscAssign = byId('ann-csc201-assign');
  const orientation = byId('ann-cs-orientation');
  const seFeatured = byId('ann-se-featured');
  const seDues = byId('ann-se-dues');
  const seClinic = byId('ann-se-clinic');
  const cybFeatured = byId('ann-cyb-featured');
  const cybReg = byId('ann-cyb-reg');
  const cybCtf = byId('ann-cyb-ctf');
  const dtsFeatured = byId('ann-dts-featured');
  const dtsSeminar = byId('ann-dts-seminar');
  const isFeatured = byId('ann-is-featured');
  const isWorkshop = byId('ann-is-workshop');
  const ictFeatured = byId('ann-ict-featured');
  const ictDues = byId('ann-ict-dues');

  const items: NotificationItem[] = [];

  if (courseForm) {
    items.push({
      id: 'notif-1',
      announcementId: courseForm.id,
      kind: 'reminder',
      title: 'Deadline reminder: Signed course form due in 3 days',
      message:
        'Submit your Course Adviser-signed course form to Block C, Room 104 before 4:00 PM.',
      timestamp: makeHoursAgoIso(1),
      read: false,
    });
  }

  if (deptReg) {
    items.push({
      id: 'notif-2',
      announcementId: deptReg.id,
      kind: 'announcement',
      title: 'New notice from Head of Department',
      message: deptReg.title,
      timestamp: makeHoursAgoIso(1.5),
      read: false,
    });
  }

  if (levy) {
    items.push({
      id: 'notif-3',
      announcementId: levy.id,
      kind: 'announcement',
      title: 'Faculty Officer posted a Dues notice',
      message: levy.title,
      timestamp: makeHoursAgoIso(2),
      read: false,
    });
  }

  if (cscAssign) {
    items.push({
      id: 'notif-4',
      announcementId: cscAssign.id,
      kind: 'reminder',
      title: 'Upcoming submission: CSC 201 assignment',
      message: 'Upload Problem Set 3 to the Faculty LMS Portal before the cutoff.',
      timestamp: makeHoursAgoIso(5),
      read: true,
    });
  }

  if (orientation) {
    items.push({
      id: 'notif-5',
      announcementId: orientation.id,
      kind: 'announcement',
      title: 'Departmental event scheduled',
      message: orientation.title,
      timestamp: makeHoursAgoIso(28),
      read: true,
    });
  }

  if (seFeatured) {
    items.push({
      id: 'notif-se-1',
      announcementId: seFeatured.id,
      kind: 'reminder',
      title: 'Submission reminder: SEN 204 UML & Git repository freeze',
      message:
        'Push final UML diagrams and README documentation to the SE GitLab server.',
      timestamp: makeHoursAgoIso(3),
      read: false,
    });
  }

  if (seDues) {
    items.push({
      id: 'notif-se-2',
      announcementId: seDues.id,
      kind: 'announcement',
      title: 'SE Dept. Treasurer posted a Dues update',
      message: seDues.title,
      timestamp: makeHoursAgoIso(18),
      read: false,
    });
  }

  if (seClinic) {
    items.push({
      id: 'notif-se-3',
      announcementId: seClinic.id,
      kind: 'announcement',
      title: 'Software Engineering workshop scheduled',
      message: seClinic.title,
      timestamp: makeHoursAgoIso(34),
      read: true,
    });
  }

  if (cybFeatured) {
    items.push({
      id: 'notif-cyb-1',
      announcementId: cybFeatured.id,
      kind: 'reminder',
      title: 'Deadline alert: CYB 301 network hardening lab report',
      message:
        'Upload your firewall configuration audit and packet analysis on the Security Sandbox Portal.',
      timestamp: makeHoursAgoIso(4),
      read: false,
    });
  }

  if (cybReg) {
    items.push({
      id: 'notif-cyb-2',
      announcementId: cybReg.id,
      kind: 'announcement',
      title: 'Lab Technologist posted a Registration update',
      message: cybReg.title,
      timestamp: makeHoursAgoIso(20),
      read: false,
    });
  }

  if (cybCtf) {
    items.push({
      id: 'notif-cyb-3',
      announcementId: cybCtf.id,
      kind: 'announcement',
      title: 'Cyber Security briefing announced',
      message: cybCtf.title,
      timestamp: makeHoursAgoIso(38),
      read: true,
    });
  }

  if (dtsFeatured) {
    items.push({
      id: 'notif-dts-1',
      announcementId: dtsFeatured.id,
      kind: 'reminder',
      title: 'Submission reminder: DTS 202 EDA notebook due',
      message:
        'Submit your cleaned Jupyter Notebook and summary PDF on the Computing LMS.',
      timestamp: makeHoursAgoIso(4),
      read: false,
    });
  }

  if (dtsSeminar) {
    items.push({
      id: 'notif-dts-2',
      announcementId: dtsSeminar.id,
      kind: 'announcement',
      title: 'Head of Department posted an Events notice',
      message: dtsSeminar.title,
      timestamp: makeHoursAgoIso(24),
      read: true,
    });
  }

  if (isFeatured) {
    items.push({
      id: 'notif-is-1',
      announcementId: isFeatured.id,
      kind: 'reminder',
      title: 'Registration reminder: IFS 205 case study endorsement',
      message:
        'Have your ERP group topic signed off by the Course Adviser before Friday.',
      timestamp: makeHoursAgoIso(6),
      read: false,
    });
  }

  if (isWorkshop) {
    items.push({
      id: 'notif-is-2',
      announcementId: isWorkshop.id,
      kind: 'announcement',
      title: 'Information Systems workshop scheduled',
      message: isWorkshop.title,
      timestamp: makeHoursAgoIso(28),
      read: true,
    });
  }

  if (ictFeatured) {
    items.push({
      id: 'notif-ict-1',
      announcementId: ictFeatured.id,
      kind: 'reminder',
      title: 'Submission alert: ICT 203 practical logbook verification',
      message:
        'Bring your completed cabling and subnetting logbook to ICT Hardware Workshop 1.',
      timestamp: makeHoursAgoIso(7),
      read: false,
    });
  }

  if (ictDues) {
    items.push({
      id: 'notif-ict-2',
      announcementId: ictDues.id,
      kind: 'announcement',
      title: 'ICT Dept. Officer posted a Dues notice',
      message: ictDues.title,
      timestamp: makeHoursAgoIso(40),
      read: true,
    });
  }

  return items;
}

export function isAnnouncementRelevantToStudent(
  announcement: Announcement,
  department: Department,
  level: AcademicLevel
): boolean {
  const deptMatch =
    announcement.department === 'All Departments' ||
    announcement.department === department;
  const levelMatch =
    announcement.level === 'All Levels' || announcement.level === level;
  return deptMatch && levelMatch;
}

export function calcDaysRemaining(dueDateIso: string): number {
  const now = new Date();
  const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const due = new Date(dueDateIso);
  const dueStart = new Date(due.getFullYear(), due.getMonth(), due.getDate());
  const diffMs = dueStart.getTime() - todayStart.getTime();
  return Math.round(diffMs / (1000 * 60 * 60 * 24));
}

export function formatDaysRemainingLabel(days: number): string {
  if (days < 0) return 'Overdue';
  if (days === 0) return 'Due today';
  if (days === 1) return '1 day left';
  return `${days} days left`;
}

export function formatDueShort(dueDateIso: string): string {
  const d = new Date(dueDateIso);
  const weekday = d.toLocaleDateString('en-US', { weekday: 'short' });
  const monthDay = d.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  });
  const time = d.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
  });
  return `${weekday}, ${monthDay} · ${time}`;
}

export function formatDueCompact(dueDateIso: string): string {
  const d = new Date(dueDateIso);
  const weekday = d.toLocaleDateString('en-US', { weekday: 'short' });
  const time = d.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
  });
  return `${weekday}, ${time}`;
}

export function formatFullDate(dueDateIso: string): string {
  const d = new Date(dueDateIso);
  return d.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
}

export function formatTimeOnly(dueDateIso: string): string {
  const d = new Date(dueDateIso);
  return d.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
  });
}

export function formatRelativePosted(isoString: string, fallback?: string): string {
  const diffMs = Date.now() - new Date(isoString).getTime();
  const diffMins = Math.floor(diffMs / (1000 * 60));
  if (diffMins < 1) return 'Just now';
  if (diffMins < 60) return `${diffMins} min${diffMins === 1 ? '' : 's'} ago`;
  const diffHrs = Math.floor(diffMins / 60);
  if (diffHrs < 24) return `${diffHrs} hr${diffHrs === 1 ? '' : 's'} ago`;
  const diffDays = Math.floor(diffHrs / 24);
  if (diffDays === 1) return 'Yesterday';
  if (diffDays < 7) return `${diffDays} days ago`;
  return fallback || new Date(isoString).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

export function toLocalDateKey(isoString: string): string {
  const d = new Date(isoString);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}
