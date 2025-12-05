export const dummyEvents = [
  {
    _id: 'evt-1',
    title: 'Annual Cultural Fest',
    description: 'A showcase of music, dance, and drama performed by our students.',
    date: new Date().toISOString(),
    photos: [],
  },
  {
    _id: 'evt-2',
    title: 'Science Exhibition',
    description: 'Students present innovative science projects and models.',
    date: new Date(Date.now() - 86400000 * 7).toISOString(),
    photos: [],
  },
  {
    _id: 'evt-3',
    title: 'Sports Day',
    description: 'Track and field events celebrating sportsmanship and teamwork.',
    date: new Date(Date.now() + 86400000 * 14).toISOString(),
    photos: [],
  },
];

export const dummyHistory = [
  {
    _id: 'hist-1',
    year: 1950,
    title: 'School Founded',
    description: 'St. Felix School opens its doors with a vision for holistic education.',
    image: '',
  },
  {
    _id: 'hist-2',
    year: 1985,
    title: 'New Science Wing',
    description: 'A state-of-the-art science block inaugurated to nurture scientific curiosity.',
    image: '',
  },
];

export const dummyPrincipals = [
  {
    _id: 'princ-current',
    name: 'Dr. Anjali Mehta',
    photo: 'https://images.unsplash.com/photo-1544723795-3fb6469f5b39',
    about: 'Educationist with 20+ years of experience driving academic excellence.',
    vision: 'To create lifelong learners equipped for a rapidly changing world.',
    mission: 'To blend academics with values, creativity, and compassion.',
    tenureStart: new Date('2018-04-01').toISOString(),
    tenureEnd: null,
    isCurrent: true,
    achievements: ['Introduced STEM labs', 'Digitized school operations'],
  },
  {
    _id: 'princ-prev-1',
    name: 'Mr. Rakesh Pillai',
    photo: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1',
    about: 'Led the school through two decades of growth.',
    vision: 'To empower students through discipline and dedication.',
    mission: 'To cultivate integrity and perseverance.',
    tenureStart: new Date('1995-06-01').toISOString(),
    tenureEnd: new Date('2017-12-31').toISOString(),
    isCurrent: false,
    achievements: ['Expanded sports complex'],
  },
];

export const dummyTeachers = [
  {
    _id: 'teacher-1',
    name: 'Ms. Kavita Sharma',
    email: 'kavita.sharma@example.com',
    subject: 'Mathematics',
    photo: 'https://images.unsplash.com/photo-1544723795-3fb6469f5b39',
    classes: [],
    bio: 'Passionate about numbers and creative problem solving.',
  },
  {
    _id: 'teacher-2',
    name: 'Mr. Arjun Patel',
    email: 'arjun.patel@example.com',
    subject: 'Science',
    photo: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1',
    classes: [],
    bio: 'Encourages inquiry-based learning and experimentation.',
  },
];

export const dummyStaff = [
  {
    _id: 'staff-1',
    name: 'Meena Kumari',
    role: 'clerk',
    photo: '',
    email: 'meena.k@example.com',
    bio: 'Helps with admissions and student records.',
  },
  {
    _id: 'staff-2',
    name: 'Rajesh Verma',
    role: 'security',
    photo: '',
    email: 'rajesh.v@example.com',
    bio: 'Ensures safety across the campus.',
  },
];

export const dummyClasses = [
  {
    _id: 'class-5a',
    className: 'Class 5 - A',
    classNumber: 5,
    section: 'A',
    classTeacher: {
      _id: 'teacher-1',
      name: 'Ms. Kavita Sharma',
      email: 'kavita.sharma@example.com',
      subject: 'Mathematics',
      photo: '',
    },
    students: [
      { _id: 'student-1', name: 'Riya Singh', email: 'riya@example.com', image: '' },
      { _id: 'student-2', name: 'Aman Gupta', email: 'aman@example.com', image: '' },
    ],
    subjects: [
      { name: 'Mathematics', teacherId: { _id: 'teacher-1', name: 'Ms. Kavita Sharma', email: 'kavita.sharma@example.com' } },
      { name: 'Science', teacherId: { _id: 'teacher-2', name: 'Mr. Arjun Patel', email: 'arjun.patel@example.com' } },
    ],
    timetable: [
      {
        day: 'Monday',
        periods: [
          { time: '09:00 - 09:45', subject: 'Mathematics', teacherId: { _id: 'teacher-1', name: 'Ms. Kavita Sharma' } },
          { time: '09:45 - 10:30', subject: 'Science', teacherId: { _id: 'teacher-2', name: 'Mr. Arjun Patel' } },
        ],
      },
    ],
    syllabus: '',
    holidayHomework: '',
    announcements: [
      {
        title: 'Math Quiz',
        content: 'Prepare for the math quiz next Monday.',
        date: new Date().toISOString(),
        author: { _id: 'teacher-1', name: 'Ms. Kavita Sharma' },
      },
    ],
  },
  {
    _id: 'class-8b',
    className: 'Class 8 - B',
    classNumber: 8,
    section: 'B',
    classTeacher: {
      _id: 'teacher-2',
      name: 'Mr. Arjun Patel',
      email: 'arjun.patel@example.com',
      subject: 'Science',
      photo: '',
    },
    students: [],
    subjects: [],
    timetable: [],
    syllabus: '',
    holidayHomework: '',
    announcements: [],
  },
];

export const dummyAdmissions = [
  {
    _id: 'admission-1',
    studentName: 'Nisha Verma',
    parentName: 'Sunil Verma',
    phone: '9876543210',
    email: 'nisha.parents@example.com',
    address: '123 School Lane',
    previousSchool: 'Green Valley School',
    classApplyingFor: 'Class 5',
    status: 'pending',
    createdAt: new Date().toISOString(),
  },
];

export const dummyHistoryTimeline = dummyHistory;

