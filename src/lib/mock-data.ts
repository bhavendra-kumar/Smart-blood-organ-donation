export type BloodGroup = 'A+' | 'A-' | 'B+' | 'B-' | 'AB+' | 'AB-' | 'O+' | 'O-';
export type RequestPriority = 'Critical' | 'Urgent' | 'Normal';
export type RequestStatus = 'Active' | 'Completed' | 'Expired' | 'Cancelled';
export type DonorResponseStatus = 'Waiting' | 'Accepted' | 'Declined';
export type AppointmentStatus = 'Scheduled' | 'Confirmed' | 'Arrived' | 'Completed' | 'Cancelled' | 'No Show';
export type BloodComponent = 'Whole Blood' | 'Red Blood Cells' | 'Platelets' | 'Plasma';
export type InventoryStatus = 'Healthy' | 'Low' | 'Critical';

export interface Hospital {
  id: string;
  name: string;
  registrationNumber: string;
  isVerified: boolean;
  location: string;
  address: string;
  phone: string;
  email: string;
  contactPerson: string;
}

export interface DonorMatch {
  id: string;
  name: string;
  bloodGroup: BloodGroup;
  distanceKm: number;
  matchScore: number;
  compatibilityScore: number;
  distanceScore: number;
  availabilityScore: number;
  eligibilityScore: number;
  isAvailable: boolean;
  lastDonationDaysAgo: number;
  responseRatePercent: number;
  status: DonorResponseStatus;
}

export interface BloodRequest {
  id: string;
  bloodGroup: BloodGroup;
  component: BloodComponent;
  unitsRequired: number;
  priority: RequestPriority;
  patientId: string;
  patientName: string;
  department: string;
  reason: string;
  requiredByDate: string;
  requiredByTime: string;
  createdAt: string;
  status: RequestStatus;
  compatibleDonorsFound: number;
  donorsNotified: number;
  donorsAccepted: number;
  matches: DonorMatch[];
}

export interface Appointment {
  id: string;
  donorId: string;
  donorName: string;
  bloodGroup: BloodGroup;
  date: string;
  time: string;
  room: string;
  status: AppointmentStatus;
  requestId?: string;
  type: string;
}

export interface BloodInventoryItem {
  id: string;
  bloodGroup: BloodGroup;
  units: number;
  status: InventoryStatus;
  expiringSoonUnits: number;
}

export interface DonationRecord {
  id: string;
  donorName: string;
  bloodGroup: BloodGroup;
  hospitalName: string;
  units: number;
  date: string;
  status: string;
}

export interface HospitalNotification {
  id: string;
  message: string;
  timestamp: string;
  isRead: boolean;
  type: 'info' | 'success' | 'warning' | 'error';
}

// MOCK DATA

export const currentHospital: Hospital = {
  id: 'HSP-2048',
  name: 'Apollo Hospital',
  registrationNumber: 'REG-883921',
  isVerified: true,
  location: 'Chennai, Tamil Nadu',
  address: '21 Greams Lane, Off Greams Road',
  phone: '+91 44 2829 3333',
  email: 'contact@apollohospitals.com',
  contactPerson: 'Dr. Sarah Connor'
};

export const mockDonors: DonorMatch[] = [
  {
    id: 'D-101',
    name: 'Rahul Kumar',
    bloodGroup: 'O+',
    distanceKm: 2.4,
    matchScore: 96,
    compatibilityScore: 100,
    distanceScore: 92,
    availabilityScore: 100,
    eligibilityScore: 95,
    isAvailable: true,
    lastDonationDaysAgo: 92,
    responseRatePercent: 88,
    status: 'Accepted'
  },
  {
    id: 'D-102',
    name: 'Priya Sharma',
    bloodGroup: 'O+',
    distanceKm: 5.1,
    matchScore: 89,
    compatibilityScore: 100,
    distanceScore: 78,
    availabilityScore: 100,
    eligibilityScore: 90,
    isAvailable: true,
    lastDonationDaysAgo: 145,
    responseRatePercent: 95,
    status: 'Accepted'
  },
  {
    id: 'D-103',
    name: 'Arun Kumar',
    bloodGroup: 'O+',
    distanceKm: 3.8,
    matchScore: 84,
    compatibilityScore: 100,
    distanceScore: 85,
    availabilityScore: 80,
    eligibilityScore: 80,
    isAvailable: true,
    lastDonationDaysAgo: 210,
    responseRatePercent: 75,
    status: 'Waiting'
  },
  {
    id: 'D-104',
    name: 'Kiran Patel',
    bloodGroup: 'O+',
    distanceKm: 1.2,
    matchScore: 98,
    compatibilityScore: 100,
    distanceScore: 98,
    availabilityScore: 100,
    eligibilityScore: 100,
    isAvailable: false,
    lastDonationDaysAgo: 45,
    responseRatePercent: 92,
    status: 'Declined'
  }
];

