import { beforeEach, describe, expect, it, vi } from 'vitest';
import storage, { STORAGE_KEY, type StorageSchema } from '@/lib/localStorage';
import { useTimerStore, type TimerSession } from '@/stores/timerStore';

const START_TIME = new Date('2026-01-01T10:00:00.000Z');
const STOP_TIME = new Date('2026-01-01T10:00:10.000Z');

const defaultSession: TimerSession = {
  preset: 'pomodoro',
  status: 'stopped',
  startAt: 0,
  endAt: 0,
  remainingSeconds: 1500,
};

const mockData: StorageSchema = {
  currentSession: {
    preset: 'pomodoro',
    status: 'running',
    startAt: 1_700_000_000_000,
    endAt: 1_700_001_500_000,
    remainingSeconds: 1500,
  },
  sessions: [
    {
      preset: 'pomodoro',
      status: 'stopped',
      startAt: 1_700_000_000_000,
      endAt: 1_700_001_500_000,
      remainingSeconds: 0,
    },
  ],
};

describe('storage', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('returns null when no timer state has been stored', () => {
    expect(storage.getTimerState()).toBeNull();
  });

  it('returns valid timer state', () => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(mockData));

    expect(storage.getTimerState()).toEqual(mockData);
  });

  it('returns null when the stored value is invalid JSON', () => {
    window.localStorage.setItem(STORAGE_KEY, 'invalid JSON');

    expect(storage.getTimerState()).toBeNull();
  });

  it('saves timer state', () => {
    storage.setTimerState(mockData);

    expect(window.localStorage.getItem(STORAGE_KEY)).toBe(
      JSON.stringify(mockData),
    );
  });

  it('appends a completed session to localStorage when stopping a timer', () => {
    vi.useFakeTimers();
    vi.setSystemTime(START_TIME);
    useTimerStore.setState({ currentSession: defaultSession });

    try {
      const initialStorageState: StorageSchema = {
        currentSession: defaultSession,
        sessions: [],
      };

      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(initialStorageState),
      );

      useTimerStore.getState().start();
      vi.setSystemTime(STOP_TIME);
      useTimerStore.getState().stop();

      const storedValue = window.localStorage.getItem(STORAGE_KEY);
      expect(storedValue).not.toBeNull();

      const storedState = JSON.parse(storedValue!) as StorageSchema;
      expect(storedState.sessions).toEqual([
        {
          preset: 'pomodoro',
          status: 'stopped',
          startAt: START_TIME.getTime(),
          endAt: STOP_TIME.getTime(),
          remainingSeconds: 1490,
        },
      ]);
    } finally {
      vi.useRealTimers();
    }
  });

  it('resets and saves a timer stopped after the countdown reaches zero', () => {
    vi.useFakeTimers();
    vi.setSystemTime(START_TIME);
    useTimerStore.setState({ currentSession: defaultSession });

    try {
      useTimerStore.getState().start();
      vi.setSystemTime(START_TIME.getTime() + 1_500_000);
      useTimerStore.getState().tick();

      expect(useTimerStore.getState().currentSession).toMatchObject({
        status: 'stopped',
        remainingSeconds: 0,
        endAt: START_TIME.getTime() + 1_500_000,
      });

      vi.setSystemTime(START_TIME.getTime() + 1_505_000);
      useTimerStore.getState().stop();

      expect(useTimerStore.getState().currentSession).toEqual(defaultSession);
      expect(storage.getHistoricSessions()).toEqual([
        {
          preset: 'pomodoro',
          status: 'stopped',
          startAt: START_TIME.getTime(),
          endAt: START_TIME.getTime() + 1_500_000,
          remainingSeconds: 0,
        },
      ]);
    } finally {
      vi.useRealTimers();
    }
  });

  it.each([
    {},
    { currentSession: null },
    {
      currentSession: {
        preset: 'invalid-preset',
        status: 'paused',
        startAt: 1_700_000_000_000,
        endAt: 1_700_001_500_000,
        remainingSeconds: 100,
      },
      sessions: [],
    },
    {
      currentSession: {
        preset: 'focus',
        status: 'paused',
        startAt: -1,
        endAt: 1_700_001_500_000,
        remainingSeconds: 100,
      },
      sessions: [],
    },
    {
      currentSession: {
        preset: 'focus',
        status: 'invalid-status',
        startAt: 1_700_000_000_000,
        endAt: 1_700_001_500_000,
        remainingSeconds: 100,
      },
      sessions: [],
    },
    {
      currentSession: {
        preset: 'focus',
        status: 'paused',
        startAt: 1_700_000_000_000,
        endAt: 1_700_001_500_000,
        remainingSeconds: -1,
      },
      sessions: [],
    },
    {
      currentSession: {
        preset: 'focus',
        status: 'paused',
        startAt: 1_700_000_000_000,
        endAt: 1_700_001_500_000,
        remainingSeconds: 100,
      },
      sessions: [
        {
          preset: 'pomodoro',
          status: 'stopped',
          startAt: 1_700_000_000_000,
          remainingSeconds: 0,
        },
      ],
    },
  ])('returns null for invalid timer state', (invalidData) => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(invalidData));

    expect(storage.getTimerState()).toBeNull();
  });
});
