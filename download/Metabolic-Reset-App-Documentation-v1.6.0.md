# Metabolic Reset: Weight Loss
## Complete Application Documentation

| Field | Value |
|---|---|
| App name | **Metabolic Reset: Weight Loss** |
| Android package | `com.chandraokta.resetmetabolisme` |
| Version | **1.6.0** |
| Version code | **16** |
| Platform | Android 8.0+ (API 26), web/PWA build |
| Default language | English |
| Second language | Bahasa Indonesia |
| Data model | Local-first; no account, no backend |
| Document date | 12 December 2026 |
| Status | Pre-Play; signed APK/AAB produced, Play Console account not yet created |

> **One-line positioning:** a weight-loss companion built on metabolic reset — fasting, food order, circadian rhythm, prayer-aware iftar, movement, and lab feedback — without calorie counting.

---

## Table of contents

1. [What the app is](#1-what-the-app-is)
2. [Who it is for](#2-who-it-is-for)
3. [Current release status](#3-current-release-status)
4. [Complete feature inventory](#4-complete-feature-inventory)
5. [Fasting modes and the timer](#5-fasting-modes-and-the-timer)
6. [Muslim fasting and prayer times](#6-muslim-fasting-and-prayer-times)
7. [Meals and recommended plates](#7-meals-and-recommended-plates)
8. [Move: steps and home training](#8-move-steps-and-home-training)
9. [Progress and lab interpretation](#9-progress-and-lab-interpretation)
10. [SOS and safety tools](#10-sos-and-safety-tools)
11. [Reminders, notifications, and widget](#11-reminders-notifications-and-widget)
12. [Settings and data controls](#12-settings-and-data-controls)
13. [Language and accessibility](#13-language-and-accessibility)
14. [Technical architecture](#14-technical-architecture)
15. [Data model and storage](#15-data-model-and-storage)
16. [Android permissions](#16-android-permissions)
17. [Privacy and security](#17-privacy-and-security)
18. [Build and release guide](#18-build-and-release-guide)
19. [Install and update guide](#19-install-and-update-guide)
20. [Testing and QA](#20-testing-and-qa)
21. [Known limitations and risks](#21-known-limitations-and-risks)
22. [Roadmap](#22-roadmap)
23. [Troubleshooting](#23-troubleshooting)
24. [Screenshots and public links](#24-screenshots-and-public-links)
25. [Credits and licenses](#25-credits-and-licenses)
26. [Changelog](#26-changelog)

---

## 1. What the app is

**Metabolic Reset** is an educational metabolic wellness app for adults who want to lose weight by improving metabolic health rather than by counting calories.

The app focuses on five inputs:

- **Fasting physiology** — insulin falling, glycogen use, lipolysis, light ketosis, autophagy.
- **Food order** — acid, savory protein, vegetables, then carbohydrate; no calorie fields.
- **Circadian rhythm** — morning light, electrolytes, no snacking, a gap before sleep, digital sunset.
- **Movement** — walking, post-meal movement, and simple home strength training.
- **Feedback** — waist, non-scale victories, labs, HOMA-IR and TG/HDL trends.

It deliberately does **not** include:

- calorie counting or a food database,
- a cloud account or social feed,
- advertising or analytics,
- medical diagnosis or treatment claims.

---

## 2. Who it is for

The app is written for adults who:

- want a calm, low-friction structure rather than a strict diet,
- fast for metabolic health or for Muslim fasting,
- want to understand insulin, food order, and lab trends,
- prefer local-first privacy,
- have Android 8.0 or newer (the native app is Android-only at this stage).

It is **not** a medical device and is not a substitute for a clinician. See the medical disclaimer in the app and on the website.

---

## 3. Current release status

| Item | Status |
|---|---|
| Web app | Builds with Vite; deployable as a PWA |
| Android debug build | Working |
| Signed release APK | **1.6.0**, 3.4 MB |
| Signed release AAB | **1.6.0**, produced locally |
| Google Play listing | Not submitted; no Play Console account yet |
| Closed testing | Not started |
| Physical-device QA | Partial; sensor/GPS/widget behaviour still needs OEM testing |
| Public website | Live on GitHub Pages |
| Direct APK distribution | Public GitHub release + site-hosted APK |

### Current artifact

- APK: `release/MetabolicReset-1.6.0.apk`
- AAB: `release/MetabolicReset-1.6.0.aab`
- APK size: **3,426,995 bytes** (about 3.4 MB)
- APK SHA-256:

```text
f920c609013729fa61d97a1cd34bf0be84418d9e2e7a225b36b18fd15cb2ff93
```

### Public download links

- Product site:
  <https://chandraokta.github.io/reset-metabolisme-legal/>
- Site-hosted APK:
  <https://chandraokta.github.io/reset-metabolisme-legal/download/MetabolicReset-1.6.0.apk>
- Public release:
  <https://github.com/chandraokta/reset-metabolisme-releases/releases/tag/v1.6.0>
- Privacy policy:
  <https://chandraokta.github.io/reset-metabolisme-legal/privacy.html>
- Medical disclaimer:
  <https://chandraokta.github.io/reset-metabolisme-legal/medical-disclaimer.html>

---

## 4. Complete feature inventory

### Main navigation — five tabs

1. **Today**
2. **Meals**
3. **Move**
4. **Progress**
5. **SOS**

A Settings sheet is opened from the top-right control on Today. Onboarding appears until a profile name is saved.

### Today

- 24-week program header:
  - Draining Phase (weeks 1–8)
  - Sensitization Phase (weeks 9–16)
  - Stabilization Phase (weeks 17–24)
  - Maintenance after week 24
- Circular fasting timer with elapsed time, target, percentage, and physiological phase.
- Target can be:
  - a duration in hours,
  - an exact clock target (for example Maghrib),
  - or a one-tap **Fajr–Maghrib** fast.
- Fasting phases:
  - Anabolic
  - Early Catabolic
  - Fat-Burning / lipolysis
  - Light Ketosis
  - Autophagy
- Phase timeline and next-phase indicator.
- Start-fast sheet:
  - now,
  - since last meal,
  - last evening 19:00,
  - custom local date/time.
- Adjust start time while fasting.
- Prayer card:
  - next prayer,
  - today’s Maghrib,
  - optional GPS setup,
  - shortcut to the prayer sheet when a Maghrib target is active.
- Five circadian habit checkboxes:
  - morning electrolytes,
  - morning sunlight,
  - no snacking,
  - stop eating before sleep,
  - digital sunset.
- “Why does this matter?” sheets for fasting, food order, movement, labs, and other topics.
- Medical supervision banner and GERD-specific advisory when relevant.
- One-tap end-fast action; ending a fast stays inside the app.

### Meals

- Four-step eating-window assistant:
  1. Acid / vinegar protocol.
  2. Savory protein opening, roughly 30 g protein.
  3. Guided food sequence: fiber/vegetables → protein/fat → carbohydrate.
  4. 15-minute post-meal movement timer.
- Behaviour-based meal log:
  - pre-meal vinegar,
  - savory first,
  - food sequence followed,
  - protein target,
  - resistant starch,
  - post-meal walk.
  - **No calories.**
- Saved meal templates:
  - save a trusted meal pattern,
  - apply it in one tap,
  - starts the movement timer.
- Morning electrolyte calculator:
  - water,
  - sea-salt pinch,
  - lemon,
  - approximate sodium,
  - blood-pressure/kidney caution.
- Kitchen physics library:
  - resistant starch,
  - rice cooling/reheating,
  - warung/Nasi Padang navigation,
  - mixed dishes,
  - practical food-order guidance.
- **Recommended plates**:
  - eight simple Indonesian plates,
  - no added oil, no added sugar, no flour,
  - filters for breakfast, lunch, dinner, snack,
  - expandable ingredients and method,
  - bilingual copy,
  - source/license note.

### Move

- Manual daily step entry.
- Quick +500 / −500 buttons.
- Editable daily step goal; default 6,000.
- Seven-day bar chart and seven-day average.
- Four-week walking program:
  - Week 1: 6,000 steps/day, two 10-minute walks.
  - Week 2: 7,000 steps/day, two 15-minute walks.
  - Week 3: 7,500 steps/day, one 20–25 minute walk plus short post-meal walks.
  - Week 4: 8,000 steps/day, one 30-minute walk plus a short post-dinner walk.
  - Start date, current week, target, seven-day hit markers.
  - “Use this target” sets the daily step goal.
- Dumbbell A session:
  - goblet squat,
  - floor press,
  - one-arm row,
  - farmer carry,
  - glute bridge,
  - dead bug.
- Dumbbell B session:
  - Romanian deadlift,
  - shoulder press,
  - split squat,
  - bent-over row,
  - calf raise,
  - side plank.
- Each exercise has sets/reps, a short form cue, and a check-off control.
- 60-second rest timer with completion notification.
- Session finish saves date, program, completed count, total count, and timestamp.
- Weekly session count.
- Safety copy.
- **Phase 1 limitation:** steps are manual only. `TYPE_STEP_COUNTER`, foreground service, and Health Connect are not enabled yet.

### Progress

- Waist circumference:
  - add/delete entries,
  - trend chart,
  - delta,
  - optional target line.
- Non-scale victories:
  - energy,
  - clothing,
  - craving control,
  - medication/clinical category.
- Lab entry:
  - fasting glucose,
  - fasting insulin,
  - triglycerides,
  - HDL,
  - HbA1c.
- Unit conversion:
  - mg/dL ↔ mmol/L for glucose, cholesterol, and triglycerides.
- Calculated:
  - HOMA-IR,
  - TG/HDL ratio.
- Color bands:
  - HOMA-IR: Prime, Overheating, Resistant, Overflow.
  - TG/HDL: Clean, Watch, Congested.
- Plain-language interpretations and safety notes.
- Lab history and trend charts.
- Fasting rhythm card for the last seven sessions.
- Six-week demo data loader.
- JSON backup export.

### SOS

- Three hunger types:
  - homeostatic,
  - hedonic,
  - habit/stress.
- Matching actions for each hunger type.
- 10-minute delay timer.
- Box-breathing pacer.
- Five-minute walk timer.
- Hypoglycemia emergency protocol:
  - symptoms,
  - glucose < 70 mg/dL guidance,
  - stop-fasting action.
- FEAR identity recalibration cards.
- SOS journal.

### Settings

- Language: English / Bahasa Indonesia.
- Fasting protocol and target hours.
- Medical safety flags:
  - insulin,
  - sulfonylurea,
  - GERD,
  - doctor clearance for 24-hour+ protocols.
- Reminder toggles and bedtime.
- Prayer calculation method, Asr school, Maghrib margin, imsak offset, location refresh.
- Backup export/restore and last-backup age.
- Load demo data.
- Delete all data.
- About/version information.

---

## 5. Fasting modes and the timer

### Duration target

A fast stores:

- `fastStartTime`,
- `targetDurationHours`,
- optional exact `targetAt`,
- `targetMode` (`duration`, `clock`, or `maghrib`).

The timer uses the exact `targetAt` when present. Otherwise it derives the target from the start time plus `targetDurationHours`.

### Muslim Fajr–Maghrib fast

A dedicated card on Today provides one-tap Muslim fasting:

1. It calculates **Fajr** and **Maghrib** for the current locality.
2. It starts the fast at **Fajr** (not at the moment the button is tapped).
3. It sets the target to **Maghrib**.
4. It **ends the fast automatically at Maghrib**.
5. It schedules a **Maghrib alarm**: “Puasa berakhir — waktunya berbuka”.

Behaviour:

- If the user taps after Fajr but before Maghrib, elapsed time is counted from Fajr.
- If the user taps before Fajr, the timer waits at zero and starts at Fajr.
- If the user taps after Maghrib, the card offers the next day’s Fajr–Maghrib.
- If the user already has a non-Maghrib fast running, the card stays out of the way.
- The fast stores `autoEnd` so the app can close it at the target even after a restart.

Requirements:

- Location must be set for prayer times.
- Notification permission is requested for the Maghrib alarm.
- If notifications are denied, the timer still works but the OS alarm cannot be delivered.

### Exact clock target

A clock target is used for:

- Muslim iftar at Maghrib,
- any exact local target time supported by the data model.

An exact target overrides the hour count for:

- Today timer,
- target notifications,
- widget target clock,
- meal-window remaining time,
- target-reached state.

### Backdated start

If a user stopped eating at 19:00 but opens the app the next morning, they can select the real start time. While fasting, the start time can be adjusted again.

### Medical guardrails

If insulin or a sulfonylurea is marked:

- a medical-supervision banner stays visible,
- 24-hour+ protocols are locked until doctor clearance is confirmed,
- the hypoglycemia SOS protocol remains available.

---

## 6. Muslim fasting and prayer times

### Location

- Optional GPS location.
- Stored locally only:
  - latitude,
  - longitude,
  - accuracy,
  - update timestamp.
- Coordinates are used to calculate prayer times on-device.
- No server request is made for prayer times.
- The user can deny location and still use the fasting timer.

### Calculation

Local `adhan` calculation with:

- **Kemenag (Indonesia)** — default; Fajr 20°, Isha 18°.
- Muslim World League.
- Umm al-Qura.
- Karachi.
- Egyptian.
- North America.
- Singapore.

Additional settings:

- Asr school: Shafi (default) or Hanafi.
- Maghrib safety margin: 0–5 minutes, default +1.
- Imsak: 5–20 minutes before Fajr, default 10.

### Displayed times

- Imsak.
- Fajr/Subuh.
- Sunrise/Terbit.
- Dhuhr/Dzuhur.
- Asr/Ashar.
- Maghrib.
- Isha/Isya.

### One-tap iftar

- If not fasting: **Start fast until Maghrib**.
- If fasting: **Change target to Maghrib**.
- The timer changes from an hour target to an exact clock target.
- The widget and local notification follow the same target.

### Boundaries

- Prayer times use the device’s local timezone.
- Different methods and local mosque practice can differ; the user can adjust method and Maghrib margin.
- There is **no adhan audio notification** yet.
- The app does not validate the religious validity of a fast; it is a timing and education tool.

---

## 7. Meals and recommended plates

### Fixed eating sequence

The meal assistant reinforces:

1. Acid or vinegar before the meal.
2. A savory protein opening.
3. Fiber/vegetables before carbohydrate.
4. A short walk after eating.

The meal log records behaviour, not calories.

### Recommended plates

Eight plates:

| Plate | Slot | Key ingredients |
|---|---|---|
| Pepes Ikan Kembung | Lunch | Mackerel, lime, tomato, lemon basil, chili, ginger |
| Ayam Kukus Jahe | Lunch | Chicken breast, ginger, garlic, scallion, lime |
| Sup Udang Sayur | Dinner | Shrimp, broccoli, carrot, green beans, celery |
| Ikan Bakar Jeruk Nipis | Dinner | Fish, lime, turmeric, chili, ginger |
| Telur Kukus Bayam | Breakfast | Eggs, spinach, tomato, chili |
| Tahu Kukus Jamur | Breakfast | Tofu, mushrooms, garlic, scallion, lime |
| Salad Tempe Kukus | Snack | Steamed tempe, cucumber, tomato, basil, lime |
| Kentang, Telur & Brokoli | Breakfast | Potato, eggs, broccoli, lime |

Definition used in the app:

- **No added oil:** no frying, sautéing, butter, margarine, coconut milk, or oil-based dressing.
- **No added sugar:** no sugar, sweet soy sauce, palm sugar, condensed milk, or sweet sauce.
- **No flour:** no wheat flour, tapioca, corn starch, noodles, bread, crackers, or flour-based coating.
- Whole-food carbohydrates such as potato are allowed in a moderate portion; “no flour” is not “no carbohydrate”.
- Natural fat and natural sugar in whole ingredients are not zero; the claim is about **added** oil and sugar.

### Dataset reference

The recommended-menu structure references:

- GitHub: <https://github.com/sultanbst123/Hugging-Face-indo>
- Dataset: <https://huggingface.co/datasets/Sultannn/id_recipe>
- License: **MIT**

The shipped plates are simplified original adaptations; raw recipe text is not redistributed.

---

## 8. Move: steps and home training

### Step tracking — Phase 1

- Manual input only.
- Stored per local date.
- Step goal editable.
- Seven-day chart.
- Seven-day average.
- Data participates in JSON backup.

**Not implemented in Phase 1:**

- `TYPE_STEP_COUNTER`.
- `TYPE_STEP_DETECTOR`.
- Foreground step service.
- Health Connect.
- Automatic midnight rollover.
- Step widget.
- GPS route/distance.

### Walking program

The program starts from a date and calculates the current week from elapsed days. The user can set the weekly target as the daily goal. Hit markers count days in the current program week where steps meet the target.

### Dumbbell program

Equipment:

- two dumbbells, 2–5 kg, or
- two 1.5 L water bottles.

Frequency:

- two full-body sessions per week,
- about 20 minutes per session,
- 60-second rest timer,
- 2 sets per exercise,
- stop 1–2 reps before failure.

The session sheet records:

- program A or B,
- date,
- completed exercise count,
- total exercise count,
- finish timestamp.

### Safety

The app advises stopping for chest pain, dizziness, or sharp joint pain, and consulting a clinician for pregnancy, uncontrolled blood pressure, recent surgery, or diabetes complications.

---

## 9. Progress and lab interpretation

### Anthropometrics

- Waist circumference entries with date.
- Trend chart and delta.
- Optional target waist.

### Labs

Inputs:

- fasting glucose,
- fasting insulin,
- triglycerides,
- HDL,
- HbA1c.

Calculations:

```text
HOMA-IR = (fasting glucose mg/dL × fasting insulin µU/mL) / 405
TG/HDL  = triglycerides mg/dL / HDL mg/dL
```

Bands:

| HOMA-IR | Label |
|---|---|
| < 1.5 | Prime Sensitivity |
| 1.5–2.4 | Starting to Overheat |
| 2.5–2.9 | Insulin Resistance |
| ≥ 3.0 | Red Alert / Overflow |

| TG/HDL | Label |
|---|---|
| < 1.5 | Clean Engine |
| 1.5–2.9 | Watch the Overflow |
| ≥ 3.0 | Metabolic Congestion |

These are educational estimates, not diagnoses. The app repeats that message in the UI, the website, and the medical disclaimer.

### Non-scale victories

Categories:

- energy,
- clothing,
- craving control,
- medication/clinical.

### Fasting rhythm

Last seven fasting sessions with duration history and average.

---

## 10. SOS and safety tools

- Hunger-type diagnosis.
- 10-minute delay timer.
- Box-breathing pacer.
- Five-minute walk timer.
- Hypoglycemia emergency protocol.
- Stop-fasting action.
- FEAR identity recalibration cards.
- SOS journal.

The SOS section is not a substitute for emergency services. Severe hypoglycemia, chest pain, fainting, or confusion requires urgent medical help.

---

## 11. Reminders, notifications, and widget

### Local notifications

When enabled, Android can schedule:

- fasting target reached,
- **Maghrib iftar alarm** for a Muslim Fajr–Maghrib fast (`Puasa berakhir — waktunya berbuka`),
- post-meal movement timer,
- digital sunset (one hour before bedtime),
- stop-eating warning (2.5 hours before bedtime).

Permissions:

- notification permission on Android 13+,
- exact alarms on Android 12+.

Battery optimisation can delay reminders.

### Ongoing fasting notification

A native foreground service shows a silent, ongoing notification while a fast is active:

- live **Chronometer** of elapsed fasting time,
- target clock time or target hours,
- current body phase (anabolic, early catabolic, fat-burning, light ketosis, autophagy),
- phase detail with the next phase,
- an **Open** action.

The service stores the latest phase timeline, so it keeps counting and changes phase even when the WebView is closed. The notification is removed when the fast ends or at an auto-end target.

Channel: `fasting_ongoing` with low importance and no sound. The Maghrib alarm uses the separate `reminders` channel.

### 4×3 home-screen widget

The widget contains:

- header: fasting/eating status and target,
- native chronometer,
- current daily anchor (07:00 / 12:30 / 19:00 / 21:30),
- current fasting phase and next phase,
- one action:
  - **Open timer** while fasting,
  - **Start fast** while eating.

Widget behaviour:

- native chronometer continues while the app is closed,
- target and phase refresh at exact boundaries,
- 30-minute periodic fallback,
- adaptive text size for widget height,
- 4×3 target, 180dp minimum, horizontal-only resize,
- after changing widget layout, remove and re-add the widget so the launcher uses the new frame.

The widget does **not** show HOMA-IR, TG/HDL, or A1c acronyms. It shows phase language such as **Fat-Burning Phase** and **Active lipolysis**.

---

## 12. Settings and data controls

- Language switch.
- Fasting protocol and hours.
- Medical safety flags.
- Reminder preferences and bedtime.
- Prayer settings and location.
- Backup export/restore.
- Load demo data.
- Delete all data.
- About/version.

### Backup

- JSON file.
- Contains the full AppState, including labs, meals, movement, prayer settings, and history.
- Exported manually through the share sheet/file picker.
- Unencrypted; the user must protect the file.
- Restore replaces current data.

---

## 13. Language and accessibility

- English is the source/default language.
- Bahasa Indonesia is complete for UI copy.
- Language preference persists.
- Date, weekday, number, and duration formatting use `Intl`.
- Dynamic widget text sizes.
- Large touch targets and safe-area padding.
- Semantic labels for key controls.
- Reduced-motion support through CSS where applicable.
- The app avoids relying on color alone for status; labels accompany color bands.

---

## 14. Technical architecture

### Stack

| Layer | Technology |
|---|---|
| UI | React 19 |
| Build | Vite 8 |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| Icons | Lucide React |
| Storage | `localStorage` |
| Native shell | Capacitor 9 |
| Android | Java + Gradle, minSdk 26, target/compile 37 |
| Prayer calculation | `adhan` 4.4.6 |
| Location | `@capacitor/geolocation` 9 |
| Notifications | `@capacitor/local-notifications` |
| Widget | Android `RemoteViews`, `Chronometer`, `AlarmManager` |
| Web/PWA | Vite build, web manifest, service worker |

### Directory map

```text
src/
  App.tsx                    app shell, tabs, sheets, toasts, Android back
  types.ts                   data contract
  i18n/
    en.ts / id.ts            bilingual dictionaries
    index.tsx                provider, locale persistence, formatters
  lib/
    date.ts                  local date keys, durations
    formulas.ts              HOMA-IR, TG/HDL, fasting phases, validation
    fasting.ts               exact target helpers
    selectors.ts             derived state
    demo.ts                  six-week demo data
    reminders.ts             local notification scheduling
    backup.ts                JSON export/restore
    widget.ts                widget snapshot bridge
    prayer.ts                adhan calculation
    geolocation.ts           GPS permission and position
    ui.ts                    tone tokens, class helpers, ids
  store/store.tsx            reducer, localStorage, global clock
  components/
    HeaderBar / BottomNav / Onboarding
    sheets/                  StartFast, Protocol, Settings, Why,
                             Prayer, Menu, Workout
    ui/                      primitives, charts, icons
  views/
    TodayView
    MealView
    MoveView
    ProgressView
    SosView
android/
  app/src/main/java/...      MainActivity, WidgetBridgePlugin,
                             ResetWidgetProvider, ResetWidgetRenderer
  app/src/main/res/layout/   widget_reset.xml
  app/src/main/res/xml/      reset_widget_info.xml
site/                        GitHub Pages product + legal site
store/                       Play listing assets
docs/launch/                 launch, privacy, listing, testing docs
release/                     local APK/AAB artifacts
```

### Data flow

```text
User interaction
  → React view
  → reducer action
  → AppState
  → localStorage (reset_metabolisme_v1)
  → optional widget snapshot
  → Android WidgetBridge
  → SharedPreferences
  → RemoteViews
```

### Widget flow

```text
AppState + clock + language
  → src/lib/widget.ts
  → JSON snapshot
  → WidgetBridgePlugin.java
  → SharedPreferences("reset_widget")
  → ResetWidgetRenderer.updateAll()
  → RemoteViews
  → AlarmManager next boundary
```

---

## 15. Data model and storage

### Storage keys

| Key | Purpose |
|---|---|
| `reset_metabolisme_v1` | Main AppState |
| `reset_metabolisme_v1_lang` | Language |
| `reset_metabolisme_v1_meal_draft` | Meal draft |
| `reset_widget` (native SharedPreferences) | Widget snapshot |

### AppState

```ts
interface AppState {
  userProfile: UserProfile;
  fastingState: FastingState;
  dailyRituals: DailyRituals;
  mealLogs: MealLog[];
  biomarkers: Biomarkers;
  sosLogs: SosLog[];
  reminders: ReminderSettings;
  prayer: PrayerSettings;
  movement: MovementState;
  mealTemplates: MealTemplate[];
}
```

### Fasting state

```ts
interface FastingState {
  isFasting: boolean;
  fastStartTime: string | null;
  targetDurationHours: number;
  targetAt?: string | null;
  targetMode?: 'duration' | 'clock' | 'maghrib';
  history: FastingSession[];
}
```

### Movement state

```ts
interface MovementState {
  stepGoal: number;
  steps: {
    date: string;
    steps: number;
    source: 'manual' | 'sensor' | 'health';
    updatedAt: string;
  }[];
  walkingStartedAt: string | null;
  strengthSessions: {
    id: string;
    date: string;
    program: 'A' | 'B';
    completed: number;
    total: number;
    finishedAt: string;
  }[];
}
```

### Prayer state

```ts
interface PrayerSettings {
  latitude: number | null;
  longitude: number | null;
  accuracy: number | null;
  updatedAt: string | null;
  method: PrayerMethod;
  asrSchool: 'shafi' | 'hanafi';
  maghribOffsetMinutes: number;
  imsakMinutes: number;
}
```

### Migration and compatibility

- The storage key is unchanged across renames.
- The package ID is unchanged.
- Missing fields are filled with defaults during normalization.
- Backup files are normalized on import.
- Older backups remain importable.
- Widget snapshots are rebuilt when the app state changes.

---

## 16. Android permissions

| Permission | Why |
|---|---|
| `INTERNET` | Load the bundled WebView app |
| `POST_NOTIFICATIONS` | Local reminders and the ongoing fasting notification |
| `FOREGROUND_SERVICE` | Keep the live fasting notification alive |
| `FOREGROUND_SERVICE_SPECIAL_USE` | Android 14+ type for the fasting timer service |
| `SCHEDULE_EXACT_ALARM` | Target, schedule, and phase boundary refresh |
| `RECEIVE_BOOT_COMPLETED` | Restore scheduled reminders after reboot |
| `VIBRATE` | Notification vibration |
| `ACCESS_COARSE_LOCATION` | Approximate location for prayer times |
| `ACCESS_FINE_LOCATION` | Precise location for prayer times when allowed |

Location is optional. The app does not request contacts, camera, microphone, photos, health-connect, advertising ID, or background location.

Step sensor and foreground service permissions are **not** enabled in Phase 1.

---

## 17. Privacy and security

### Local-first

- No account.
- No backend.
- No cloud sync.
- No analytics.
- No advertising.
- No third-party tracking SDK.

### Location

- Coordinates are stored locally.
- Prayer times are calculated on-device.
- Coordinates are not transmitted.
- Location can be denied; the rest of the app still works.

### Backups

- JSON is unencrypted.
- The user chooses where to save or share it.
- The app does not upload backups.
- The user is responsible for deleting exported copies.

### Data deletion

- Settings → Delete all data.
- Uninstall removes local storage according to OS behaviour.
- No server copy exists.

### Health disclaimer

The app is educational, not a medical device. HOMA-IR, TG/HDL, and phase language are estimates. The app does not diagnose, treat, cure, or prevent disease. Users on glucose-lowering medication, pregnant or breastfeeding users, people with type 1 diabetes, a history of eating disorders, kidney/liver disease, or underweight users should consult a clinician before fasting.

---

## 18. Build and release guide

### Prerequisites

- Node.js and pnpm
- Java 21
- Android SDK with build-tools and platform 37
- Android keystore configured in `android/keystore.properties`

### Web

```bash
pnpm install
pnpm dev
pnpm build
pnpm preview
```

### Android debug

```bash
pnpm build
npx cap sync android
cd android
./gradlew assembleDebug
```

### Android release

```bash
pnpm build
npx cap sync android
cd android
./gradlew assembleRelease bundleRelease
```

Outputs:

```text
android/app/build/outputs/apk/release/app-release.apk
android/app/build/outputs/bundle/release/app-release.aab
```

### Version bump checklist

Update all of:

- `package.json` → `version`
- `android/app/build.gradle` → `versionCode`, `versionName`
- onboarding badge and About copy in `src/i18n/en.ts` and `src/i18n/id.ts`
- README and launch docs
- release artifact names
- website version, SHA-256, and APK link

### Signing

- Read from `android/keystore.properties` (gitignored).
- If missing, the project falls back to debug signing for local builds.
- Never commit the keystore or passwords.
- Play App Signing may re-sign the AAB; direct APK users may need one reinstall when moving to the Play version.

### Publish checklist

- [ ] Build APK/AAB
- [ ] Verify version code/name
- [ ] Verify SHA-256
- [ ] Install on a physical device
- [ ] Test onboarding, fasting, target, prayer, meals, Move, labs, SOS, backup
- [ ] Test widget after re-adding
- [ ] Update privacy/Data safety
- [ ] Upload AAB to Play Console
- [ ] Complete health declaration and content rating
- [ ] Run closed test

---

## 19. Install and update guide

### Direct APK

1. Download `MetabolicReset-1.6.0.apk`.
2. Allow installation from unknown sources for the browser/file manager.
3. Open the APK and install.
4. Open the app once after updating so the widget snapshot is refreshed.
5. Remove and re-add the 4×3 widget after a widget layout change.

### Update over an existing install

- Package ID remains `com.chandraokta.resetmetabolisme`.
- The release key remains the same.
- Data is preserved when updating with the same signature.
- Android may warn about unknown sources; that is expected for direct APK distribution.
- Play Protect may ask for confirmation; the APK is signed with the project release key.

### Play version

The AAB is ready but not submitted. Play App Signing may use a different signing key; users moving from direct APK to Play may need to export a backup, uninstall, install from Play, and restore.

---

## 20. Testing and QA

### Completed

- TypeScript typecheck.
- Vite production build.
- Android release APK/AAB build.
- Browser UI tests for:
  - Move tab,
  - workout sheet,
  - prayer sheet,
  - recommended menus,
  - fasting target,
  - widget mockup.
- APK resource inspection:
  - package and version,
  - app label,
  - location permissions,
  - widget resources.
- Download tests:
  - site APK,
  - Cloudflare mirror,
  - GitHub release asset.

### Still needed on physical devices

- Step counter is not implemented; no sensor test.
- GPS prayer times on real Android devices.
- Exact alarms on Samsung/Xiaomi/Oppo battery savers.
- Widget 4×3 on Pixel/Samsung/Xiaomi launchers.
- Reboot behaviour for reminders.
- Backup/restore across devices.
- Play pre-launch report.

---

## 21. Known limitations and risks

1. **Manual steps only.** No automatic pedometer or Health Connect yet.
2. **Android only.** No iOS build; APK cannot be installed on iPhone.
3. **No Play listing.** Play Console account and closed testing are pending.
4. **Direct APK distribution.** Requires unknown-source permission and manual updates.
5. **The ongoing notification uses a foreground service.** Some OEM battery savers may stop it; the service declares the `specialUse` type for Play review.
6. **Prayer times depend on method and device timezone.** Local mosque practice may differ.
7. **No adhan audio.** Only schedule and target.
8. **Widget needs re-adding after layout changes.** Launchers cache widget frames.
9. **Exact alarms may be restricted.** Battery optimisation can delay reminders.
10. **Lab formulas are estimates.** HOMA-IR and TG/HDL are not diagnoses.
11. **Exercise program is educational.** It is not individualized rehabilitation or medical clearance.
12. **No cloud backup.** A lost device can lose data unless a JSON backup was exported.
13. **Public legal drafts need counsel review** before commercial launch.

---

## 22. Roadmap

### Phase 2 — automatic movement

- Native `TYPE_STEP_COUNTER` plugin.
- Foreground service with persistent notification.
- Daily rollover and reboot handling.
- Permission flow for `ACTIVITY_RECOGNITION`.
- Optional Health Connect sync.
- Step widget.
- Adaptive step goals based on baseline.

### Play launch

- Create Play Console account.
- Complete identity and payments.
- Upload AAB.
- Complete Health apps declaration and Data safety.
- Closed test with 12 testers for 14 days.
- Fix pre-launch report items.
- Production rollout.

### Later

- Prayer notifications/adhan audio (optional).
- Exportable PDF reports.
- More exercise progressions.
- Localization review by native speakers.
- Accessibility audit.

---

## 23. Troubleshooting

### APK will not download

- Open the link in Chrome, not WhatsApp/Instagram/Facebook in-app browser.
- Use the site-hosted APK, not a GitHub redirect.
- Try mobile data or disable VPN/adblock.
- Check storage.
- Use the file card in chat if available.

### APK installs but widget is stale

- Open the app once.
- Remove the old widget.
- Re-add **Metabolic Reset** at 4×3.
- Check Settings → version.

### Prayer times are wrong

- Refresh location.
- Check the selected method.
- Check Asr school.
- Check Maghrib safety margin.
- Confirm device timezone.
- Compare with the local mosque; methods can differ by a few minutes.

### Steps are not automatic

Expected in Phase 1. Enter steps manually in Move. Phase 2 will add the sensor.

### Reminders are late

- Allow notifications.
- Allow Alarms & reminders.
- Disable battery optimisation for the app.
- Reopen the app after reboot.

### Widget is clipped

- Remove and re-add at 4×3.
- Check launcher grid size.
- Report launcher name and phone model.

---

## 24. Screenshots and public links

### Screenshots

- Today:
  <https://chandraokta.github.io/reset-metabolisme-legal/assets/screens/en-01-today.jpg>
- Progress:
  <https://chandraokta.github.io/reset-metabolisme-legal/assets/screens/en-02-progress.jpg>
- Meals:
  <https://chandraokta.github.io/reset-metabolisme-legal/assets/screens/en-03-meals.jpg>
- SOS:
  <https://chandraokta.github.io/reset-metabolisme-legal/assets/screens/en-04-sos.jpg>
- Widget:
  <https://chandraokta.github.io/reset-metabolisme-legal/assets/widget-single.png>
- Feature graphic:
  <https://chandraokta.github.io/reset-metabolisme-legal/assets/og.png>

### Links

| Item | URL |
|---|---|
| Product site | https://chandraokta.github.io/reset-metabolisme-legal/ |
| Privacy policy | https://chandraokta.github.io/reset-metabolisme-legal/privacy.html |
| Terms | https://chandraokta.github.io/reset-metabolisme-legal/terms.html |
| Medical disclaimer | https://chandraokta.github.io/reset-metabolisme-legal/medical-disclaimer.html |
| Public APK release | https://github.com/chandraokta/reset-metabolisme-releases/releases |
| Support | Acanokta@gmail.com |

---

## 25. Credits and licenses

### Application

- App name: **Metabolic Reset: Weight Loss**
- Developer: **Chandra Okta**, Indonesia
- Source code: private
- Package: `com.chandraokta.resetmetabolisme`

### Major libraries

| Library | License |
|---|---|
| React / React DOM | MIT |
| Capacitor Core / Android | MIT |
| Capacitor App | MIT |
| Capacitor Filesystem | MIT |
| Capacitor Local Notifications | MIT |
| Capacitor Share | MIT |
| Capacitor Splash Screen | MIT |
| Capacitor Status Bar | MIT |
| Capacitor Geolocation | MIT |
| adhan | MIT |
| Lucide React | ISC |
| Tailwind CSS | MIT |
| Vite | MIT |
| TypeScript | Apache-2.0 |
| Fontsource packages | MIT (package code) |
| Inter / Plus Jakarta Sans | SIL Open Font License 1.1 |

### Dataset reference

- `id_recipe` Indonesian recipe dataset
- GitHub: <https://github.com/sultanbst123/Hugging-Face-indo>
- Hugging Face: <https://huggingface.co/datasets/Sultannn/id_recipe>
- License: **MIT**

The menu structure was referenced from this dataset. The plates shipped in the app are simplified original adaptations; raw recipe text is not redistributed.

### Artwork

The app icon, splash screen, widget artwork, and feature graphic were created for this project.

---

## 26. Changelog

### v1.6.0 — Live fasting notification (current)

- Ongoing Android notification with a native chronometer.
- Current fasting phase and next phase in the notification.
- Foreground service keeps the timer alive when the app is closed.
- Silent low-priority channel; separate Maghrib alarm.
- Requires notification permission.

### v1.5.0 — Fajr–Maghrib fast

- One-tap Muslim fast from Fajr to Maghrib.
- Timer starts at Fajr, target set to Maghrib.
- Auto-end at Maghrib.
- Maghrib alarm with “Puasa berakhir” copy.
- Works with the existing Prayer sheet and Maghrib target.

### v1.4.0 — Move

- Move tab.
- Manual steps, seven-day chart, editable goal.
- Four-week walking program.
- Dumbbell A/B sessions with rest timer and checklist.
- Movement data in backup.
- v1.4.0 / versionCode 16.

### v1.3.1 — Recommended plates

- Eight no-oil/no-sugar/no-flour Indonesian plates.
- Filters, ingredients, method.
- id_recipe MIT attribution.

### v1.3.0 — Adaptive widget

- Dynamic text scaling with widget height.
- Centered body between header and action.
- 4×3 layout with 180dp minimum.

### v1.2.8 — Fasting phase widget

- Current fasting phase and next phase.
- Phase boundary refresh.
- Two-line phase detail.

### v1.2.4 — Prayer times and Maghrib target

- GPS prayer times.
- Kemenag, MWL, Umm al-Qura, Karachi, Egyptian, North America, Singapore.
- Shafi/Hanafi Asr.
- Imsak, Maghrib margin.
- One-tap iftar target.

### v1.2.3 — Brand rename

- `Metabolic Reset: Weight Loss`.
- Package and data keys preserved.

### v1.2.2 — Widget schedule

- One daily anchor at a time.
- Exact schedule and target alarms.

### v1.2.1 — Initial launch package

- Signed APK/AAB.
- Play assets.
- Legal pages.
- Product site.
- Closed-testing and launch documentation.

---

## Final note

This document describes the application as built on **12 December 2026**, version **1.6.0**. It is an internal product and engineering reference, not a medical manual or a Play Store listing.

For medical questions, use a qualified clinician. For app support, use **Acanokta@gmail.com**.
