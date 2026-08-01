/**
 * data/caretakerMockData.js — Caretaker Experience Mock Data
 *
 * Includes: caregiver profile, linked seniors, alerts, safe zones.
 * Designed to match planned Supabase table schemas.
 */

export const MOCK_CAREGIVER = {
  id: 'caregiver_sarah',
  name: 'Sarah',
  fullName: 'Sarah Vance',
  relationship: 'Daughter & Primary Caregiver',
  phone: '+1 (555) 019-2831',
  email: 'sarah.vance@wearcare.io',
  avatar: null,
  canSeeLocation: true,
  notifyOnSOS: true,
  notifyOnDeviation: true,
  notifyOnMissedMed: true,
  notifyOnLowBattery: true,
};

export const MOCK_LINKED_SENIORS = [
  {
    id: 'senior_eleanor',
    name: 'Eleanor',
    fullName: 'Eleanor Vance',
    age: 78,
    relationship: 'Mother',
    avatar: null,
    status: 'safe',                  // 'safe' | 'warning' | 'sos'
    activity: 'At Home',
    deviceConnected: true,
    batteryLevel: 84,
    lastSeen: '2 min ago',
    address: '420 Elm Street, Greenwood',
  },
];

export const MOCK_ALERTS = [
  {
    id: 'alert_1',
    type: 'missed_medication',
    title: 'Missed Morning Medication',
    description: 'Eleanor has not taken Lisinopril 10mg scheduled for 8:00 AM.',
    priority: 'high',
    seniorId: 'senior_eleanor',
    timestamp: '2025-07-31T08:45:00Z',
    isResolved: false,
    resolvedAt: null,
    resolvedBy: null,
  },
  {
    id: 'alert_2',
    type: 'low_battery',
    title: 'Low Device Battery',
    description: 'WearCare watch battery is at 18%. Please remind Eleanor to charge it.',
    priority: 'normal',
    seniorId: 'senior_eleanor',
    timestamp: '2025-07-31T10:20:00Z',
    isResolved: false,
    resolvedAt: null,
    resolvedBy: null,
  },
  {
    id: 'alert_3',
    type: 'sos',
    title: 'SOS Activated',
    description: 'Eleanor pressed the SOS button. She may need immediate assistance.',
    priority: 'critical',
    seniorId: 'senior_eleanor',
    timestamp: '2025-07-30T14:30:00Z',
    isResolved: true,
    resolvedAt: '2025-07-30T14:38:00Z',
    resolvedBy: 'caregiver_sarah',
  },
  {
    id: 'alert_4',
    type: 'out_of_zone',
    title: 'Left Safe Zone',
    description: 'Eleanor has left the Greenwood Safe Zone perimeter.',
    priority: 'high',
    seniorId: 'senior_eleanor',
    timestamp: '2025-07-30T11:05:00Z',
    isResolved: true,
    resolvedAt: '2025-07-30T11:40:00Z',
    resolvedBy: 'caregiver_sarah',
  },
  {
    id: 'alert_5',
    type: 'abnormal_heart_rate',
    title: 'Elevated Heart Rate',
    description: 'Heart rate recorded at 112 bpm for 5 consecutive minutes.',
    priority: 'high',
    seniorId: 'senior_eleanor',
    timestamp: '2025-07-29T09:15:00Z',
    isResolved: true,
    resolvedAt: '2025-07-29T09:30:00Z',
    resolvedBy: 'caregiver_sarah',
  },
];

export const MOCK_SAFE_ZONES = [
  {
    id: 'zone_1',
    name: 'Home',
    type: 'home',
    address: '420 Elm Street, Greenwood',
    latitude: 37.7749,
    longitude: -122.4194,
    radiusMeters: 300,
    isActive: true,
    createdAt: '2025-01-01T00:00:00Z',
  },
  {
    id: 'zone_2',
    name: 'Greenwood Health Clinic',
    type: 'hospital',
    address: '850 Health Way, Greenwood',
    latitude: 37.779,
    longitude: -122.415,
    radiusMeters: 200,
    isActive: true,
    createdAt: '2025-01-15T00:00:00Z',
  },
  {
    id: 'zone_3',
    name: "Sarah's House",
    type: 'family',
    address: '124 Oak Lane, Greenwood',
    latitude: 37.781,
    longitude: -122.412,
    radiusMeters: 150,
    isActive: true,
    createdAt: '2025-02-01T00:00:00Z',
  },
];
