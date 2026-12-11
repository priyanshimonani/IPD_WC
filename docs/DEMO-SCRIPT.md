# WearCare: final presentation demo script

About 8 minutes. Two browser windows side by side: **left = Senior**, **right = Caretaker**
(use a second browser or an incognito window for the right side, so the two logins don't share a session).

## Before you start (once)

1. Create two accounts with the app's **Create one** screen: one Senior, one Caretaker.
2. Put them in `.env`:
   `EXPO_PUBLIC_DEMO_SENIOR_EMAIL`, `EXPO_PUBLIC_DEMO_SENIOR_PASSWORD`,
   `EXPO_PUBLIC_DEMO_CARETAKER_EMAIL`, `EXPO_PUBLIC_DEMO_CARETAKER_PASSWORD`.
3. Restart: `npx expo start --web`. The login screen now shows **Demo quick login: Senior / Caretaker** (dev builds only).
4. Set the map centre (`EXPO_PUBLIC_DEMO_LAT` / `EXPO_PUBLIC_DEMO_LNG`) in `.env`.
5. Link them once: Caretaker → Connect Senior (enter the senior's WearCare ID) → Senior → Connections → Accept.
6. Add one medication and one safe zone from the caretaker side so screens aren't empty.
7. Rehearse the SOS step once and check the alert reaches the caretaker.

## The story

"Meet a senior who walks to the market alone, and the daughter who worries about her."

| # | Side | Screen | Show | Say |
|---|------|--------|------|-----|
| 1 | — | Welcome → Continue as | Role choice | One app, two roles |
| 2 | Senior | Quick login → Home | Greeting, device status, health summary, medication | Large text, calm design for seniors |
| 3 | Senior | Journey → Start Journey | Big left/right arrow (use the L/R/S/D demo buttons) | No map to read: one arrow on screen, a vibration on the wrist |
| 4 | Senior | BLE Test | Command buttons | Sends commands to the ESP32 wristband (live on phone build only) |
| 5 | Caretaker | Quick login → Dashboard | Senior status, current activity, upcoming journey | Caretaker sees everything at a glance |
| 6 | Caretaker | Medication | Add / edit schedule | Shows on the senior's home |
| 7 | Caretaker | Location / Safe Zone | Live map with the senior and zone circles | Alert when the senior leaves a zone |
| 8 | Senior | SOS (floating button) | Trigger SOS | One press, or from the wristband |
| 9 | Caretaker | Alerts → SOS incident | SOS pin on the map, Get directions, call | The payoff moment: end here |

## Known limits (say them before you're asked)

- **Maps are real (OpenStreetMap), the position is fixed for the demo.** Set `EXPO_PUBLIC_DEMO_LAT` /
  `EXPO_PUBLIC_DEMO_LNG` in `.env` to your area and restart; all sample places move with it.
  Say: "Live GPS via expo-location is the next step; the map, zones and walking route are real."
- **Design point:** the senior sees one pin on a calm, label-free map and one arrow while walking; the caretaker gets the detailed, movable map. Less to read = less cognitive load.
- Maps need internet (tiles from OpenStreetMap, routes from OSRM).
- **Bluetooth doesn't run in the browser.** Show the wristband with the phone development build, or a short video.
- Location and GPS values are mock data.

## If something breaks

- Login hangs: check the internet connection (Supabase is online).
- Blank screen: reload the page; if it persists, restart `npx expo start --web --clear`.
- Keep screenshots of every step in a folder as a fallback.
