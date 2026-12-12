# WearCare: Presentation Prep (Nidhi)

**Your part:** Slide 1 (Title) → Slide 2 (Introducing WearCare) → Slide 3 (Problem Statement) → Slide 4 (Need of the System), then hand over.
**Time:** about 4–4½ minutes in total. If you are given only the problem and the need, start at Slide 3.

---

## 0. Numbers to memorise (say them the same way every time)

| Fact | Number | Source |
|---|---|---|
| Indian seniors (60+) | **149 million (10.5%) in 2022 → 347 million (20.8%) by 2050** | UNFPA India Ageing Report 2023 |
| World 60+ share | 12% (2015) → **22% by 2050** | WHO |
| Dementia in India | **7.4% of 60+, ≈ 8.8 million** people | Lee et al. 2023 |
| Wandering in dementia | **15–60%** wander (slide says "up to 6 in 10") | Robinson et al. 2007 |
| Falls in India | **12.5% (1 in 8)** of 60+ fell in 2 years | LASI wave 1, BMC Geriatrics 2022 |
| Long lie | **80%** of over-90s who fell couldn't get up unaided | Fleming & Brayne, BMJ 2008 |
| Fall deaths worldwide | **≈ 684,000 / year**, highest in 60+ | WHO |
| Survey size | **25 older adults + 30 caretakers, Mumbai** | our survey |
| Seniors | **92%** find new/crowded places hard · **80%** find maps hard while walking · **80%** worry about getting lost · **76%** fell or fear falling · **72%** expect L/R vibration to be easy (0% said difficult, 28% unsure) · **60%** prefer a wristband (watch 24%, pendant 8%) · **88%** want simple & lightweight · **52%** want hands-free · **56%** want alerts to family only in emergencies |
| Caretakers | Biggest fear: **getting lost 43.3%**, falls 20%, can't contact 20% · **50%** distrust devices because setup is complicated · **76.7%** expect ease of use · **43.3%** want several alert channels together · half check on the elder often out of worry |

---

## 1. Speaking script

> Words in *italics* are stage directions. Speak slowly. Pause at every "▪".

### Slide 1: Title (≈ 25 s)

"Good morning, respected examiners and Dr. Narvekar. ▪ We are Nidhi Maru, Peirce Mehta, Priyanshi Monani and Kahaan Pethani from the Department of Computer Engineering, DJSCE. ▪ Our project is **WearCare: a Haptic-Assisted Navigation and Safety Monitoring System for Senior Citizens**, built under the guidance of Dr. Meera Narvekar."

*(Click.)*

### Slide 2: Introducing WearCare (≈ 40 s)

"In one line, WearCare is **guidance a senior can feel, and safety a caregiver can see.** ▪

It is one wristband that works with two apps, one for the senior and one for the caregiver. ▪ It does three things:

- **Haptic turn-by-turn:** the band vibrates on the left or the right, so the senior knows where to turn without looking at a map. ▪
- **Fall detection plus one-tap SOS:** if they fall, or simply press for help, the family is alerted. ▪
- **Live caregiver alerts:** the family sees where their parent is, and is told only when something is wrong.

Before we show how it works, let me explain *why* we built it."

*(Click.)*

### Slide 3: Problem Statement (≈ 1 min 30 s)

"Our problem statement is simple: **seniors who walk out alone face two risks: getting lost, and falling with no one nearby.** ▪

*(Point to 149M → 347M.)* India is ageing fast. There were **149 million** people above 60 in 2022, and that will more than double to **347 million by 2050**. Many of them still walk alone to the temple, the market or the clinic every day.

*(Point to 8.8M.)* **Risk one: getting lost.** About **8.8 million** Indian seniors live with dementia, and studies show that **up to six in ten** people with dementia wander and lose their way. ▪ Phone maps don't really solve this. They need small screens, small arrows and divided attention, and older adults slow down sharply when they walk and look at a phone at the same time.

*(Point to 12.5%.)* **Risk two: falling.** The national LASI survey found that **one in eight** Indian seniors fell at least once in just two years. *(Point to 80%.)* And the fall itself is often not the worst part. In one study, **80%** of people over 90 who fell **could not get back up** without help, and they rarely used the alarm button they were wearing. ▪ So a button alone is not enough; detection has to be automatic.

