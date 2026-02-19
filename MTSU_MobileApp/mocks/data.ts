import { User, ClassSchedule, Grade, StudyGroup, ParkingLot, BusRoute, PDFDocument, Flashcard, CampusEvent, NewsItem } from '@/types';

export const mockUser: User = {
  id: '1',
  name: 'Jordan Mitchell',
  email: 'jm4k@mtmail.mtsu.edu',
  avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
  major: 'Computer Science',
  program: 'Bachelor of Science',
  gpa: 3.78,
  year: 'Junior',
  studentId: 'M01234567',
};

export const mockSchedule: ClassSchedule[] = [
  {
    id: '1',
    name: 'Data Structures',
    code: 'CSCI 2170',
    time: '9:00 AM - 10:15 AM',
    location: 'KOM 324',
    professor: 'Dr. Sarah Chen',
    color: '#0066CC',
  },
  {
    id: '2',
    name: 'Calculus III',
    code: 'MATH 2530',
    time: '11:00 AM - 12:15 PM',
    location: 'KOM 212',
    professor: 'Dr. Michael Ross',
    color: '#10B981',
  },
  {
    id: '3',
    name: 'Technical Writing',
    code: 'ENGL 2020',
    time: '2:00 PM - 3:15 PM',
    location: 'PH 214',
    professor: 'Prof. Lisa Taylor',
    color: '#F59E0B',
  },
];

export const mockGrades: Grade[] = [
  { id: '1', className: 'CSCI 2170', assignment: 'Quiz 3', grade: 'A', score: 92, maxScore: 100, type: 'quiz' },
  { id: '2', className: 'MATH 2530', assignment: 'Homework 5', grade: 'A-', score: 88, maxScore: 100, type: 'homework' },
  { id: '3', className: 'ENGL 2020', assignment: 'Essay Draft', grade: 'B+', score: 87, maxScore: 100, type: 'project' },
];

export const mockStudyGroups: StudyGroup[] = [
  { id: '1', name: 'CSCI Study Squad', className: 'Data Structures', members: 8, online: 3, avatar: '📚' },
  { id: '2', name: 'Calc Warriors', className: 'Calculus III', members: 5, online: 2, avatar: '🧮' },
  { id: '3', name: 'Writing Workshop', className: 'Technical Writing', members: 4, online: 1, avatar: '✍️' },
];

export const mockParkingLots: ParkingLot[] = [
  { id: '1', name: 'Greenland Lot', type: 'student', available: 145, total: 500, latitude: 35.8497, longitude: -86.3680 },
  { id: '2', name: 'Rutherford Lot', type: 'student', available: 78, total: 300, latitude: 35.8510, longitude: -86.3695 },
  { id: '3', name: 'Bragg Lot', type: 'student', available: 23, total: 200, latitude: 35.8485, longitude: -86.3665 },
  { id: '4', name: 'Honors Lot', type: 'faculty', available: 12, total: 50, latitude: 35.8502, longitude: -86.3672 },
  { id: '5', name: 'Davis Science Lot', type: 'faculty', available: 8, total: 75, latitude: 35.8515, longitude: -86.3688 },
  { id: '6', name: 'Library Accessible', type: 'handicap', available: 5, total: 15, latitude: 35.8495, longitude: -86.3678 },
];

export const mockBusRoutes: BusRoute[] = [
  {
    id: '1',
    name: 'Red Route',
    color: '#EF4444',
    stops: ['Student Union', 'KOM Building', 'Library', 'Recreation Center'],
    currentLocation: { latitude: 35.8500, longitude: -86.3682 },
  },
  {
    id: '2',
    name: 'Blue Route',
    color: '#3B82F6',
    stops: ['Greenland Lot', 'Mass Comm', 'Student Union', 'Peck Hall'],
    currentLocation: { latitude: 35.8492, longitude: -86.3675 },
  },
  {
    id: '3',
    name: 'Green Route',
    color: '#22C55E',
    stops: ['Rutherford Lot', 'Recreation Center', 'Health Services', 'Library'],
    currentLocation: { latitude: 35.8508, longitude: -86.3690 },
  },
];

export const mockPDFs: PDFDocument[] = [
  { id: '1', name: 'Binary Trees Notes.pdf', className: 'CSCI 2170', uploadedAt: '2 days ago', pages: 12 },
  { id: '2', name: 'Integration Formulas.pdf', className: 'MATH 2530', uploadedAt: '1 week ago', pages: 8 },
  { id: '3', name: 'APA Style Guide.pdf', className: 'ENGL 2020', uploadedAt: '3 days ago', pages: 24 },
];

export const mockFlashcards: Flashcard[] = [
  { id: '1', front: 'What is the time complexity of binary search?', back: 'O(log n)', className: 'CSCI 2170', mastered: false },
  { id: '2', front: 'What is a balanced BST?', back: 'A binary search tree where the height difference between left and right subtrees is at most 1', className: 'CSCI 2170', mastered: true },
  { id: '3', front: 'Derivative of sin(x)', back: 'cos(x)', className: 'MATH 2530', mastered: false },
];

export const mockEvents: CampusEvent[] = [
  { id: '1', title: 'Blue Raiders vs. WKU', date: 'Feb 8', time: '7:00 PM', location: 'Floyd Stadium', category: 'sports', image: 'https://images.unsplash.com/photo-1461896836934- voices-of-football?w=400' },
  { id: '2', title: 'Career Fair 2026', date: 'Feb 15', time: '10:00 AM', location: 'Student Union Ballroom', category: 'career', image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=400' },
  { id: '3', title: 'Research Symposium', date: 'Feb 20', time: '9:00 AM', location: 'Science Building', category: 'academic', image: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=400' },
  { id: '4', title: 'Spring Concert', date: 'Mar 1', time: '8:00 PM', location: 'Tucker Theatre', category: 'social', image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400' },
];

export const mockNews: NewsItem[] = [
  { id: '1', title: 'MTSU Ranked Top 50 for Computer Science', summary: 'Middle Tennessee State University has been recognized as one of the top institutions for computer science education in the Southeast.', date: 'Today', category: 'Academic', image: 'https://images.unsplash.com/photo-1562774053-701939374585?w=400' },
  { id: '2', title: 'New Student Recreation Center Opening', summary: 'The newly renovated recreation center will open its doors next month with state-of-the-art facilities.', date: 'Yesterday', category: 'Campus', image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400' },
  { id: '3', title: 'Spring Registration Now Open', summary: 'Students can now register for Spring 2026 courses through PipelineMT.', date: '2 days ago', category: 'Academic', image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=400' },
];

export const weatherData = {
  temp: 52,
  condition: 'Partly Cloudy',
  high: 58,
  low: 42,
  icon: '⛅',
};

export const campusAlerts = [
  { id: '1', message: 'Library hours extended until midnight during finals week', type: 'info' as const },
  { id: '2', message: 'Parking lot B closed for maintenance Feb 5-7', type: 'warning' as const },
];
