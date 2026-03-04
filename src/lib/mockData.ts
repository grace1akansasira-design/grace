// Mock data for the Kabale Preparatory School Timetable Management System

export interface Teacher {
  id: string;
  name: string;
  email: string;
  class: string;
  phone: string;
  subjects: string[];
  status: 'active' | 'on-leave' | 'inactive';
}

export interface Subject {
  id: string;
  code: string;
  name: string;
  class: string;
  periodsPerWeek: number;
  teacher: string;
  pupils: number;
  term: string;
}

export interface Room {
  id: string;
  name: string;
  building: string;
  capacity: number;
  type: 'classroom' | 'lab' | 'library' | 'hall';
  facilities: string[];
  status: 'available' | 'maintenance' | 'occupied';
}

export interface TimeSlot {
  id: string;
  day: string;
  startTime: string;
  endTime: string;
  subject: string;
  teacher: string;
  room: string;
  type: 'lesson' | 'practical' | 'games';
}

export interface Pupil {
  id: string;
  name: string;
  email: string;
  pupilId: string;
  class: string;
  age: number;
  subjects: string[];
  status: 'active' | 'suspended' | 'transferred';
}

export const teachers: Teacher[] = [
  {
    id: '1',
    name: 'Mrs. Sarah Tumusiime',
    email: 's.tumusiime@kps.ac.ug',
    class: 'Primary 6',
    phone: '+256 700 123 456',
    subjects: ['Mathematics', 'Science'],
    status: 'active',
  },
  {
    id: '2',
    name: 'Mr. James Mugisha',
    email: 'j.mugisha@kps.ac.ug',
    class: 'Primary 5',
    phone: '+256 700 234 567',
    subjects: ['English', 'Social Studies'],
    status: 'active',
  },
  {
    id: '3',
    name: 'Mrs. Emily Namutebi',
    email: 'e.namutebi@kps.ac.ug',
    class: 'Primary 4',
    phone: '+256 700 345 678',
    subjects: ['English', 'Reading'],
    status: 'on-leave',
  },
  {
    id: '4',
    name: 'Mr. Michael Kato',
    email: 'm.kato@kps.ac.ug',
    class: 'Primary 7',
    phone: '+256 700 456 789',
    subjects: ['Mathematics', 'Science'],
    status: 'active',
  },
  {
    id: '5',
    name: 'Mrs. Grace Auma',
    email: 'g.auma@kps.ac.ug',
    class: 'Primary 3',
    phone: '+256 700 567 890',
    subjects: ['Reading', 'Writing'],
    status: 'active',
  },
];

export const subjects: Subject[] = [
  {
    id: '1',
    code: 'MATH',
    name: 'Mathematics',
    class: 'Primary 6',
    periodsPerWeek: 6,
    teacher: 'Mrs. Sarah Tumusiime',
    pupils: 45,
    term: 'Term 1 2025',
  },
  {
    id: '2',
    code: 'ENG',
    name: 'English Language',
    class: 'Primary 5',
    periodsPerWeek: 6,
    teacher: 'Mr. James Mugisha',
    pupils: 42,
    term: 'Term 1 2025',
  },
  {
    id: '3',
    code: 'SCI',
    name: 'Science',
    class: 'Primary 6',
    periodsPerWeek: 5,
    teacher: 'Mrs. Sarah Tumusiime',
    pupils: 45,
    term: 'Term 1 2025',
  },
  {
    id: '4',
    code: 'SST',
    name: 'Social Studies',
    class: 'Primary 5',
    periodsPerWeek: 5,
    teacher: 'Mr. James Mugisha',
    pupils: 42,
    term: 'Term 1 2025',
  },
  {
    id: '5',
    code: 'READ',
    name: 'Reading',
    class: 'Primary 3',
    periodsPerWeek: 4,
    teacher: 'Mrs. Grace Auma',
    pupils: 38,
    term: 'Term 1 2025',
  },
  {
    id: '6',
    code: 'WRIT',
    name: 'Writing',
    class: 'Primary 3',
    periodsPerWeek: 4,
    teacher: 'Mrs. Grace Auma',
    pupils: 38,
    term: 'Term 1 2025',
  },
];

export const rooms: Room[] = [
  {
    id: '1',
    name: 'P6A Classroom',
    building: 'Main Block',
    capacity: 50,
    type: 'classroom',
    facilities: ['Chalkboard', 'Desks', 'Charts'],
    status: 'available',
  },
  {
    id: '2',
    name: 'P5A Classroom',
    building: 'Main Block',
    capacity: 45,
    type: 'classroom',
    facilities: ['Chalkboard', 'Desks', 'Charts'],
    status: 'available',
  },
  {
    id: '3',
    name: 'Science Lab',
    building: 'Science Block',
    capacity: 30,
    type: 'lab',
    facilities: ['Lab Equipment', 'First Aid Kit', 'Water Supply'],
    status: 'available',
  },
  {
    id: '4',
    name: 'Computer Lab',
    building: 'Science Block',
    capacity: 25,
    type: 'lab',
    facilities: ['Computers', 'Projector', 'AC'],
    status: 'maintenance',
  },
  {
    id: '5',
    name: 'Library',
    building: 'Admin Block',
    capacity: 60,
    type: 'library',
    facilities: ['Books', 'Reading Tables', 'Quiet Zone'],
    status: 'available',
  },
  {
    id: '6',
    name: 'Assembly Hall',
    building: 'Admin Block',
    capacity: 300,
    type: 'hall',
    facilities: ['Stage', 'Microphone', 'Chairs'],
    status: 'available',
  },
];

