# Nigerian Heroes Quotes - React Native

A quote generator app featuring inspirational quotes from Nigerian heroes and respected figures. Built with React Native and Expo.

## Tech Stack

### Core Framework
- **React Native** - Cross-platform mobile development
- **Expo** - Development platform and tooling
- **TypeScript** - Type safety

### Features & Utilities
- **React Native Animated API** - Quote transition animations
- **Expo Share API** - Share quotes
- **ScrollView** - Smooth scrolling

### Styling
- **Inline Styles** - React Native styling
- **Dynamic Theming** - Background changes with each quote

## Prerequisites

- **Node.js** (v16 or higher)
- **npm** or **yarn**
- **Expo CLI**
- **iOS Simulator** (Mac only) or **Android Emulator**
- **Expo Go app** (for physical devices)

## Setup Instructions

1. **Clone the repository**
```bash
   git clone <repository-url>
   cd expo
```

2. **Install dependencies**
```bash
   npm install
```

3. **Start the development server**
```bash
   npm start
```

4. **Run on specific platform**
```bash
   # iOS (Mac only)
   npm run ios
   
   # Android
   npm run android
   
   # Web
   npm run web
```

## Features

### Quote Generation
- Random quotes with no back-to-back repeats
- 18+ quotes from Nigerian leaders and heroes
- Prevents showing the same quote twice in a row

### Categories
- 9 categories: All, Freedom, Leadership, Courage, Wisdom, Action, Future, Hope, Service
- Filter quotes by category
- Highlighted active category

### Animations
- Fade transitions between quotes
- 5 rotating background colors
- Fixed height quote box (no weird jumps)
- Scrollable on smaller screens

### Sharing
- Share quotes via native share menu
- Includes quote text and author

## Nigerian Heroes Featured

Quotes from:
- Chinua Achebe
- Wole Soyinka
- Fela Kuti
- Nnamdi Azikiwe
- Obafemi Awolowo
- Funmilayo Ransome-Kuti
- Gani Fawehinmi
- Dora Akunyili
- Ken Saro-Wiwa
- Herbert Macaulay
- And more

## How It Works

### No Repeat Logic
```typescript
do {
  const randomIndex = Math.floor(Math.random() * filteredQuotes.length);
  newQuote = filteredQuotes[randomIndex];
} while (newQuote.text === lastQuoteText);
```
Keeps generating random quotes until it finds one different from the last.

### Background Colors
5 colors that rotate randomly:
- `#1a1a2e` - Deep Navy
- `#2d1b69` - Royal Purple
- `#1e3a5f` - Ocean Blue
- `#1a4d2e` - Forest Green
- `#4a1a3d` - Deep Magenta

### Animations
- 200ms fade out
- 400ms fade in
- Uses native driver for performance

## Scripts

- `npm start` - Start Expo dev server
- `npm run android` - Run on Android
- `npm run ios` - Run on iOS (Mac only)
- `npm run web` - Run in browser

## Project Structure
```
app/
  index.tsx         # Main component
assets/             # Images/fonts
node_modules/       # Dependencies
package.json        # Config
```

## Support

Open an issue if you run into problems.

---

**Version:** 1.0.0  
**Last Updated:** December 2025