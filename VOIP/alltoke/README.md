# AllToke - Modern VoIP Application

Welcome to AllToke, a premium VoIP application built with React Native (Expo) and NativeWind v4. This app features a clean, minimal light-mode UI inspired by modern iOS design aesthetics.

## Features

- **Crystal Clear Calls**: High-quality VoIP calling anytime, anywhere.
- **Global Connectivity**: Virtual numbers and global access.
- **Secure Messaging**: Private, encrypted text messaging and chat.
- **Modern UI**: Clean, light-theme interface with smooth NativeWind styling.
- **Wallet & Payments**: Integrated wallet for adding funds and managing subscriptions.

## Tech Stack

- **Framework**: [Expo](https://expo.dev/) (React Native)
- **Styling**: [NativeWind v4](https://www.nativewind.dev/) (Tailwind CSS)
- **Navigation**: Expo Router (File-based routing)

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server (with cache cleared to ensure NativeWind styles compile):
   ```bash
   npx expo start -c
   ```

3. Open the app on your iOS simulator, Android emulator, or physical device using the Expo Go app.

## Project Structure

- `app/`: Contains all screens and routing logic via Expo Router.
- `app/(app)`: Authenticated screens like Home, Chats, Calls.
- `assets/`: Images, icons, and fonts used in the app.
- `components/`: Reusable UI components.
- `global.css`: Core Tailwind CSS imports for NativeWind.
