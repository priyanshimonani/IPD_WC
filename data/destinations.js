/**
 * data/destinations.js — Saved Destinations Mock Data
 *
 * Prepared for future Supabase / API calls.
 */

export const MOCK_DESTINATIONS = [
  {
    id: 'home',
    title: 'Home',
    address: '420 Elm Street, Greenwood',
    icon: 'home',
    eta: '0 min',
    distance: 'Here',
    isHome: true,
    latitude: 37.7749,
    longitude: -122.4194,
  },
  {
    id: 'clinic',
    title: 'Greenwood Health Clinic',
    address: '850 Health Way, Greenwood',
    icon: 'medical',
    eta: '12 min',
    distance: '0.8 km',
    latitude: 37.779,
    longitude: -122.415,
  },
  {
    id: 'pharmacy',
    title: 'CarePlus Pharmacy',
    address: '310 Main Street, Greenwood',
    icon: 'medkit',
    eta: '8 min',
    distance: '0.5 km',
    latitude: 37.776,
    longitude: -122.418,
  },
  {
    id: 'family',
    title: 'Sarah’s House',
    address: '124 Oak Lane, Greenwood',
    icon: 'heart',
    eta: '15 min',
    distance: '1.2 km',
    latitude: 37.781,
    longitude: -122.412,
  },
];
