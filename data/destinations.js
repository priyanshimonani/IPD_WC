/**
 * data/destinations.js — Saved Destinations Mock Data
 *
 * Prepared for future Supabase / API calls.
 */

export const MOCK_DESTINATIONS = [
  {
    id: 'home',
    title: 'Home',
    address: 'Lotus Heights, Andheri West',
    icon: 'home',
    eta: '0 min',
    distance: 'Here',
    isHome: true,
    latitude: 37.7749,
    longitude: -122.4194,
  },
  {
    id: 'clinic',
    title: 'Lokhandwala Health Clinic',
    address: 'Lokhandwala Complex, Andheri West',
    icon: 'medical',
    eta: '12 min',
    distance: '0.8 km',
    latitude: 37.779,
    longitude: -122.415,
  },
  {
    id: 'pharmacy',
    title: 'CarePlus Pharmacy',
    address: 'Link Road, Andheri West',
    icon: 'medkit',
    eta: '8 min',
    distance: '0.5 km',
    latitude: 37.776,
    longitude: -122.418,
  },
  {
    id: 'family',
    title: 'Priya’s House',
    address: 'Seven Bungalows, Andheri West',
    icon: 'heart',
    eta: '15 min',
    distance: '1.2 km',
    latitude: 37.781,
    longitude: -122.412,
  },
];
