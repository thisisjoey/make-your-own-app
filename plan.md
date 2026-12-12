# V1 Plan: Block-Based App Maker for Android (no AI)

> Working name: **[AppName]** (placeholder). Do not use "Lego" in the product name, package name or store listing; it is a trademark.

## 0. Instructions for Claude Code

- Read this whole file before writing any code.
- Build **one milestone at a time** (section 9). Finish its acceptance checks before starting the next.
- After each milestone, update the "Status" line in section 9 and note any decisions in section 12.
- Ask before adding any dependency that is not listed in section 3.
- Never add a permission to the manifest that is not listed in section 6. Some phone permissions get an app rejected from Google Play.
- Keep every phone feature behind the `Capability` interface (section 5). Adding a new block should mean adding one capability file plus registering it, nothing else.
- Write unit tests for the engine (interpreter) from Milestone 2 onward.

---

## 1. What we are building

A phone app where anyone can build their own small app by snapping blocks together, **with no coding and no AI**. Each block controls something on the phone: vibration, flashlight, compass, gyroscope, notifications, wallpaper, calls, messages, sounds, timers and more.

Example of a user-made app ("Shake for SOS"):

```
WHEN  phone is shaken
DO    vibrate 1 second
      turn flashlight on
      open SMS to "Papa" with text "I need help"
```

The user then names it, picks an icon and colours, and can:
- run it inside our app,
- **pin it to the home screen with its own name and icon**, so it feels like a real app,
- share it with friends (Milestone 7).

### Goals for v1
- Fun, fast and impressive: a first app made in under 2 minutes using a template.
- Works fully offline.
- Hindi and English UI.
- Lays the foundation (project format, engine, capability registry) for the long-term platform: sharing, a feed, remixing, earning and AI building later.

### Not in v1
- AI of any kind.
- Free-form layout or deep design customisation (v1 uses fixed layouts with themes).
- Exporting a standalone APK or publishing to Play Store.
- Accounts, a public gallery, payments.
- Background triggers while the app is closed (except scheduled notifications).

---

## 2. Core idea: user apps are data, not code

A user-made app is a **JSON project file**. Our app contains a **runtime engine** that reads the JSON and runs it. We never generate or download executable code.

Why:
- Google Play restricts apps that download and run code. Interpreting our own data format is safe.
- Projects are tiny, easy to save, copy, share and remix.
- Every block is tested once by us, so user apps cannot "break" in strange ways.

---

## 3. Tech stack

| Area | Choice |
|---|---|
| Language | Kotlin |
| UI | Jetpack Compose, Material 3 |
| Min SDK | 26 (Android 8.0) |
| Target SDK | The latest level Google Play currently requires (check before release) |
| Architecture | MVVM, single activity, Compose Navigation |
| DI | Hilt |
| Storage | Room (project index) + JSON files for project content |
| Serialization | kotlinx.serialization |
| Background | WorkManager (scheduled notifications only) |
| Images | Coil |
| Tests | JUnit, Turbine, Compose UI tests |

Module layout:

```
:app              Activity, navigation, DI setup
:core:model       Project schema (data classes + JSON)
:core:engine      Interpreter: events, variables, block execution
:core:capability  Capability interface + registry
:capabilities     One file per phone feature (vibrate, torch, compass, ...)
:feature:home     My apps list, templates
:feature:editor   Block editor, screen designer, app settings
:feature:runtime  Runs a project full-screen
:core:ui          Theme, shared components, block visuals
:core:storage     Room, file IO, import/export
```

---

## 4. Project schema (v1)

