import { create } from 'zustand';
import type { Horse, Round, FinishOrder } from '../shared/models/schemas';
import type { RaceStatus } from '../shared/models/types';
import {
  fetchHorses as apiFetchHorses,
  generateProgram as apiGenerateProgram,
} from '../api/client';
import { RaceSimulation } from '../engine/raceSimulation';

let countdownIntervalId: ReturnType<typeof setInterval> | null = null;

interface RaceStore {
  // State
  horses: Horse[];
  program: Round[];
  raceStatus: RaceStatus;
  currentRoundIndex: number;
  positions: Record<number, number>;
  results: Record<number, FinishOrder[]>;
  simulation: RaceSimulation | null;
  loading: boolean;
  error: string | null;
  countdown: number | null; // Countdown between rounds (5, 4, 3, 2, 1, null)

  // Actions
  fetchHorses: () => Promise<void>;
  generateProgramAction: () => Promise<void>;
  startRace: () => void;
  pauseRace: () => void;
  resumeRace: () => void;
  resetRace: () => void;
  updatePositions: (positions: Record<number, number>) => void;
  finishRound: (finishOrder: FinishOrder[]) => void;
  startCountdown: () => void;
}

export const useRaceStore = create<RaceStore>((set, get) => ({
  horses: [],
  program: [],
  raceStatus: 'idle',
  currentRoundIndex: -1,
  positions: {},
  results: {},
  simulation: null,
  loading: false,
  error: null,
  countdown: null,

  fetchHorses: async () => {
    const { loading, horses } = get();
    // Skip if already loading or horses are present
    if (loading || horses.length > 0) {
      console.log('fetchHorses: Already loading or horses exist', {
        loading,
        horsesCount: horses.length,
      });
      return;
    }

    console.log('fetchHorses: Starting fetch...');
    set({ loading: true, error: null });
    try {
      const fetchedHorses = await apiFetchHorses();
      console.log('fetchHorses: Success', { count: fetchedHorses.length });
      set({ horses: fetchedHorses, loading: false });
    } catch (error) {
      console.error('fetchHorses error:', error);
      set({
        error: error instanceof Error ? error.message : 'Failed to fetch horses',
        loading: false,
      });
    }
  },

  generateProgramAction: async () => {
    const state = get();

    // Skip if already loading
    if (state.loading) {
      console.log('generateProgramAction: Already loading, skipping');
      return;
    }

    console.log('generateProgramAction: Starting', {
      horsesCount: state.horses.length,
      loading: state.loading,
    });

    let horses = state.horses;

    // If no horses yet, fetch first
    if (horses.length === 0) {
      console.log('generateProgramAction: Fetching horses first...');
      set({ loading: true, error: null });
      try {
        const fetchedHorses = await apiFetchHorses();
        horses = fetchedHorses;
        set({ horses, loading: false });
        console.log('generateProgramAction: Horses fetched', { count: horses.length });
      } catch (error) {
        console.error('generateProgramAction: Failed to fetch horses', error);
        set({
          error: error instanceof Error ? error.message : 'Failed to fetch horses',
          loading: false,
        });
        return;
      }
    }

    // If still no horses, bail out
    if (horses.length === 0) {
      set({ error: 'No horses available', loading: false });
      return;
    }

    // Generate program
    console.log('generateProgramAction: Generating program...');
    set({ loading: true, error: null });
    try {
      const horseIds = horses.map((h) => h.id);
      const rounds = await apiGenerateProgram({ horseIds });
      console.log('generateProgramAction: Program generated', { roundsCount: rounds.length });
      set({
        program: rounds,
        loading: false,
        currentRoundIndex: -1,
        positions: {},
        results: {},
      });
    } catch (error) {
      console.error('generateProgramAction error:', error);
      set({
        error: error instanceof Error ? error.message : 'Failed to generate program',
        loading: false,
      });
    }
  },

  startRace: () => {
    const { program, raceStatus, currentRoundIndex } = get();

    if (program.length === 0) {
      set({ error: 'Please generate program first' });
      return;
    }

    if (raceStatus === 'running') {
      return; // Already running
    }

    const roundIndex = currentRoundIndex === -1 ? 0 : currentRoundIndex;
    const currentRound = program[roundIndex];

    if (!currentRound) {
      set({ raceStatus: 'finished' });
      return;
    }

    // Clean up previous simulation
    const { simulation } = get();
    if (simulation) {
      simulation.stop();
    }

    // Create new simulation
    const newSimulation = new RaceSimulation(
      currentRound.horses,
      currentRound.distance,
      (state) => {
        // Debounce updates to prevent excessive re-renders
        const store = get();
        if (store.raceStatus === 'running') {
          store.updatePositions(state.positions);
        }
      },
      (finishOrder) => {
        const store = get();
        if (store.raceStatus === 'running' || store.raceStatus === 'paused') {
          store.finishRound(finishOrder);
        }
      },
    );

    set({
      simulation: newSimulation,
      raceStatus: 'running',
      currentRoundIndex: roundIndex,
      positions: {},
      error: null,
    });

    newSimulation.start();
  },

  pauseRace: () => {
    const { simulation } = get();
    if (simulation) {
      simulation.pause();
      set({ raceStatus: 'paused' });
    }
  },

  resumeRace: () => {
    const { simulation, raceStatus } = get();
    if (raceStatus === 'paused' && simulation) {
      simulation.resume();
      set({ raceStatus: 'running' });
    }
  },

  resetRace: () => {
    const { simulation } = get();
    if (simulation) {
      simulation.stop();
    }
    // Clear countdown interval
    if (countdownIntervalId !== null) {
      clearInterval(countdownIntervalId);
      countdownIntervalId = null;
    }
    set({
      raceStatus: 'idle',
      currentRoundIndex: -1,
      positions: {},
      results: {},
      simulation: null,
      countdown: null,
    });
  },

  updatePositions: (positions: Record<number, number>) => {
    // Don't update positions if race is not running (prevents updates after finish)
    const { raceStatus, results, currentRoundIndex } = get();
    if (raceStatus !== 'running') {
      return;
    }

    // Don't update positions for horses that have already finished this round
    const roundNumber = currentRoundIndex + 1;
    const roundResults = results[roundNumber] || [];
    const finishedHorseIds = new Set(roundResults.map((r) => r.horseId));

    // Filter out finished horses from position updates
    const filteredPositions: Record<number, number> = {};
    Object.entries(positions).forEach(([horseIdStr, progress]) => {
      const horseId = Number(horseIdStr);
      if (!finishedHorseIds.has(horseId)) {
        filteredPositions[horseId] = progress;
      }
    });

    // Merge with existing positions (preserve finished horses at 1.0)
    set((state) => ({
      positions: {
        ...state.positions,
        ...filteredPositions,
      },
    }));
  },

  finishRound: (finishOrder: FinishOrder[]) => {
    const { currentRoundIndex, program, raceStatus, simulation } = get();

    // If already finished or in another state, stop processing
    if (raceStatus === 'finished') {
      return;
    }

    const roundNumber = currentRoundIndex + 1;
    const isFinalFinish = finishOrder.length === 10;

    // Stop simulation only when all horses finished
    if (isFinalFinish && simulation) {
      simulation.stop();
    }

    // Lock positions for newly finished horses at 100% (1.0)
    const finishedPositions: Record<number, number> = {};
    finishOrder.forEach((finish) => {
      finishedPositions[finish.horseId] = 1.0;
    });

    // Update results incrementally - each horse gets position flag (1, 2, 3...)
    set((state) => ({
      results: {
        ...state.results,
        [roundNumber]: finishOrder, // Contains all finished horses with position flags
      },
      // Merge finished positions with current positions (finished horses locked at 1.0)
      positions: {
        ...state.positions,
        ...finishedPositions,
      },
      // Only set to idle when race is completely finished
      raceStatus: isFinalFinish ? ('idle' as RaceStatus) : state.raceStatus,
    }));

    // Check if race is complete and there are more rounds
    if (isFinalFinish) {
      if (currentRoundIndex < program.length - 1) {
        // Start countdown for next round
        get().startCountdown();
      } else {
        // All rounds finished
        set({ raceStatus: 'finished' });
      }
    }
  },

  startCountdown: () => {
    // Clear any existing countdown
    if (countdownIntervalId !== null) {
      clearInterval(countdownIntervalId);
      countdownIntervalId = null;
    }

    set({ countdown: 5 });
    
    // Start countdown interval
    countdownIntervalId = setInterval(() => {
      const { countdown: currentCountdown, raceStatus, currentRoundIndex, program } = get();
      
      if (currentCountdown === null || currentCountdown <= 0) {
        if (countdownIntervalId !== null) {
          clearInterval(countdownIntervalId);
          countdownIntervalId = null;
        }
        return;
      }

      if (currentCountdown === 1) {
        // Countdown finished, start next round
        if (countdownIntervalId !== null) {
          clearInterval(countdownIntervalId);
          countdownIntervalId = null;
        }
        const { raceStatus: currentStatus, currentRoundIndex: currentIdx } = get();
        if (currentStatus === 'idle' && currentIdx === currentRoundIndex && currentRoundIndex < program.length - 1) {
          set({ 
            countdown: null,
            currentRoundIndex: currentRoundIndex + 1, 
            positions: {} 
          });
          get().startRace();
        } else {
          set({ countdown: null });
        }
      } else {
        // Decrement countdown
        set({ countdown: currentCountdown - 1 });
      }
    }, 1000);
  },

}));
