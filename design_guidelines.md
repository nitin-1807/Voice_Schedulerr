# MYPA Design Guidelines

## Design Approach
**Selected Framework:** Apple Human Interface Guidelines with iOS productivity app influences (Reminders, Calendar, Things)
**Rationale:** Utility-focused productivity app requiring familiarity, efficiency, and native iOS feel for seamless user experience

## Core Design Principles
1. **Voice-First Interface:** Design assumes voice as primary input with touch as secondary
2. **Glanceable Information:** Tasks and schedules visible at a glance
3. **iOS Native Feel:** Familiar patterns for iOS users transitioning to PWA
4. **Minimal Friction:** One-tap/one-voice-command actions wherever possible

## Color Palette

**Light Mode:**
- Primary: 220 90% 56% (iOS blue for interactive elements)
- Background: 0 0% 100% (pure white)
- Surface: 220 20% 97% (subtle gray for cards)
- Text Primary: 220 20% 18%
- Text Secondary: 220 10% 45%
- Success: 142 71% 45% (iOS green)
- Warning: 38 92% 50% (iOS orange)
- Error: 4 90% 58% (iOS red)

**Dark Mode:**
- Primary: 220 90% 66% (brighter blue)
- Background: 220 15% 10% (deep charcoal)
- Surface: 220 15% 15% (elevated surface)
- Text Primary: 0 0% 95%
- Text Secondary: 220 5% 65%
- Success: 142 71% 55%
- Warning: 38 92% 60%
- Error: 4 90% 68%

## Typography
**Font Family:** -apple-system, BlinkMacSystemFont, 'SF Pro Display', system-ui, sans-serif

**Scale:**
- Hero/Voice Feedback: text-4xl (36px), font-bold
- Page Titles: text-2xl (24px), font-semibold
- Section Headers: text-lg (18px), font-semibold
- Body/Tasks: text-base (16px), font-normal
- Captions/Metadata: text-sm (14px), font-normal
- Micro-copy: text-xs (12px), font-normal

## Layout System
**Spacing Units:** Tailwind primitives of 2, 4, 6, 8, 12, 16, 20
- Tight spacing: p-2, gap-2 (card interiors)
- Standard spacing: p-4, gap-4 (list items)
- Section spacing: p-6, gap-6 (between sections)
- Page margins: p-8 (main containers)
- Large spacing: py-12, py-16 (section separators)

**Container Strategy:**
- Mobile: Full width with px-4 side padding
- Max-width: max-w-2xl for optimal task list reading
- Safe area respect: iOS notch and bottom bar consideration

## Component Library

**Navigation:**
- Fixed bottom tab bar (iOS style) with 4 primary sections: Tasks, Calendar, Voice, Settings
- Tab icons use consistent 24px size with active state color and subtle scale
- Page headers with title, optional back button, and action buttons

**Voice Interface:**
- Floating voice button: Large circular FAB (w-16 h-16) with microphone icon
- Active state: Pulsing animation with waveform visualization
- Voice feedback: Toast-style confirmation with spoken text display

**Task Cards:**
- Rounded containers (rounded-xl) with subtle shadow
- Checkbox (24px) on left, task text center, time/tags right
- Swipe actions: Complete (green), Delete (red)
- Priority indicator: Colored left border (4px width)
- Tap expands card to show details and edit options

**Calendar View:**
- Week strip at top showing 7 days with today highlighted
- Day view: Hourly timeline with task blocks
- Month view: Grid with dot indicators for scheduled days
- Event cards: Compact with start time, title, duration

**Input Fields:**
- iOS-style rounded inputs (rounded-lg) with subtle borders
- Focus state: Primary color border with slight elevation
- Voice input button integrated into text fields
- Clear/dismiss buttons on right side

**Buttons:**
- Primary: Filled with primary color, rounded-xl, px-6 py-3
- Secondary: Outline with primary color, same sizing
- Tertiary: Text only with primary color
- Destructive: Red color for delete actions

**Lists:**
- Grouped style with subtle dividers between items
- Section headers with uppercase text-xs
- Pull-to-refresh indicator at top
- Empty states with illustration + call-to-action

**Notifications:**
- Banner style at top (iOS notification appearance)
- Toast style for quick confirmations (bottom-center)
- Badge counts on tab icons for pending items

**Modals/Sheets:**
- Bottom sheet style (iOS native feel) with drag handle
- Backdrop blur effect when active
- Smooth slide-up animation (300ms ease-out)

## Screen Layouts

**Home/Tasks Screen:**
- Status bar aware header with greeting and date
- Voice activation button prominently placed (top-right)
- Quick filters: All, Today, Upcoming, Completed (horizontal scroll)
- Task list grouped by date/priority
- Empty state with voice prompt suggestion

**Calendar Screen:**
- Week navigator with current day highlight
- Timeline view with 30-minute increments
- Event cards inline with timeline
- "Add Event" voice button floating

**Voice Screen:**
- Full-screen modal with waveform visualization
- Transcribed text display in real-time
- Suggested commands at bottom
- Recent voice interactions history

**Settings Screen:**
- Grouped list style (iOS Settings app)
- Sections: Notifications, Voice, Appearance, Data
- Toggle switches for preferences
- Version info at bottom

## Animations
Use sparingly for feedback and transitions:
- Page transitions: Slide animations (250ms)
- Task completion: Checkmark scale + fade-out (400ms)
- Voice activation: Pulse effect on button
- Pull-to-refresh: Native iOS spinner

## Images
No decorative hero images needed. Icon-based interface only:
- Voice microphone icon (primary interaction)
- Calendar/clock icons for scheduling features
- Checkmark icons for task completion
- Settings gear icon
- Tab bar icons (outline style when inactive, filled when active)

All icons from Heroicons library (24px outline for most, 20px for secondary actions)

## Accessibility
- High contrast ratios (WCAG AAA)
- Voice commands as primary navigation
- Large tap targets (min 44x44px)
- VoiceOver/screen reader labels on all interactive elements
- Haptic feedback on interactions
- Reduced motion support
- Dynamic type support for text scaling