*(Point to the survey panel.)* We didn't want to rely only on papers, so we ran our **own field survey in Mumbai with 25 older adults and 30 caretakers.** ▪
- **92%** find walking in new or crowded places difficult,
- **80%** find map screens hard to read while walking,
- yet **72%** said left/right vibration cues would be easy to follow, and nobody said difficult,
- and **60%** prefer a **wristband** over a watch or a pendant.

So the seniors themselves told us: *don't make us read, make us feel it, and put it on the wrist.*"

*(Click.)*

### Slide 4: Need of the System (≈ 1 min 20 s)

"So why do we need a new system, when so many products already exist? ▪ Because **every existing product solves only one piece**, so families end up buying and charging several devices.

*(Move down the table.)*
- **Haptic waist belts** like ActiveBelt guide direction, but they are bulky, and the wearer has to decode which motor means what.
- **Wrist haptic bands** like GentleGuide work only indoors, and research shows the felt direction shifts with how you hold your arm.
- **Phone vibration navigation** like NaviRadar caused more errors and more mental effort.
- **Bracelets for older adults** need two bands, one per arm, and have no safety features.
- **GPS trackers** for dementia let the family see the person but give the senior no guidance at all; the senior is passive.
- **Smartwatches like the Apple Watch** do fall detection, but they are costly, the screen is small, and studies show they miss some falls.

*(Point to the WearCare row.)* **WearCare is the only row with all four:** simple turn guidance, automatic fall alerts, a caregiver view, and a design made for seniors, in **one band that you set up once.**

*(Point to the 50% box.)* This matters because **50% of the caretakers in our survey said they distrust current devices because setup is too complicated.** ▪ So the need is clear: **one simple band and the phone they already own, combining guidance, fall alerts and SOS.**

With that, I'll hand over to **[next speaker]**, who will explain our proposed solution."

### If you're short on time (60-second version of Slides 3–4)

"Seniors who walk out alone face two risks: getting lost and falling. India will have 347 million seniors by 2050; 8.8 million have dementia, and one in eight seniors fell in just two years. In our survey of 25 seniors and 30 caretakers in Mumbai, 92% found new places hard, 80% couldn't read maps while walking, but 72% found left/right vibration easy and 60% wanted a wristband. Existing products each solve one piece: belts are bulky, trackers give no guidance, smartwatches are costly and miss falls. Half of the caretakers distrust devices because setup is complicated. WearCare puts guidance, fall alerts and SOS into one simple band."

---

## 2. ⚠️ Traps: where the paper, the report and the slides differ

Examiners who have read the paper may notice these. **The one-line answer to all of them:**
> "The paper describes our *initial* design. After the survey and prototyping, we finalised the behaviour in our System Dynamics report, and the slides follow that final design."

| Topic | Research paper (initial) | Final System Dynamics report + slides |
|---|---|---|
| Motors | **One** coin motor; direction coded by rhythm | **Two** motors (left = thumb side, right = little-finger side) **plus** rhythm |
| Left cue | 2 × 150 ms on / 150 ms off | 200 ms ON → 200 ms OFF → 200 ms ON |
| Right cue | 1 × 600 ms | 1 × 600 ms (same) |
| Fall stages | 4 stages: free fall < 0.5 g → impact > 2.8 g → orientation > 60° → stillness σ < 0.1 g for 5 s | Impact > 2.5 g, orientation change > 45°, then 2 s stillness |
| Cancel window | **20 s** | **10 s** countdown; cancel by **holding SOS for 3 s** |
| Manual SOS | One press | **Hold 3 s** (avoids accidental presses); hold 3 s again to stop |
| Heart rate / SpO₂ | Not in the paper | MAX30102; LEDs flash green for 500 ms every 5 s when readings are valid |
| Medicine reminder | Not in the paper | Both LEDs purple, both motors 3 × 500 ms, **no buzzer** |
| Routing | Google Directions API (example) | **OSRM** walking routes on **OpenStreetMap / Leaflet** (free, no API key) |
| LEDs | Prototype: two RGB LED modules standing in for the motor | Two RGB LEDs: blue turns, red SOS/fall, purple medicine, green health OK |

