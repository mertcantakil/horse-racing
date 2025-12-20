# Horse Racing Simulation

Horse racing simulation frontend built with React + Vite + TypeScript + Tailwind.

🌐 **Live Demo**: [https://horse-raci.web.app/](https://horse-raci.web.app/)

## Features

- **20-Horse Pool**: Manage a fixed pool of 20 horses with unique colors and names
- **6-Round Program**: 10 horses per round (distances: 1200m, 1400m, 1600m, 1800m, 2000m, 2200m)
- **Live Race Simulation**: Animated horse movement and real-time position tracking
- **Auto-Progress**: Automatic progression between rounds with 5-second countdown
- **Results Tracking**: Automatic results after each round with position flags
- **Internationalization**: English/Turkish language support (EN/TR)
- **Mock API**: Vite plugin-based mock API for development
- **Zustand State Management**: Global state handling
- **Responsive Design**: Clean, modern UI with dark theme; mobile friendly

## Tech Stack

- **React 18** - UI framework
- **Vite** - Build tool with mock API plugin
- **TypeScript** - Type safety with strict mode
- **Tailwind CSS** - Utility-first CSS framework
- **Zustand** - Lightweight state management
- **Zod** - Schema validation and type inference
- **i18n** - Custom internationalization system

## Setup

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Production build
npm run build

# Preview the build
npm run preview

# Run tests
npm test

# Run tests with UI
npm run test:ui

# Run tests with coverage
npm run test:coverage
```

## Mock API

In development mode, the app uses a Vite plugin-based mock API (`vite.config.ts`). The mock API simulates network delays and generates random horse data. See `src/mocks/mockData.ts` for data generators.

## Project Structure

```
src/
├── api/             # API client functions
├── components/      # UI components (panel-based structure)
│   ├── common/      # Reusable components (Button, LanguageToggle)
│   ├── Header/      # Header controls (Controls, RaceButton, GenerateButton)
│   ├── HorseListPanel/  # Horse list panel
│   ├── ProgramPanel/    # Program panel with components
│   ├── RacePanel/       # Race track panel with components
│   └── ResultsPanel/    # Results panel with components
├── engine/          # Race simulation logic
├── i18n/            # Internationalization (EN/TR translations)
├── mocks/           # Mock data generators
├── shared/          # Shared utilities and constants
│   ├── constants/   # Constants (horses, race config, colors)
│   ├── models/      # Zod schemas and type definitions
│   └── utils/       # Utility functions (colors, formatters)
├── store/           # Zustand stores (race, locale)
├── App.tsx          # Root component
└── main.tsx         # Entry point
```

## Usage

1. **Load Horses**: Horses load automatically on page open
2. **Generate Program**: Click "Generate Program" to create a 6-round program
3. **Start Race**: Click "Start Race" to begin the first round
4. **Watch**: Track horse progress live with real-time position updates
5. **Auto-Progress**: After each round finishes, a 5-second countdown starts automatically
6. **See Results**: Results are saved after each round with position flags (1st, 2nd, 3rd...)
7. **Language Toggle**: Switch between English and Turkish using the language toggle button

## Race Simulation Engine

The simulation lives in `src/engine/raceSimulation.ts`:

- **Speed Calculation**: Each horse's speed is based on its `condition` (1-100) with randomness
  - Condition factor: 0.7x to 1.3x (based on condition value)
  - Random factor: 0.9x to 1.1x (per tick)
  - Formula: `speed = baseTickProgress × conditionFactor × randomFactor`
- **Tick Rate**: ~30 FPS (33ms intervals)
- **Finish Detection**: Round ends when all 10 horses finish
- **Position Tracking**: Real-time progress updates (0.0 to 1.0)
- **Order Stability**: Horses maintain program order; finish positions are tracked separately

## State Management

**Race Store** (`src/store/useRaceStore.ts`) manages:
- `horses`: Horse list (20 horses)
- `program`: Race program (6 rounds)
- `raceStatus`: Race state (`idle` | `running` | `paused` | `finished`)
- `currentRoundIndex`: Active round index (-1 when no round active)
- `positions`: Horse progress map (horseId → 0.0-1.0)
- `results`: Round results map (roundNumber → FinishOrder[])
- `countdown`: Countdown between rounds (5, 4, 3, 2, 1, null)
- `simulation`: Active race simulation instance
- `loading`: Loading state for async operations
- `error`: Error message if any

**Locale Store** (`src/store/useLocaleStore.ts`) manages:
- `locale`: Current language (`en` | `tr`)
- `setLocale`: Function to change language

## TypeScript

Strict mode enabled. Types are organized as follows:

- **`src/shared/models/schemas.ts`**: Zod schemas for runtime validation (Horse, Round, FinishOrder, GenerateProgramRequest)
- **`src/shared/models/types.ts`**: Type-only definitions (RaceStatus)
- Types are inferred from Zod schemas for single source of truth

## Internationalization

The app supports English and Turkish languages:
- Translation files: `src/i18n/en.json` and `src/i18n/tr.json`
- Custom hook: `useTranslation()` for accessing translations
- Language toggle in header

## Testing

The project uses **Vitest** for unit testing:

- **Test files**: Located in `__tests__` folders next to source files
- **Test coverage**: Includes utilities, mock data generators, race simulation engine, and constants
- **Run tests**: `npm test` or `npm run test:ui` for interactive UI
- **Coverage**: `npm run test:coverage` to generate coverage reports

### Test Structure

```
src/
├── shared/
│   ├── utils/__tests__/     # Utility function tests
│   └── constants/__tests__/ # Constants tests
├── mocks/__tests__/         # Mock data generator tests
└── engine/__tests__/         # Race simulation engine tests
```

## License

MIT