```json
{
  "schemaVersion": 1,
  "id": "uuid",
  "name": "Shake for SOS",
  "icon": { "type": "emoji", "value": "🆘" },
  "theme": { "preset": "sunset", "font": "rounded" },
  "requiredCapabilities": ["sensor.shake", "vibrate", "torch", "sms.compose"],
  "variables": [ { "name": "count", "type": "number", "initial": 0 } ],
  "screens": [
    {
      "id": "main",
      "layout": "column",
      "components": [
        { "id": "title", "type": "text", "props": { "text": "Shake if you need help", "size": "xl" } },
        { "id": "btnTest", "type": "button", "props": { "label": "Test" } }
      ]
    }
  ],
  "scripts": [
    {
      "trigger": { "type": "sensor.shake", "params": { "sensitivity": "medium" } },
      "actions": [
        { "type": "vibrate", "params": { "ms": 1000 } },
        { "type": "torch.set", "params": { "on": true } },
        { "type": "sms.compose", "params": { "to": "+91XXXXXXXXXX", "text": "I need help" } }
      ]
    },
    {
      "trigger": { "type": "component.tap", "params": { "componentId": "btnTest" } },
      "actions": [ { "type": "vibrate", "params": { "ms": 200 } } ]
    }
  ]
}
```

Rules:
- Every field must survive save, load, export and import without loss (round-trip tests).
- `schemaVersion` must be checked on load, with a migration function per version.
- Param values may be literals or expressions referencing variables or sensor values, e.g. `{ "var": "count" }`, `{ "sensor": "compass.heading" }`.

---

## 5. The block model (the "lego")

### Block types
1. **Triggers** (WHEN): start a script.
2. **Actions** (DO): do something on the phone or in the app.
3. **Logic**: if / else, repeat N times, wait, set variable, change variable by, math, compare, random number, join text.
4. **Values**: live readings (compass heading, tilt, battery, time) usable inside any action param.
5. **Components**: UI pieces on the screen.

### Capability interface

Every phone feature is a capability. Sketch:

```kotlin
interface Capability {
    val id: String                       // "vibrate", "torch.set", "sensor.shake"
    val kind: Kind                       // TRIGGER, ACTION, VALUE
    val permissions: List<String>        // runtime permissions needed, if any
    val paramSpec: List<ParamSpec>       // drives the editor UI for this block
    val labelRes: Int                    // localized name
    val category: Category               // Sensors, Feedback, Communication, Screen, Media, Logic...

    // ACTION
    suspend fun execute(ctx: RunContext, params: ResolvedParams) {}

    // TRIGGER
    fun observe(ctx: RunContext, params: ResolvedParams): Flow<TriggerEvent> = emptyFlow()

    // VALUE
    fun read(ctx: RunContext): Flow<Value> = emptyFlow()
}
```

A `CapabilityRegistry` lists all capabilities. The editor builds its block palette from the registry, and the engine looks up blocks by id. **Adding a feature = one new class + one registry line.**

### Engine rules
- Scripts run in coroutines scoped to the running project. Closing the app cancels everything and releases sensors, torch and sounds.
- Safety limits: max 1,000 steps per trigger event, max loop count 1,000, minimum wait 50 ms inside loops, max 1 notification per 5 seconds per project, max continuous vibration 5 seconds.
- An error in one action shows a friendly message on the runtime screen and stops that script only, never crashes the app.
- Sensor triggers are throttled (e.g. shake debounce 800 ms).

---

## 6. Phone features in v1 and the Google Play rules for each

