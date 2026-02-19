export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  major: string;
  program: string;
  gpa: number;
  year: string;
  studentId: string;
}

export interface ClassSchedule {
  id: string;
  name: string;
  code: string;
  time: string;
  location: string;
  professor: string;
  color: string;
}

export interface Grade {
  id: string;
  className: string;
  assignment: string;
  grade: string;
  score: number;
  maxScore: number;
  type: 'quiz' | 'homework' | 'exam' | 'project';
}

export interface StudyGroup {
  id: string;
  name: string;
  className: string;
  members: number;
  online: number;
  avatar: string;
}

export interface ParkingLot {
  id: string;
  name: string;
  type: 'student' | 'faculty' | 'handicap' | 'restricted';
  available: number;
  total: number;
  latitude: number;
  longitude: number;
}

export interface BusRoute {
  id: string;
  name: string;
  color: string;
  stops: string[];
  currentLocation: {
    latitude: number;
    longitude: number;
  };
}

export interface PDFDocument {
  id: string;
  name: string;
  className: string;
  uploadedAt: string;
  pages: number;
}

export interface Flashcard {
  id: string;
  front: string;
  back: string;
  className: string;
  mastered: boolean;
}

export interface CampusEvent {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  category: 'sports' | 'academic' | 'social' | 'career';
  image?: string;
}

export interface NewsItem {
  id: string;
  title: string;
  summary: string;
  date: string;
  category: string;
  image?: string;
}

export interface ChatMessage {
  id: string;
  senderId: string;
  senderName: string;
  message: string;
  timestamp: string;
  avatar?: string;
}

export interface ResumeData {
  personalInfo: {
    name: string;
    email: string;
    phone: string;
    location: string;
    linkedin?: string;
  };
  education: {
    school: string;
    degree: string;
    major: string;
    gpa: string;
    graduationDate: string;
  }[];
  experience: {
    company: string;
    position: string;
    startDate: string;
    endDate: string;
    description: string[];
  }[];
  skills: string[];
}