**Why two motors now?** The paper itself named this as the fallback: "if older users confuse the rhythms, the fallback is a second motor so the side that vibrates gives the direction" (GentleGuide, Scheggi et al.). We used **both**: side *and* rhythm, so the cue is redundant.

**App vs band countdown:** the app's "Did you fall?" screen counts down **30 s**, but the final band spec is **10 s**. If asked: "The 30 s on the phone is the demo setting; the final band countdown is 10 s, and we are aligning the app to it."

**Be honest about status** (the paper and slide 12 both say so):
- ✅ Working: BLE link phone ↔ ESP32 · LEFT/RIGHT commands (shown on LEDs) · SOS button → senior app → caretaker app · both apps (senior + caregiver).
- 🔧 In progress / planned: fitting the vibration motors, the full fall-detection firmware, MAX30102, the battery-powered band enclosure, user trials.
- Say: "No timing or accuracy measurements have been taken yet, so we don't claim any; our evaluation plan defines them."

---

## 3. Questions from the research paper

**Q1. What is the core idea of WearCare in one sentence?**
"The less the elder has to read, the safer the walk." The phone does all the thinking; the band speaks through touch and light.

**Q2. What are the paper's contributions?**
(1) A tiny cue vocabulary (left, right, straight, arrived) where left and right differ *in kind* (short-short vs long), not in count; (2) a wrist fall detector with a cancel window; (3) caretaker alerts that wait for consistent evidence (GPS-accuracy-aware geofence, persistence windows); (4) a field survey of 25 seniors + 30 caretakers with 95% confidence intervals, and a working ESP32 prototype of the BLE, cue and SOS paths.

**Q3. What research gaps did you find?**
(1) Haptic navigation research targets blind or young users and tries to send rich information; seniors need *very few cues with one meaning each*. (2) Guidance, fall detection and monitoring are separate products, so families buy three devices. (3) Location alerts are raw geofence crossings, and in a dense city GPS error alone causes false alarms, which erode trust.

**Q4. Why rhythm and not just "which side vibrates"?**
Panëels et al. showed that the perceived direction of a wrist cue changes with how the arm is held. A *rhythm* feels the same whatever the arm pose. The final design uses both side and rhythm for redundancy.

**Q5. Why is left two short pulses and right one long one?**
So the senior compares "short-short" with "long" instead of counting pulses; it is a difference in *kind*, not number, which is harder to confuse.

**Q6. Why 200–280 Hz vibration?**
Pacinian corpuscles (the skin receptors for vibration) are most sensitive near 250 Hz, and their threshold rises about 30 dB with age (Verrillo; Gescheider). Scheggi et al. used 280 Hz with older adults. Onboarding lets the user pick the weakest intensity they can clearly feel.

**Q7. How do you turn a route into L/R cues?**
The map provider gives manoeuvres (turn-left, slight-right…). Every left-type becomes LEFT and every right-type becomes RIGHT; the angle doesn't matter to the senior. If there is no label, we compute the turn angle from bearings:
θ = ((β₂ − β₁ + 540°) mod 360°) − 180°. If θ < −30° it's LEFT, if θ > +30° it's RIGHT, otherwise STRAIGHT.
Roundabouts and U-turns get a tick, a big on-screen arrow and a voice prompt.

**Q8. When does the cue play?**
A "prepare" cue at ≤ 30 m (about half a minute of warning at senior walking speed) and a "turn now" cue (rhythm twice) at ≤ 8 m. These are starting values, to be tuned against real GPS error.

**Q9. What's in the BLE interface?**
The standard Battery Service (0x180F) plus one custom 128-bit service with two characteristics: **Cue** (phone writes without response: 1-byte opcode + 1-byte intensity) and **Event** (band notifies SOS, fall, cancel, battery, each with a sequence number so duplicates after a reconnect are discarded). The phone is the BLE *central*; the band is the *peripheral*.

