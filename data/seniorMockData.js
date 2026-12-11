/**
 * data/seniorMockData.js — Senior Experience Mock Data
 *
 * Prepared for future replacement by Supabase / API calls.
 */

export const MOCK_SENIOR = {
  name: 'Kamala',
  fullName: 'Kamala Sharma',
  age: 78,
  bloodType: 'O+',
  address: 'Lotus Heights, Andheri West',
  phone: '+1 (555) 014-9921',
  medicalNotes: 'Mild hypertension. Wears WearCare ESP32 Companion Watch.',
};

export const MOCK_SAFE_ZONE = {
  name: 'Andheri West Safe Zone',
  status: 'inside', // 'inside' | 'outside'
  address: 'Lotus Heights, Andheri West',
  radiusMeters: 500,
  accuracy: 'High (±4m)',
  lastUpdated: '20 sec ago',
  caregiverCanSee: true,
};

export const MOCK_JOURNEY_STEPS = [
  {
    id: 'connect_watch',
    title: 'Connect WearCare Watch',
    subtitle: 'Tap to link your wearable for continuous health & safety monitoring',
    time: '8:00 AM',
    actionLabel: 'Connect Now',
    icon: 'watch',
    type: 'device',
    progressKey: 'watch',
  },
  {
    id: 'med_morning',
    title: 'Take Morning Medication',
    subtitle: 'Lisinopril 10mg • 1 tablet with a full glass of water',
    time: '9:00 AM',
    actionLabel: 'Mark Taken',
    icon: 'medkit',
    type: 'medication',
    progressKey: 'medication',
  },
  {
    id: 'appt_clinic',
    title: 'Leave for Cardiology Appt',
    subtitle: 'Dr. Anil Mehta • Lokhandwala Health Clinic',
    time: '2:15 PM',
    actionLabel: 'Start Journey',
    icon: 'navigate',
    type: 'appointment',
    progressKey: 'appointment',
  },
  {
    id: 'return_home',
    title: 'Return Home Safely',
    subtitle: 'Head back to Lotus Heights • ETA 12 min walking',
    time: '4:00 PM',
    actionLabel: 'Guide Me Home',
    icon: 'home',
    type: 'home',
    progressKey: 'home',
  },
  {
    id: 'day_complete',
    title: 'All Caught Up for Today',
    subtitle: 'Great job! Your watch is connected and Priya is informed.',
    time: 'Evening',
    actionLabel: 'Charge Watch',
    icon: 'checkmark-circle',
    type: 'complete',
    progressKey: 'complete',
  },
];

export const MOCK_PROGRESS_ITEMS = [
  { id: 'watch', label: 'Watch Connected', completed: false },
  { id: 'medication', label: 'Medication Taken', completed: false },
  { id: 'appointment', label: 'Clinic Appointment', completed: false },
  { id: 'home', label: 'Returned Home', completed: false },
];
