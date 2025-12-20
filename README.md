# Horse Racing Game

Horse racing simulation frontend built with React + Vite + TypeScript + Tailwind.

## Features

- **20-Horse Pool**: Manage a fixed pool of 20 horses
- **6-Round Program**: 10 horses per round (distances: 1200m, 1400m, 1600m, 1800m, 2000m, 2200m)
- **Live Race Simulation**: Animated horse movement and real-time position tracking
- **Results**: Automatic results after each round
- **Mock Data**: Direct mock data in development mode
- **Zustand State Management**: Global state handling
- **Responsive Design**: Clean, modern UI; mobile friendly

## Tech Stack

- **React 18** - UI framework
- **Vite** - Build tool
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Zustand** - State management
- **Mock Data** - Direct mock data in development mode
- **Zod** - Schema validation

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
```

## Mock Data

In development mode the app uses direct mock data. See `src/api/mockData.ts` for generators.

### Using Seeds

You can generate deterministic data with a seed:

```typescript
// Same seed → same horses and program
await fetchHorses(12345);
await generateProgram({ horseIds: [1,2,3,...], seed: 12345 });
```

## Project Structure

```
src/
├── domain/          # Domain types and Zod schemas
├── api/             # API client functions
├── store/           # Zustand store
├── engine/          # Race simulation logic
├── components/      # UI components
│   ├── HorseListPanel.tsx
│   ├── ProgramPanel.tsx
│   ├── RaceTrack.tsx
│   ├── Controls.tsx
│   └── ResultsPanel.tsx
├── App.tsx          # Root component
└── main.tsx         # Entry point
```

## Usage

1. **Load Horses**: Horses load automatically on page open
2. **Generate Program**: Click "Generate Program" to create a 6-round program
3. **Start Race**: Click "Start Race" to begin
4. **Watch**: Track horse progress live
5. **See Results**: Results are saved after each round

## Race Simulation Engine

The simulation lives in `src/engine/raceSimulation.ts`:

- Each horse’s speed is tied to its `condition`
- ~60 FPS tick rate
- Round ends after the first 10 finish
- Positions update in real time

## State Management

Zustand store (`src/store/useRaceStore.ts`) manages:

- `horses`: Horse list
- `program`: Race program
- `raceStatus`: Race state (idle | running | paused | finished)
- `currentRoundIndex`: Active round index
- `positions`: Horse progress (0-1)
- `results`: Round results

## TypeScript

Strict mode enabled. Types are defined in `src/shared/models/schemas.ts` (with Zod validation) and `src/shared/models/types.ts` (type-only definitions).

## License

MIT

