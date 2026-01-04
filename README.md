# Where2GoNashville

A multi-platform app for discovering events and nightlife in Nashville. Available as both a React Native mobile app and a React web application.

## Project Structure

- **Mobile App** (React Native + Expo) - Root directory
- **Web App** (React + Vite) - `/web` directory

## Mobile App (React Native)

### Getting Started

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Run on your device:
   - Download "Expo Go" app on your phone
   - Scan the QR code that appears in your terminal

### Building for Production

- iOS: `npm run ios`
- Android: `npm run android`

### Tech Stack

- React Native 0.74.0
- Expo ~51.0.0
- React Navigation

## Web App (React + Vite)

See the [web README](./web/README.md) for detailed instructions.

### Quick Start

```bash
cd web
npm install
npm run dev
```

### Tech Stack

- React 18
- Vite
- CSS3

## Features

Both versions include:
- **Splash Screen** - Animated loading screen
- **Onboarding** - Local/Visiting preference selection
- **Home Screen** - Quick access to main features and featured events
- **Today's Feed** - Browse events happening now, tonight, or this weekend
- **Map View** - Interactive map of events (coming soon)
- **Vibes** - Filter events by vibe (Live Music, Rooftop, Party Mode, etc.)
- **Event Details** - Detailed information about each event

