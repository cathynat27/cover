# Yo Care Mobile App - Project Structure

## Table of Contents
- [Project Overview](#project-overview)
- [Technology Stack](#technology-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Architecture Patterns](#architecture-patterns)
- [Development Guidelines](#development-guidelines)
- [Known Issues](#known-issues)
- [Scripts](#scripts)

---

## Project Overview

**Yo Care** is a mobile healthcare application built with React Native and Expo. The project uses file-based routing with Expo Router and follows a feature-based architecture for scalability.

- **App Name**: Yo Care
- **Package**: com.mobiklinic.yocare
- **Version**: 1.0.0
- **Platform Support**: iOS, Android

---

## Technology Stack

### Core Framework
- **React**: 19.1.0
- **React Native**: 0.81.5
- **Expo**: ~54.0.25
- **TypeScript**: ~5.9.2

### Navigation & Routing
- **Expo Router**: ~6.0.15 (File-based routing)
- **Bottom Tabs**: ^7.4.0 (Tab navigation)

### UI & Styling
- **Expo Image**: ~3.0.10 (Optimized image component)
- **Expo Vector Icons**: ^15.0.3 (Icon library)
- **Expo Symbols**: ~1.0.7 (SF Symbols for iOS)
- **Theme**: Custom theme system with light/dark mode support

### State Management & Animations
- **React Native Reanimated**: ~4.1.1 (Animations)
- **React Native Gesture Handler**: ~2.28.0 (Gesture handling)
- **React Native Worklets**: 0.5.1 (JS worklets for animations)

### Developer Tools
- **ESLint**: ^9.25.0 (Code linting)
- **TypeScript**: Strict mode enabled
- **Expo Dev Tools**: Integrated development environment

---

## Project Structure

```
yocare/
│
├── app/                       # Expo Router App Directory (File-based routing)
│   ├── _layout.tsx            # Root layout with theme provider
│   ├── modal.tsx              # Modal screen example
│   │
│   ├── (auth)/                 # Authentication group (Stack layout)
│   │   ├── _layout.tsx         # Auth layout
│   │   ├── login.tsx           # Login screen
│   │   └── register.tsx        # Register screen
│   │
│   └── (tabs)/                 # Tab-based navigation group
│       ├── _layout.tsx         # Tab bar configuration
│       └── index.tsx           # Home screen (default tab)
│
├── src/                         # Source Code Directory
│   │
│   ├── api/                     # API Layer
│   │   └── client.ts           # HTTP client with fetch wrapper
│   │
│   ├── components/              # Reusable Components
│   │   ├── haptic-tab.tsx      # Tab with haptic feedback
│   │   ├── themed-text.tsx     # Text with theme support
│   │   ├── themed-view.tsx     # View with theme support
│   │   ├── shared/             # Shared cross-feature components
│   │   └── ui/                 # UI primitives
│   │       ├── icon-symbol.tsx
│   │       └── icon-symbol.ios.tsx
│   │
│   ├── constants/               # App Constants
│   │   └── theme.ts            # Colors, fonts, and theme definitions
│   │
│   ├── features/                # Feature Modules
│   │   ├── auth/               # Authentication feature
│   │   │   ├── components/     # Auth-specific components
│   │   │   ├── hooks/          # Auth-specific hooks
│   │   │   └── utils/          # Auth utilities
│   │   │
│   │   └── profile/            # User profile feature
│   │       ├── components/     # Profile-specific components
│   │       ├── hooks/          # Profile-specific hooks
│   │       └── utils/          # Profile utilities
│   │
│   ├── hooks/                   # Global Custom Hooks
│   │   ├── use-color-scheme.ts # System color scheme detection
│   │   └── use-theme-color.ts  # Theme color resolver
│   │
│   └── utils/                   # Utility Functions
│       └── (empty - for global utilities)
│
├── assets/                      # Static Assets
│   └── images/                 # App icons, splash screens, images
│       ├── icon.png            # App icon
│       ├── splash-icon.png     # Splash screen icon
│       ├── favicon.png         # Web favicon
│       └── android-icon-*.png  # Android adaptive icons
│
├── scripts/                     # Build Scripts
│   └── reset-project.js        # Reset project to blank state
│
├── app.json                     # Expo configuration
├── package.json                 # Dependencies and scripts
├── tsconfig.json               # TypeScript configuration
├── eslint.config.js            # ESLint configuration
├── expo-env.d.ts               # Expo type definitions
└── README.md                    # Basic setup instructions
```

---

## Getting Started

### Prerequisites
- Node.js (v18 or higher recommended)
- npm or yarn
- Expo CLI (`npm install -g expo-cli`)
- iOS Simulator (Mac only) or Android Emulator

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd yoCare
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   # or
   npx expo start
   ```

4. **Run on specific platform**
   ```bash
   npm run android    # Android emulator
   npm run ios        # iOS simulator
   npm run web        # Web browser
   ```

## Architecture Patterns

### File-Based Routing (Expo Router)

This project uses **Expo Router** for navigation, which provides automatic routing based on the file structure:

- **`app/_layout.tsx`** - Root layout (wraps entire app)
- **`app/(auth)/`** - Route group for authentication (not shown in URL)
- **`app/(tabs)/`** - Route group for tab navigation
- **`app/[id].tsx`** - Dynamic route (e.g., `/123`)
- **`app/modal.tsx`** - Modal presentation

**Route Grouping with `()`**: Parentheses create route groups without affecting URLs.

### Feature-Based Architecture

The `src/features/` directory organizes code by domain:

```
features/
├── auth/           # Everything related to authentication
│   ├── components/ # UI components for auth screens
│   ├── hooks/      # useAuth, useLogin, etc.
│   └── utils/      # Token management, validation
│
└── profile/        # Everything related to user profiles
    ├── components/ # Profile cards, edit forms
    ├── hooks/      # useProfile, useUpdateProfile
    └── utils/      # Profile data formatting
```

### Component Organization

1. **`src/components/ui/`** - Pure, reusable UI primitives
2. **`src/components/shared/`** - Cross-feature business components
3. **`src/features/*/components/`** - Feature-specific components

### Theme System

The app supports automatic light/dark mode switching.

### API Client Pattern

Centralized API client in `src/api/client.ts`:

```typescript
// Example usage:
import { apiClient } from '@/src/api/client';

const data = await apiClient('users/profile', {
  method: 'GET',
  headers: { Authorization: `Bearer ${token}` }
});
```

---

## Development Guidelines

### Path Aliases

TypeScript is configured with path aliases for cleaner imports:

```typescript
import { Colors } from '@/src/constants/theme';
```

### Adding New Screens

1. Create a file in `app/` directory:
   ```tsx
   // app/settings.tsx
   export default function SettingsScreen() {
     return <View>...</View>;
   }
   ```

2. The route is automatically available at `/settings`

### Adding New Features

1. Create feature directory:
   ```bash
   mkdir -p src/features/notifications/{components,hooks,utils}
   ```

2. Build feature-specific components, hooks, and utilities

3. Export main functionality from an index file

### Code Style

- **Linting**: Run `npm run lint` before committing
- **TypeScript**: Use strict typing, avoid `any`
- **Component Naming**: PascalCase for components
- **File Naming**: kebab-case for files (e.g., `use-theme-color.ts`)

---

## Scripts

| Command | Description |
|---------|-------------|
| `npm start` | Start Expo development server |
| `npm run android` | Run on Android emulator |
| `npm run ios` | Run on iOS simulator |
| `npm run web` | Run in web browser |
| `npm run lint` | Run ESLint to check code quality |
| `npm run reset-project` | Reset to blank project template |

---

*Last Updated: December 4, 2025*