export const mockRequests: BloodRequest[] = [
  {
    id: 'BR-1024',
    bloodGroup: 'O+',
    component: 'Whole Blood',
    unitsRequired: 4,
    priority: 'Critical',
    patientId: 'PT-9921',
    patientName: 'Emergency Case 1',
    department: 'Emergency ER',
    reason: 'Accident trauma',
    requiredByDate: '2026-08-08',
    requiredByTime: '18:00',
    createdAt: new Date(Date.now() - 14 * 60000).toISOString(), // 14 mins ago
    status: 'Active',
    compatibleDonorsFound: 18,
    donorsNotified: 7,
    donorsAccepted: 3,
    matches: mockDonors
  },
  {
    id: 'BR-1023',
    bloodGroup: 'A-',
    component: 'Red Blood Cells',
    unitsRequired: 2,
    priority: 'Urgent',
    patientId: 'PT-8832',
    patientName: 'Anitha V.',
    department: 'Surgery',
    reason: 'Scheduled surgery complication',
    requiredByDate: '2026-08-08',
    requiredByTime: '20:00',
    createdAt: new Date(Date.now() - 120 * 60000).toISOString(),
    status: 'Active',
    compatibleDonorsFound: 5,
    donorsNotified: 5,
    donorsAccepted: 1,
    matches: []
  },
  {
    id: 'BR-1022',
    bloodGroup: 'B+',
    component: 'Platelets',
    unitsRequired: 1,
    priority: 'Normal',
    patientId: 'PT-7711',
    patientName: 'Karthik',
    department: 'Oncology',
    reason: 'Cancer treatment',
    requiredByDate: '2026-08-09',
    requiredByTime: '10:00',
    createdAt: new Date(Date.now() - 24 * 60 * 60000).toISOString(),
    status: 'Completed',
    compatibleDonorsFound: 12,
    donorsNotified: 3,
    donorsAccepted: 1,
    matches: []
  }
];

export const mockAppointments: Appointment[] = [
  {
    id: 'APT-501',
    donorId: 'D-101',
    donorName: 'Rahul Kumar',
    bloodGroup: 'O+',
    date: '2026-08-08',
    time: '09:30 AM',
    room: 'Room 204',
    status: 'Scheduled',
    requestId: 'BR-1024',
    type: 'Blood Donation'
  },
  {
    id: 'APT-502',
    donorId: 'D-205',
    donorName: 'Sneha Patel',
    bloodGroup: 'B+',
    date: '2026-08-08',
    time: '11:00 AM',
    room: 'Room 201',
    status: 'Confirmed',
    type: 'Blood Donation'
  },
  {
    id: 'APT-503',
    donorId: 'D-308',
    donorName: 'Vikas Singh',
    bloodGroup: 'A-',
    date: '2026-08-08',
    time: '08:15 AM',
    room: 'Room 205',
    status: 'Completed',
    type: 'Platelet Donation'
  }
];

export const mockInventory: BloodInventoryItem[] = [
  { id: 'INV-1', bloodGroup: 'A+', units: 24, status: 'Healthy', expiringSoonUnits: 2 },
  { id: 'INV-2', bloodGroup: 'A-', units: 4, status: 'Low', expiringSoonUnits: 0 },
  { id: 'INV-3', bloodGroup: 'B+', units: 18, status: 'Healthy', expiringSoonUnits: 1 },
  { id: 'INV-4', bloodGroup: 'B-', units: 2, status: 'Critical', expiringSoonUnits: 0 },
  { id: 'INV-5', bloodGroup: 'O+', units: 8, status: 'Low', expiringSoonUnits: 0 },
  { id: 'INV-6', bloodGroup: 'O-', units: 1, status: 'Critical', expiringSoonUnits: 0 },
  { id: 'INV-7', bloodGroup: 'AB+', units: 12, status: 'Healthy', expiringSoonUnits: 4 },
  { id: 'INV-8', bloodGroup: 'AB-', units: 3, status: 'Low', expiringSoonUnits: 0 },
];

export const mockDonationRecords: DonationRecord[] = [
  {
    id: 'DN-2048',
    donorName: 'Vikas Singh',
    bloodGroup: 'A-',
    hospitalName: 'Apollo Hospital',
    units: 1,
    date: '2026-08-08',
    status: 'Completed'
  },
  {
    id: 'DN-2047',
    donorName: 'Anita Desai',
    bloodGroup: 'B+',
    hospitalName: 'Apollo Hospital',
    units: 1,
    date: '2026-08-07',
    status: 'Completed'
  },
  {
    id: 'DN-2046',
    donorName: 'John Doe',
    bloodGroup: 'O+',
    hospitalName: 'Apollo Hospital',
    units: 2,
    date: '2026-08-05',
    status: 'Completed'
  }
];

export const mockNotifications: HospitalNotification[] = [
  {
    id: 'NOT-1',
    message: 'Rahul Kumar accepted Request #BR-1024.',
    timestamp: new Date(Date.now() - 5 * 60000).toISOString(),
    isRead: false,
    type: 'success'
  },
  {
    id: 'NOT-2',
    message: 'Appointment confirmed for 11:30 AM with Sneha Patel.',
    timestamp: new Date(Date.now() - 45 * 60000).toISOString(),
    isRead: false,
    type: 'info'
  },
  {
    id: 'NOT-3',
    message: 'Critical request #BR-1024 has 2 hours remaining.',
    timestamp: new Date(Date.now() - 60 * 60000).toISOString(),
    isRead: true,
    type: 'warning'
  },
  {
    id: 'NOT-4',
    message: 'Donation completed successfully for Vikas Singh.',
    timestamp: new Date(Date.now() - 120 * 60000).toISOString(),
    isRead: true,
    type: 'success'
  },
  {
    id: 'NOT-5',
    message: 'O- inventory has reached critical level (1 unit left).',
    timestamp: new Date(Date.now() - 240 * 60000).toISOString(),
    isRead: true,
    type: 'error'
  }
];
