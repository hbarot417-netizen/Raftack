export type UserRole = 'admin' | 'client' | 'candidate';

export interface UserProfile {
  uid: string;
  name: string;
  email: string;
  role: UserRole;
  createdAt: string;
}

export interface HireTalentLead {
  id?: string;
  companyName: string;
  industry: string;
  website: string;
  companySize: string;
  location: string;
  contactName: string;
  designation: string;
  email: string;
  phone: string;
  jobTitle: string;
  positionsCount: number;
  employmentType: string;
  experience: string;
  salaryRange: string;
  urgency: string;
  status: 'new' | 'contacted' | 'qualified' | 'closed';
  createdAt: string;
}

export interface JobSeeker {
  id?: string;
  fullName: string;
  email: string;
  phone: string;
  location: string;
  jobTitle: string;
  experience: string;
  skills: string[];
  resumeUrl: string;
  linkedinUrl: string;
  status: 'new' | 'reviewed' | 'interviewing' | 'placed' | 'rejected';
  createdAt: string;
}

export interface Booking {
  id?: string;
  userId: string;
  service: string;
  duration: number;
  dateTime: string;
  status: 'pending' | 'confirmed' | 'cancelled' | 'completed';
  notes?: string;
  createdAt: string;
}

export interface Service {
  id?: string;
  title: string;
  description: string;
  icon: string;
  active: boolean;
  order: number;
}