**Q10. Explain your fall-detection algorithm.**
It runs *on the band*, so it works even if the phone is briefly out of range. Sample the IMU at 50–100 Hz and compute the Signal Magnitude Vector SMV = √(ax² + ay² + az²) in g. The paper uses four stages: free fall (SMV < 0.5 g for ≥ 60 ms) → impact (SMV > 2.8 g within 500 ms) → orientation change (angle between gravity vectors before and after, via arccos of their dot product, > 60°, cross-checked with the gyroscope) → stillness (standard deviation of SMV < 0.1 g). Then the cancel window; if not cancelled, a FALL alert goes out with the last GPS fix. The final spec simplifies this to impact > 2.5 g, orientation > 45°, 2 s stillness, then a 10 s countdown.

**Q11. Where do your thresholds come from?**
Bourke et al.: trunk 3.52 g / 0.41 g and thigh 2.74 g / 0.60 g. They were measured on the trunk and thigh, *not the wrist*, so they are starting points. We plan to tune them on the wrist channel of **UP-Fall**, check on **SisFall**, then test on mat falls and days of normal wear.

**Q12. Isn't wrist fall detection unreliable?**
Yes: Kangas et al. found the wrist the hardest site, because the arm moves a lot. Bagalà et al. showed real-world sensitivity dropping to **57%** (vs about 91% on simulated falls). That's exactly why we (a) require several stages, (b) add a cancel window, and (c) keep the manual SOS. WearCare is an *alerting aid*, not a certified medical device.

**Q13. Even the Apple Watch misses falls?**
In one study, Apple Watch Series 5 detected only **14 of 300** falls from a wheelchair (by able-bodied young adults). Detection is hard for everyone, so the manual SOS and the cancel window both matter.

**Q14. How does your geofence avoid false alarms?**
We compute distance with the **haversine formula** (R = 6,371 km). Every phone GPS fix comes with an accuracy estimate *a*. The senior is "outside" only if **distance − a > radius for 3 consecutive fixes**. The minimum radius is 100 m. A single noisy fix near the boundary can't trigger an alert.

**Q15. What about route deviation?**
Cross-track distance to the route polyline > **40 m for 3 fixes** → the app silently reroutes and plays the off-route cue. The caretaker is alerted only if the senior stays off route for **2 minutes** or deviates **twice** in one trip.

**Q16. What's a no-contact alert?**
The caretakers' most-chosen trigger (33.3%). If the senior is outside the home zone and there has been **no location for 10 minutes**, the caretaker gets the last known position and the phone's battery level.

**Q17. How are alerts prioritised and delivered?**
**Critical** (SOS, fall): push immediately; if no caretaker opens it within **60 s**, an SMS follows. **High** (zone exit, deviation, no contact): push only. **Low** (battery < 20%): status panel. This follows the 43.3% of caretakers who said several channels together are most reliable.

**Q18. What about privacy and consent?**
Caretakers split four ways (always share 30%, elder decides 26.7%, emergencies only 23.3%, during walks 20%), so sharing is a choice made **together with the senior**: always, only during trips, or only during an alert. The senior's screen always shows when sharing is on. We follow India's **DPDP Act 2023**: notice, consent records, encrypted transport, role-based access, deletion on request.

**Q19. How did you do the survey? Is it valid?**
A questionnaire with closed questions, run in Mumbai with a convenience sample of 25 seniors and 30 caretakers. Because the samples are small we report **95% Wilson confidence intervals**; at n = 25, a result near 50% is about ±20 points. **Limitations:** one city, not representative, and people with moderate or severe dementia couldn't answer, even though they would benefit most.

**Q20. Why Wilson intervals and not normal ±?**
The normal approximation behaves badly with small n and percentages near 0% or 100%; Wilson stays within 0–100% and is more accurate for small samples.

**Q21. How will you evaluate it? (Table VI)**
- **E1 Cue recognition:** 10–15 adults aged 60+, random cues after 5 min practice, seated then walking. Target **≥ 95% correct while walking**.
- **E2 Guided walk:** band vs phone screen on matched routes, counterbalanced; wrong turns, stops, speed, **NASA-TLX** workload. Target fewer errors and lower workload.
- **E3 Fall detection:** UP-Fall, SisFall, mat falls, 3 days of wear. Target **< 1 false alarm per day reaching caretakers**.
- **E4 Timing:** BLE latency, SOS-to-caretaker time. Target **SOS ≤ 10 s**.
- **E5 Power:** target **one full day per charge**.
- **E6 Usability:** **System Usability Scale**, target **SUS ≥ 70**, plus interviews.

