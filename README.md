# WearCare

A production-ready React Native application built with **Expo Development Build** for BLE-based wearable health monitoring. WearCare connects to an **ESP32 wearable device** via Bluetooth Low Energy to provide turn-by-turn haptic navigation for senior users, with real-time tracking and emergency alerting for their caretakers.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | React Native + Expo SDK 57 (latest stable) |
| Build System | Expo Development Build (EAS Build) |
| Language | JavaScript (JSX) |
| Navigation | Expo Router v4 (file-based, group routing) |
| State Management | Zustand v5 |
| Backend | Supabase (PostgreSQL + Auth + Realtime) |
| BLE Hardware | ESP32 via `react-native-ble-plx` v3 |
| Linting | ESLint (expo flat config) + Prettier |

---

## Prerequisites

- Node.js ≥ 18
- npm ≥ 9
- EAS CLI: `npm install -g eas-cli`
- Android Studio (for Android builds)
- Xcode (for iOS builds — macOS only)
- An EAS account: [expo.dev](https://expo.dev)

---

## Installation

```bash
# 1. Clone the repository
git clone https://github.com/your-org/wearcare.git
cd WearCare

# 2. Install dependencies
npm install

# 3. Configure environment variables
cp .env.example .env
# Open .env and fill in your Supabase credentials
```

---

## Environment Variables

| Variable | Description |
|---|---|
| `EXPO_PUBLIC_SUPABASE_URL` | Your Supabase project URL |
| `EXPO_PUBLIC_SUPABASE_ANON_KEY` | Your Supabase anonymous public key |
| `EXPO_PUBLIC_APP_ENV` | `development` \| `preview` \| `production` |

> **Never commit `.env`** — only `.env.example` (with no real values) is tracked.

---

## Running the Project

> ⚠️ **Expo Go is NOT supported.** This project uses native modules (BLE) that require a Development Build.

### Start Metro Bundler

```bash
npm start
# or
npx expo start --dev-client
```

Scan the QR code with your **Development Build** app on your physical device.

---

## EAS Build Workflow

### Step 1 – Authenticate & Configure (first time only)

```bash
eas login
eas init           # Links project to your EAS account, sets projectId in app.json
eas build:configure
```

### Step 2 – Build Development Client

```bash
# Android (APK — sideloadable)
eas build --profile development --platform android

# iOS (Simulator build)
eas build --profile development --platform ios
```

### Step 3 – Install on Device

Download the APK/IPA from the EAS dashboard and install it on your device/simulator.

### Step 4 – Run

```bash
npx expo start --dev-client
```

---

## Build Profiles (eas.json)

| Profile | Distribution | Use Case |
|---|---|---|
| `development` | Internal | Development client with debugging |
| `preview` | Internal | QA testing, no dev tools |
| `production` | Store | Play Store / App Store release |

---

## Development Workflow

### Local Native Build (alternative to EAS)

```bash
# Generate native android/ and ios/ folders
npm run prebuild   # runs: expo prebuild --clean

# Build & run on connected device / emulator
npm run android    # runs: expo run:android
npm run ios        # runs: expo run:ios (macOS only)
```

### Linting & Formatting

```bash
npm run lint       # ESLint check
npx prettier --write .  # Format all files
```

### Verify Project Health

```bash
npx expo-doctor    # Checks SDK compatibility, peer deps, config schema
```

---

## Project Structure

```
WearCare/
│
├── app/                              # Expo Router — file-based routing
│   ├── _layout.jsx                   # Root Stack layout
│   ├── index.jsx                     # Entry point (redirects based on auth)
│   ├── (auth)/                       # Auth route group
│   │   ├── _layout.jsx
│   │   ├── login.jsx
│   │   └── signup.jsx
│   ├── (senior)/                     # Senior user route group
│   │   ├── _layout.jsx
│   │   ├── home.jsx
│   │   ├── destination.jsx
│   │   ├── navigation.jsx
│   │   ├── presets.jsx
│   │   ├── sos.jsx
│   │   └── profile.jsx
│   └── (caretaker)/                  # Caretaker route group
│       ├── _layout.jsx
│       ├── dashboard.jsx
│       ├── liveLocation.jsx
│       ├── alerts.jsx
│       ├── linkedUsers.jsx
│       ├── safeZone.jsx
│       └── profile.jsx
│
├── assets/images/                    # Static assets (icons, splash, etc.)
│
├── components/                       # Shared reusable UI components
│   └── index.js
│
├── config/                           # App-wide constants
│   └── constants.js                  # BLE params, table names, timeouts
│
├── hardware/                         # BLE + ESP32 hardware abstraction
│   ├── ble/
│   │   ├── bleConstants.js           # All BLE UUIDs and device identifiers
│   │   ├── bleService.js             # BLE lifecycle (scan, connect, subscribe)
│   │   └── commandProtocol.js        # App command encoding (LEFT/RIGHT/SOS…)
│   └── esp32/
│       └── esp32Protocol.js          # ESP32 packet framing and checksum
│
├── hooks/                            # Custom React hooks
│   └── index.js
│
├── services/                         # API and business logic services
│   ├── authService.js                # Supabase Auth
│   ├── gpsService.js                 # GPS tracking and geofencing
│   ├── mapsService.js                # Geocoding and map operations
│   ├── navigationService.js          # Route calculation + BLE command dispatch
│   ├── alertService.js               # SOS / fall / safe zone alerts
│   ├── notificationService.js        # Push notifications
│   └── index.js                      # Barrel export
│
├── store/                            # Zustand state management
│   ├── authStore.js                  # Auth: user, session, role
│   ├── navigationStore.js            # Navigation: route, steps, ETA
│   ├── locationStore.js              # GPS: position, tracking, permissions
│   ├── deviceStore.js                # BLE: device, connection, sensor data
│   ├── alertStore.js                 # Alerts: active, history, badge
│   └── index.js                      # Barrel export
│
├── supabase/
│   └── client.js                     # Supabase singleton (AsyncStorage session)
│
├── utils/
│   └── helpers.js                    # General utilities (format, debounce…)
│
├── .env.example                      # Environment variable template
├── app.json                          # Expo app configuration + BLE permissions
├── babel.config.js                   # Babel + Reanimated plugin
├── eas.json                          # EAS Build profiles
├── eslint.config.js                  # ESLint flat config
└── .prettierrc                       # Prettier formatting
```

---

## Future Implementation Roadmap

### Phase 1 – Authentication (Next)
- [ ] Supabase Auth: sign up, sign in, sign out
- [ ] Role-based routing guard (senior vs caretaker)
- [ ] Session persistence via AsyncStorage
- [ ] Implement `authService.js` and `useAuthStore`

### Phase 2 – BLE Integration
- [ ] BLE permissions request flow (Android 12+ / iOS)
- [ ] ESP32 device scanning and pairing
- [ ] GATT service/characteristic discovery
- [ ] Sensor data notification subscription
- [ ] Implement `bleService.js`, `commandProtocol.js`, `esp32Protocol.js`

### Phase 3 – GPS & Maps
- [ ] Real-time GPS tracking (`expo-location`)
- [ ] Google Maps integration (`react-native-maps`)
- [ ] Geocoding / reverse geocoding
- [ ] Route calculation (Google Directions API)
- [ ] Implement `gpsService.js`, `mapsService.js`

### Phase 4 – Navigation
- [ ] Turn-by-turn instruction generation
- [ ] BLE command dispatch (LEFT / RIGHT / STRAIGHT / ARRIVED)
- [ ] Off-route detection and rerouting
- [ ] Preset destination management
- [ ] Implement `navigationService.js` and `useNavigationStore`

### Phase 5 – Alerts & Caretaker Features
- [ ] SOS alert trigger and confirmation UI
- [ ] Fall detection from ESP32 accelerometer
- [ ] Safe zone geofencing
- [ ] Caretaker real-time alert dashboard
- [ ] Implement `alertService.js` and `useAlertStore`

### Phase 6 – Notifications
- [ ] Push notification registration (FCM / APNs)
- [ ] Supabase Edge Functions for remote push
- [ ] Deep-link routing from notification tap
- [ ] Implement `notificationService.js`

### Phase 7 – Polish & Production
- [ ] UI design system (design tokens, components)
- [ ] Offline-first data sync
- [ ] Performance optimization
- [ ] E2E testing
- [ ] Production EAS Build + store submission

---

## License

MIT
