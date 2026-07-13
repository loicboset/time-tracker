import { create } from 'zustand';

export const PRESETS = [
  {
    id: 'focus',
    label: 'Focus',
    focusMinutes: 50,
    breakMinutes: 10,
  },
  {
    id: 'pomodoro',
    label: 'Pomodoro',
    focusMinutes: 25,
    breakMinutes: 5,
  },
  {
    id: 'adhd',
    label: 'ADHD',
    focusMinutes: 15,
    breakMinutes: 3,
  },
] as const;

export type Preset = (typeof PRESETS)[number];

type TimerStore = {
  selectedPreset: Preset;
  timeRemaining: number;
  isRunning: boolean;
  selectPreset: (presetId: Preset['id']) => void;
  toggleRunning: () => void;
  tick: () => void;
  stop: () => void;
};

const initialPreset = PRESETS[2];

export const useTimerStore = create<TimerStore>((set, get) => ({
  selectedPreset: initialPreset,
  timeRemaining: initialPreset.focusMinutes * 60,
  isRunning: false,
  selectPreset: (presetId) => {
    const nextPreset = PRESETS.find((preset) => preset.id === presetId);

    if (!nextPreset) {
      return;
    }

    set({
      selectedPreset: nextPreset,
      timeRemaining: nextPreset.focusMinutes * 60,
      isRunning: false,
    });
  },
  toggleRunning: () => set((state) => ({ isRunning: !state.isRunning })),
  tick: () => {
    const { isRunning, timeRemaining } = get();

    if (!isRunning) {
      return;
    }

    if (timeRemaining <= 1) {
      set({ timeRemaining: 0, isRunning: false });
      return;
    }

    set({ timeRemaining: timeRemaining - 1 });
  },
  stop: () => {
    const { selectedPreset } = get();

    set({
      isRunning: false,
      timeRemaining: selectedPreset.focusMinutes * 60,
    });
  },
}));