**Q22. What's the biggest risk in your design?**
Whether older users can reliably tell the rhythms apart while walking (72% expected it to be easy, 28% unsure, and NaviRadar showed rhythm codes can cause errors). E1 tests exactly that. Second: GPS lag in narrow Mumbai lanes can make "turn now" late; map matching and the step counter are next.

**Q23. Which wrist and why?**
The **non-dominant** wrist, because it moves less during daily tasks: fewer false fall triggers and steadier cues.

**Q24. What if the senior doesn't carry a phone?**
A standalone mode with a **GSM/GPS module** on the band is planned future work.

**Q25. Name a few related works.**
ActiveBelt (8 tactors at the waist), van Erp's waist belt, GentleGuide (two wrists, indoor), Dobbelstein (smartwatch band), NaviRadar (temporal patterns, more errors), Scheggi et al. (two bracelets for older adults, 280 Hz, 0.2 s pulses), Doyle et al. (GPS trackers in dementia: more independence, carer peace of mind), STAM (Senior Technology Acceptance Model, explained 68% of variance among 1,012 HK seniors).

---

## 4. Questions from the report (Final System Dynamics)

**Q26. What are the operating modes, in priority order?**
1 **SOS** (highest) → 2 **Fall countdown** → 3 **Medicine reminder** → 4 **Navigation** → 5 **Normal monitoring**. A higher mode interrupts a lower one; afterwards the band returns to monitoring or resumes an instruction *only if it is still valid*.

**Q27. What happens in normal mode?**
LEDs, motors and buzzer are off. The MPU6050 streams motion data and the MAX30102 reads HR/SpO₂. Every **5 s**, if both readings are valid, recent and in range, **both LEDs flash green for 500 ms**. Green means "readings passed checks", not a medical guarantee.

**Q28. Describe each navigation output.**
- Left: left LED blue, left motor 200 on / 200 off / 200 on; right side off.
- Right: right LED blue and right motor on for 600 ms; left side off.
- Straight: both LEDs blue, no vibration.
- Stop: everything off.
A new instruction replaces the old one, SOS overrides navigation, and commands **expire after a timeout** if BLE drops, so a motor can't stay on forever.

**Q29. Describe the fall flow.**
Probable fall → **10 s countdown**: LEDs blink red, buzzer intermittent, motors **off** → hold SOS **3 s** to cancel → otherwise **unified SOS**.

**Q30. What does SOS mode do?**
Both LEDs blink red (200 ms), the **buzzer is continuously on**, **both motors run 2 s on / 1 s off**, and the caregiver gets an alert with live location. It's the one intentional exception to "one side only". Hold 3 s to deactivate.

**Q31. Why "unified" SOS?**
One emergency mode whether it's triggered by an uncancelled fall or a manual 3 s hold: simpler firmware, and the same experience for the senior and the caregiver.