export const timeSlots: TimeSlot[] = [
  {
    id: '1',
    day: 'Monday',
    startTime: '08:00',
    endTime: '08:40',
    subject: 'Mathematics',
    teacher: 'Mrs. Sarah Tumusiime',
    room: 'P6A Classroom',
    type: 'lesson',
  },
  {
    id: '2',
    day: 'Monday',
    startTime: '08:45',
    endTime: '09:25',
    subject: 'English',
    teacher: 'Mr. James Mugisha',
    room: 'P5A Classroom',
    type: 'lesson',
  },
  {
    id: '3',
    day: 'Monday',
    startTime: '10:00',
    endTime: '10:40',
    subject: 'Science',
    teacher: 'Mrs. Sarah Tumusiime',
    room: 'Science Lab',
    type: 'practical',
  },
  {
    id: '4',
    day: 'Tuesday',
    startTime: '08:00',
    endTime: '08:40',
    subject: 'Social Studies',
    teacher: 'Mr. James Mugisha',
    room: 'P5A Classroom',
    type: 'lesson',
  },
  {
    id: '5',
    day: 'Tuesday',
    startTime: '08:45',
    endTime: '09:25',
    subject: 'Reading',
    teacher: 'Mrs. Grace Auma',
    room: 'Library',
    type: 'lesson',
  },
  {
    id: '6',
    day: 'Wednesday',
    startTime: '08:00',
    endTime: '08:40',
    subject: 'Mathematics',
    teacher: 'Mr. Michael Kato',
    room: 'P6A Classroom',
    type: 'lesson',
  },
  {
    id: '7',
    day: 'Wednesday',
    startTime: '14:00',
    endTime: '15:30',
    subject: 'Games',
    teacher: 'Mr. James Mugisha',
    room: 'Assembly Hall',
    type: 'games',
  },
  {
    id: '8',
    day: 'Thursday',
    startTime: '08:00',
    endTime: '08:40',
    subject: 'Writing',
    teacher: 'Mrs. Grace Auma',
    room: 'P3A Classroom',
    type: 'lesson',
  },
  {
    id: '9',
    day: 'Thursday',
    startTime: '10:00',
    endTime: '10:40',
    subject: 'Science',
    teacher: 'Mrs. Sarah Tumusiime',
    room: 'Science Lab',
    type: 'practical',
  },
  {
    id: '10',
    day: 'Friday',
    startTime: '08:00',
    endTime: '08:40',
    subject: 'Reading',
    teacher: 'Mrs. Grace Auma',
    room: 'Library',
    type: 'lesson',
  },
];

export const pupils: Pupil[] = [
  {
    id: '1',
    name: 'John Mugisha',
    email: 'parent.mugisha@gmail.com',
    pupilId: 'KPS2024001',
    class: 'Primary 6',
    age: 11,
    subjects: ['Mathematics', 'Science', 'English', 'Social Studies'],
    status: 'active',
  },
  {
    id: '2',
    name: 'Faith Nakirya',
    email: 'parent.nakirya@gmail.com',
    pupilId: 'KPS2024002',
    class: 'Primary 5',
    age: 10,
    subjects: ['Mathematics', 'English', 'Science', 'Social Studies'],
    status: 'active',
  },
  {
    id: '3',
    name: 'Peter Otieno',
    email: 'parent.otieno@gmail.com',
    pupilId: 'KPS2023015',
    class: 'Primary 4',
    age: 9,
    subjects: ['Mathematics', 'English', 'Reading', 'Writing'],
    status: 'active',
  },
  {
    id: '4',
    name: 'Alice Namubiru',
    email: 'parent.namubiru@gmail.com',
    pupilId: 'KPS2024010',
    class: 'Primary 3',
    age: 8,
    subjects: ['Reading', 'Writing', 'Mathematics', 'English'],
    status: 'active',
  },
  {
    id: '5',
    name: 'David Ssempala',
    email: 'parent.ssempala@gmail.com',
    pupilId: 'KPS2022008',
    class: 'Primary 7',
    age: 12,
    subjects: ['Mathematics', 'Science', 'English', 'Social Studies'],
    status: 'active',
  },
];

export const dashboardStats = {
  totalPupils: 450,
  totalTeachers: 25,
  totalSubjects: 12,
  totalRooms: 18,
  activeClasses: 14,
  conflictsDetected: 2,
};

export const recentActivities: { id: number; action: string; details: string; time: string; type: 'success' | 'warning' | 'info' }[] = [
  { id: 1, action: 'New subject added', details: 'Computer Studies for P6', time: '2 hours ago', type: 'success' },
  { id: 2, action: 'Conflict detected', details: 'P6A Classroom double booked on Monday 10:00', time: '3 hours ago', type: 'warning' },
  { id: 3, action: 'Teacher updated', details: 'Mrs. Namutebi marked as on-leave', time: '5 hours ago', type: 'info' },
  { id: 4, action: 'Room maintenance', details: 'Computer Lab under maintenance', time: '1 day ago', type: 'warning' },
  { id: 5, action: 'Timetable published', details: 'Term 1 2025 timetable', time: '2 days ago', type: 'success' },
];

// Legacy exports for backward compatibility during migration
export const lecturers = teachers;
export const courses = subjects;
export const students = pupils;
