# MYPA - Your Personal Assistant

## Overview
MYPA is a Progressive Web App (PWA) designed for iOS that provides voice-controlled task management, scheduling, and personalized notifications. The app features an iOS-native design aesthetic and can be installed directly to the iPhone home screen for a native-like experience.

## Project Goals
- Create a voice-first task and event management system
- Provide an iOS-native user experience on web
- Enable hands-free task creation and scheduling
- Support offline functionality and push notifications (PWA)

## Recent Changes
- **2025-10-23**: Initial project setup
  - Defined data schemas for tasks and events
  - Created iOS-inspired design system with light/dark mode support
  - Built all frontend components (tasks, calendar, voice input, settings)
  - Implemented Web Speech API integration for voice recognition
  - Created bottom tab navigation matching iOS patterns
  - Set up in-memory storage for MVP

## User Preferences
- iOS-native design aesthetic with Apple Human Interface Guidelines
- Voice-first interaction model
- Clean, minimalist interface with high contrast
- Smooth animations and transitions (250-400ms)

## Project Architecture

### Frontend Stack
- **Framework**: React with TypeScript
- **Routing**: Wouter
- **State Management**: TanStack Query for server state
- **Styling**: Tailwind CSS + Shadcn UI components
- **Voice Input**: Web Speech API (browser native)
- **Theme**: Custom iOS-inspired design system with dark mode support

### Backend Stack
- **Server**: Express.js
- **Storage**: In-memory (MemStorage) for MVP
- **Validation**: Zod schemas
- **API**: RESTful endpoints

### Data Models

#### Task
- `id`: Unique identifier
- `title`: Task name (required)
- `description`: Optional details
- `completed`: Boolean status (default: false)
- `priority`: Integer 0-3 (none, low, medium, high)
- `dueDate`: Optional deadline timestamp
- `reminderTime`: Optional reminder timestamp
- `createdAt`: Creation timestamp

#### Event
- `id`: Unique identifier
- `title`: Event name (required)
- `description`: Optional details
- `startTime`: Start timestamp (required)
- `endTime`: End timestamp (required)
- `location`: Optional location string
- `createdAt`: Creation timestamp

### Key Features
1. **Voice Input**: Uses Web Speech API for hands-free task/event creation
2. **Task Management**: Create, complete, edit, and delete tasks with priority levels
3. **Calendar View**: Week navigator with day-by-day event display
4. **Smart Filtering**: View tasks by all, today, upcoming, or completed
5. **Dark Mode**: Full support for light and dark themes
6. **PWA Support**: Installable to home screen with offline capability
7. **Responsive Design**: Mobile-first with iOS safe area support

### File Structure
```
client/
  src/
    components/
      - theme-provider.tsx (dark/light mode)
      - bottom-nav.tsx (iOS-style tab bar)
      - voice-button.tsx (microphone control)
      - task-card.tsx (task display with priority)
      - event-card.tsx (calendar event display)
      - empty-state.tsx (no data states)
      - loading-skeleton.tsx (loading states)
    hooks/
      - use-voice-recognition.ts (Web Speech API wrapper)
    pages/
      - tasks.tsx (main task list with filters)
      - calendar.tsx (week view with events)
      - voice.tsx (voice input interface)
      - settings.tsx (app configuration)
    lib/
      - queryClient.ts (TanStack Query config)
server/
  - storage.ts (in-memory data storage)
  - routes.ts (API endpoints)
shared/
  - schema.ts (TypeScript types and Zod schemas)
```

### API Endpoints
All endpoints prefixed with `/api`:
- `GET /api/tasks` - List all tasks
- `POST /api/tasks` - Create new task
- `PATCH /api/tasks/:id` - Update task
- `DELETE /api/tasks/:id` - Delete task
- `PATCH /api/tasks/:id/toggle` - Toggle task completion
- `GET /api/events` - List all events
- `POST /api/events` - Create new event
- `PATCH /api/events/:id` - Update event
- `DELETE /api/events/:id` - Delete event

### Design System
- **Colors**: iOS blue primary (220 90% 56%), iOS system grays
- **Typography**: System fonts (-apple-system, SF Pro Display)
- **Spacing**: Tailwind scale (2, 4, 6, 8, 12, 16, 20)
- **Border Radius**: Rounded corners (0.375rem)
- **Shadows**: Subtle elevation for cards and buttons
- **Animations**: 250-400ms transitions for feedback

### Voice Commands (Planned)
- "Add task: [task name]"
- "Schedule [event] at [time]"
- "Remind me to [task] at [time]"
- "Mark [task] as complete"
- Natural language processing for dates/times

## Current State
The frontend is fully implemented with:
- Complete component library
- iOS-native design system
- Voice recognition integration
- All page layouts and navigation
- Theme switching (light/dark)
- Responsive mobile-first design

Next steps:
- Implement backend API endpoints
- Connect frontend to backend
- Add voice command processing
- Implement push notifications
- Add data persistence

## Development Notes
- Uses Web Speech API (Chrome, Safari, Edge support required)
- PWA manifest configured for iOS home screen installation
- Safe area insets for iPhone notch/bottom bar
- Follows Apple Human Interface Guidelines
- All interactive elements meet 44x44px minimum tap target