**Q32. Why is the medicine reminder silent?**
So the senior isn't startled, especially in public. Purple LEDs + **3 × 500 ms** pulses on both motors, **buzzer off**. No acknowledgement in v1; the reminder doesn't confirm the medicine was taken (the app's "Mark as taken" does).

**Q33. How does the band know the time for reminders?**
It syncs time from the phone over BLE; an RTC module may be added later for offline timekeeping.

**Q34. Pin assignments?**
MPU6050 SDA **21**, SCL **22** (I²C) · SOS button **32** · buzzer **27** · left LED R/G/B **18/19/23** · right LED R/G/B **5/17/16** · left motor **25** · right motor **26** · MAX30102 shares the I²C bus with the MPU6050.

**Q35. How is the firmware structured?**
A **non-blocking state machine using `millis()`**, with no long `delay()` calls, so sensing, timing and outputs run concurrently. Modules: readMPU6050, detectFall, updateFallCountdown, updateSOS, updateNavigation, updateMedicineReminder, readMAX30102, updateHealthIndicator, updateLEDs, updateMotors, updateBuzzer.

**Q36. Why not use `delay()`?**
`delay()` blocks the loop: while a motor pattern plays you would miss a fall or a button hold. `millis()` timing keeps everything responsive.

**Q37. Two devices on one I²C bus: is that OK?**
Yes. I²C is addressed: MPU6050 is 0x68 and MAX30102 is 0x57, so they don't clash. We still need to confirm the breakout's pull-ups and voltage.

---

## 5. Hardware and components

**Q38. Why ESP32?**
Built-in **BLE + Wi-Fi**, dual core, low cost, Arduino support, deep sleep, enough GPIO and I²C for all the sensors.

**Q39. What does each component do?**
ESP32: controller + BLE · MPU6050: 6-axis accelerometer + gyroscope for falls · MAX30102: optical HR + SpO₂ (skin-facing window) · 2 coin vibration motors: left/right haptics · 2 RGB LEDs: status colours · active buzzer: urgent sound · SOS button: hold 3 s · 3.7 V 1000 mAh Li-Po + **TP4056** charger with protection · magnetic 2-pin charging · motors driven via **IRLZ44N** logic-level MOSFETs.

**Q40. Why a MOSFET for the motors?**
A GPIO pin can't supply a motor's current. The logic-level MOSFET (IRLZ44N) switches it, and PWM controls intensity. A flyback diode protects against back-EMF.

**Q41. Dimensions and weight?**
Enclosure **75 × 50 × 20 mm**, 30 mm strap, wrist 140–220 mm, about **58–62 g** with battery.

**Q42. Battery life?**
1000 mAh Li-Po. The target in our evaluation plan is **one full day per charge**; we haven't measured it yet. BLE is low power, and the band only plays cues while the phone does the heavy GPS and routing work.

**Q43. Rough cost?** *(check against your own bill of materials)*
About **₹1,200–1,800** in components (ESP32 ≈ ₹400, MPU6050 ≈ ₹150, MAX30102 ≈ ₹200, motors, LEDs, buzzer, Li-Po ≈ ₹250, TP4056, enclosure + strap), much cheaper than a smartwatch with fall detection (₹30,000+), and it uses the phone the family already owns.

**Q44. How accurate is wrist SpO₂?**
Motion and placement affect it. It's a basic estimate that we only use for the green "OK" check, not for diagnosis.

---

## 6. Software and app

**Q45. Tech stack?**
**React Native + Expo** (SDK 57) with **Expo Router**, **Zustand** for state, **react-native-ble-plx** for BLE, **Supabase** (PostgreSQL + Auth + Realtime) for the backend, **OpenStreetMap + Leaflet** maps, **OSRM** walking routes.

**Q46. Why React Native/Expo?**
One codebase for Android (and iOS), fast development, a large ecosystem. We need an Expo **development build** (not Expo Go) because BLE is a native module.

**Q47. Why Supabase?**
Auth with roles, PostgreSQL, realtime subscriptions for live alerts and location, row-level security for senior–caregiver links, and a free tier.

**Q48. Why OSRM/OpenStreetMap instead of Google Maps?**
Free, open, no API key or billing, with walking profiles. The paper mentions Google Directions as an example provider; the translator works with any provider that returns manoeuvres.

**Q49. How are seniors and caregivers linked?**
The caregiver enters the senior's WearCare ID → the senior accepts in Connections. The link is stored in Supabase, and only linked caregivers see that senior's data.

**Q50. What's senior-friendly in the UI?**
Big buttons (larger than the WCAG 2.2 minimum of 44 × 44), one big arrow at a time, voice directions, plain words, few steps, a floating red SOS, a calm "What to do now" when outside the home area, a **bystander medical card** ("I need help. Please read this.": blood thinners, allergies, blood group) and step-by-step **first aid** for whoever stops to help.

**Q51. Does the demo run on BLE?**
BLE doesn't run in a browser. The web demo uses the demo buttons (L/R/S/D) that simulate ESP32 commands; the live BLE link runs on the phone development build. Maps are real, but the position is fixed for the demo; live GPS through expo-location is next.

---

## 7. Miscellaneous / viva-style questions

**Q52. How is this different from an Apple Watch or a GPS tracker?**
The Apple Watch is costly, has a small screen, misses some falls, and has no "feel-the-turn" guidance. A tracker lets the family watch but gives the senior no help. WearCare = **guidance + fall alert + SOS + caregiver view in one low-cost band**, designed from a senior survey.

**Q53. What's novel?**
Combining a minimal haptic vocabulary for seniors with safety and a caregiver layer in **one** wristband, plus *evidence-based* alerts (accuracy-aware geofence, persistence windows, cancel window) to keep false alarms low.

**Q54. What if a senior with dementia forgets what the vibrations mean?**
The phone repeats each cue on screen and by voice during the first trips, a "test wristband" button lets them practise at home, and the vocabulary is only four cues. Severe dementia is outside our survey; that's a stated limitation.

**Q55. What if the phone battery dies or BLE disconnects?**
Fall detection and SOS run **on the band**. Navigation commands time out so motors don't stay on. The caregiver panel shows when the band disconnects, and the no-contact alert fires after 10 minutes without a location.

**Q56. What about false alarms?**
Multi-stage detection, the 10 s cancel (hold SOS 3 s), alerts that need several consistent fixes, and a target of < 1 false alarm per day reaching caretakers.

**Q57. Is it a medical device?**
No. It's a college prototype and an alerting aid. Regulatory approval and clinical trials are out of scope.

**Q58. Ethics of tracking elders?**
Consent and autonomy come first: sharing is chosen *with* the senior, it's always visible on their screen, history is limited and visible only to linked caretakers, and we follow the DPDP Act 2023. Any trials will go through the college ethics process with written consent and a caretaker present.

**Q59. Which SDGs?**
Primary **SDG 3** (good health and well-being). Also **SDG 11.7** (safe public spaces for older persons), **SDG 10.2** (inclusion regardless of age or disability) and **SDG 9.5** (research and innovation: a low-cost ESP32 wearable from a field survey).

**Q60. Biggest challenges you faced?**
Designing cues seniors can tell apart on one wrist, GPS error in dense Mumbai lanes, wrist fall detection being much harder than waist detection, BLE reconnection handling, and keeping the UI simple while still useful to caregivers.

**Q61. Future scope?**
Fit the motors and finish the fall firmware, field trials with seniors, tune detection on real wrist data, SMS/call escalation, a standalone GSM/GPS band, map matching and the step counter for better turn timing, multiple languages, smart-home and telehealth links.

**Q62. Can it scale / be commercialised?**
Low hardware cost, uses the existing phone, and a cloud backend that supports many senior–caregiver links. Possible paths: families directly, senior-care homes, NGOs, hospitals for post-discharge patients.

**Q63. Who did what in the team?** *(fill in your actual split)*
Nidhi: ______ · Peirce: ______ · Priyanshi: ______ · Kahaan: ______

**Q64. If the live demo fails?**
Stay calm: "We have a recorded demo video", then play WearCare_Ad_v2.mp4 or the screenshots.

**Q65. Why a wristband and not a pendant or a belt?**
60% of surveyed seniors preferred a wristband (watch 24%, pendant 8%). Belts are bulky. The wrist is always in contact with skin for haptics and the MAX30102, and it's easy to put on.

**Q66. Why not just voice navigation through earphones?**
Earphones block traffic sounds (unsafe), many seniors don't use them, and voice can be missed in noisy streets. Voice is still offered *alongside* haptics in the app.

---

## 8. Quick tips for delivery

- Keep eye contact with the examiners; glance at the slide only to *point*.
- Say each number once, clearly, then explain what it means ("one in eight").
- If you don't know an answer: "That's a good point. We haven't measured that yet; it's part of our evaluation plan (E1–E6)." Never invent numbers.
- When asked about fall detection or the motors, be upfront: **specified and in progress, not yet validated**. Examiners respect honesty.
- End your part with a clear handover line, so the next speaker starts smoothly.