**Important:** Google Play restricts SMS and Call Log permissions to default SMS/dialer apps. So v1 sends messages and calls through **intents** (they open the phone's own SMS or dialer app pre-filled). The user taps send. This needs no restricted permission.

| Category | Block | How | Permission |
|---|---|---|---|
| Feedback | Vibrate (ms), vibration pattern, haptic tick | `VibratorManager`, `VibrationEffect` | VIBRATE (normal) |
| Feedback | Flashlight on/off/blink, SOS morse | `CameraManager.setTorchMode` | none |
| Feedback | Play sound (built-in sound pack), beep, stop sound | `SoundPool` / `MediaPlayer` | none |
| Feedback | Speak text | `TextToSpeech` (Hindi + English) | none |
| Sensors | Compass heading (value), "when facing north" | Rotation vector sensor | none |
| Sensors | Tilt / gyroscope X, Y, Z (value), "when tilted left/right" | Gyroscope, accelerometer | none |
| Sensors | When shaken | Accelerometer | none |
| Sensors | When flipped face down / face up | Accelerometer | none |
| Sensors | Light level, proximity ("when phone near ear") | Light, proximity sensors | none |
| Sensors | Step count | Step counter | ACTIVITY_RECOGNITION (runtime) |
| Location | Current location, speed, "open in maps" | Fused location | ACCESS_FINE_LOCATION (runtime, only when used) |
| Communication | Open dialer with number | `ACTION_DIAL` | none |
| Communication | Compose SMS | `ACTION_SENDTO smsto:` | none |
| Communication | Compose WhatsApp message | `https://wa.me/...` intent | none |
| Communication | Compose email | `ACTION_SENDTO mailto:` | none |
| Communication | Pick a contact | Contact picker intent | none |
| Communication | Share text | `ACTION_SEND` | none |
| Notifications | Show notification now | `NotificationManagerCompat` | POST_NOTIFICATIONS (runtime, Android 13+) |
| Notifications | Schedule notification (once / daily) | WorkManager (inexact timing) | POST_NOTIFICATIONS |
| Screen | Set wallpaper (from photo or colour/gradient) | `WallpaperManager` | SET_WALLPAPER (normal) |
| Screen | Keep screen on, change app background colour | Window flags | none |
| Screen | Show toast / big popup message | Compose | none |
| Media | Pick photo, take photo | Photo picker, `TakePicture` contract | none |
| Device | Battery level (value), when charging starts | `BatteryManager` | none |
| Device | Copy text to clipboard | `ClipboardManager` | none |
| Device | Open a website | `ACTION_VIEW` | INTERNET not needed for intent |
| Device | Set alarm / timer in clock app | `AlarmClock` intents | SET_ALARM (normal) |
| Input | Speech to text (fill a variable) | `RecognizerIntent` | none |
| Time | Every N seconds, at time of day (while open), wait | Coroutines | none |

**Do not add in v1:** SEND_SMS, READ_SMS, READ_CALL_LOG, CALL_PHONE, SCHEDULE_EXACT_ALARM, SYSTEM_ALERT_WINDOW, accessibility services, background location, foreground services. Each has Play policy risk or needs a declaration. Note them in section 12 if a feature seems to need one.

Permission UX:
- Request a runtime permission only when a project that needs it is first run, with a short explanation screen in simple words ("This app uses your location to show your speed").
- Before running an **imported** project, show the list of phone features it uses and ask the user to allow it.

---

## 7. Components (UI blocks) in v1

Text, big button, icon button, image, toggle switch, slider, number counter display, text input, progress bar, **compass dial**, **spirit level bubble**, **gauge** (for speed, tilt, light), colour box, spacer.

Each component has a small fixed set of props (text, size, colour from theme, alignment). Components can be bound to a variable or a live value (e.g. gauge shows `sensor.tilt.x`).

Layouts: column, grid (2 or 3 columns), centred single item. No free positioning in v1.

Themes: 8 to 10 presets (colour palette + font + corner style), plus a custom accent colour.

---

## 8. Screens (our app's UI)

1. **Home**: "My apps" grid, a big "Create app" button, a templates row.
2. **Templates**: starter apps to open and customise (list below).
3. **Editor** with three tabs:
   - **Design**: add and arrange components, pick theme.
   - **Blocks**: list of scripts; each script is a WHEN card with DO blocks stacked under it. Add blocks from a palette grouped by category (colour-coded). Drag to reorder, tap to edit params with friendly pickers (sliders, dropdowns, contact picker), never raw text where avoidable.
   - **App info**: name, icon (emoji or photo), theme, required features summary.
4. **Runtime**: runs the project full-screen. Back button or long-press exit returns to editor/home.
5. **Pin to home screen**: uses `ShortcutManager.requestPinShortcut` with the project name and icon, which opens the runtime directly for that project.
6. **Settings**: language (English / हिंदी), about, privacy.

Design direction: bold, playful, big touch targets, chunky colourful blocks, minimal text, smooth haptics when snapping blocks. It should feel like a toy that makes real things.

### Starter templates (ship 12 to 15)
1. Compass
2. Spirit level
3. Shake to roll dice (with sound and vibration)
4. Flashlight SOS (morse)
5. Shake for SOS (example in section 1)
6. Big-button family dialer for elders
7. Water reminder (daily notifications)
8. Meditation timer with gentle vibrations
9. Daily wallpaper changer (colour gradients)
10. Tally counter with haptics
11. Speedometer (GPS)
12. Pocket detector: "phone flipped face down = silent reminder"
13. Fidget / haptic toy
14. Soundboard
15. Talking clock (speak time on tap, Hindi or English)

Each template must be a real JSON project built only with v1 blocks. If a template needs a block that does not exist, add the block, do not hard-code the template.

---

## 9. Milestones

**M1: Project skeleton.** Modules, Hilt, navigation, theme, Room, empty Home/Editor/Runtime screens, English + Hindi string resources.
- Done when: app builds, runs, navigates between screens, language switch works.
- Status: not started

**M2: Schema + engine.** Data classes, JSON round-trip, capability interface + registry, interpreter with variables, logic blocks, safety limits. Two capabilities to prove it: `vibrate` and `toast`. Button-tap trigger.
- Done when: unit tests pass for round-trip, logic, limits, error isolation; a hard-coded project with a button that vibrates runs on device.
- Status: not started

**M3: Runtime + components.** All components from section 7, layouts, themes, variable binding, live value binding.
- Done when: a hard-coded project shows every component and a counter updates on tap.
- Status: not started

**M4: Phone capabilities.** All blocks in section 6, with permission flow.
- Done when: each capability has a manual test project; tested on a real device (sensors do not work properly in the emulator). Manifest contains only allowed permissions.
- Status: not started

**M5: Block editor.** Design tab, Blocks tab, App info tab; create, edit, save, delete projects; param editors generated from `paramSpec`.
- Done when: a non-technical tester can build "Shake for SOS" from scratch in under 5 minutes without help.
- Status: not started

**M6: Templates + pin to home screen.** All templates, template gallery, duplicate a template into "My apps", home screen shortcuts.
- Done when: every template runs correctly and can be pinned with its own icon.
- Status: not started

**M7: Sharing (first network effect).** Export a project as a small file and share via WhatsApp/any app; import from file with the features-permission screen; "Made with [AppName]" credit on shared apps; remix = imported projects open as an editable copy with "remixed from" saved in the project.
- Done when: a project shared from phone A opens, runs and can be edited on phone B.
- Status: not started

**M8: Polish + release prep.** Onboarding (make your first app in 60 seconds), haptics and animations, crash-free error handling, privacy policy, Play Data safety form notes, closed testing build.
- Status: not started

---

## 10. Testing checklist

- Unit: schema round-trip, migrations, every logic block, limits, error isolation, expression evaluation.
- Instrumented: editor create/save/load, runtime renders every component.
- Real device manual pass for every capability: vibrate, torch, sounds, TTS, all sensors, location, dialer, SMS, WhatsApp, email, contacts, notifications (now and scheduled), wallpaper, photo, battery, clipboard, alarms, speech input.
- Low-end device test (2 to 3 GB RAM).
- Hindi UI pass: no text overflow, large readable text.

---

## 11. Future (do not build now, but do not block it)

- Cloud sharing links that open a web preview without installing.
- Public gallery / feed, creator profiles, follows, remix chains.
- AI: describe your app in Hindi or English and get a block project generated (the JSON schema is the AI's output format, which is why the schema must stay clean).
- Creator earnings with UPI.
- Export as standalone APK and Play Store publishing service.
- iOS.

---

## 12. Decision log

(Claude Code: add dated entries here as you make choices.)