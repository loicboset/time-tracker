import { beforeEach, describe, expect, it } from 'vitest';
import storage, { STORAGE_KEY, type StorageSchema } from '@/lib/storage';

const mockData: StorageSchema = {
  currentSession: {
    preset: 'pomodoro',
    remainingSeconds: 1500,
    status: 'running',
  },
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

  it('migrates the last valid session from the previous storage shape', () => {
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        sessions: [
          { preset: 'focus', elapsedTime: -1, status: 'paused' },
          { preset: 'adhd', elapsedTime: 600, status: 'running' },
        ],
      }),
    );

    expect(storage.getTimerState()).toEqual({
      currentSession: {
        preset: 'adhd',
        remainingSeconds: 600,
        status: 'running',
      },
    });
  });

  it.each([
    {},
    { currentSession: null },
    {
      currentSession: {
        preset: 'focus',
        remainingSeconds: -1,
        status: 'paused',
      },
    },
    {
      currentSession: {
        preset: 'focus',
        remainingSeconds: 100,
        status: 'invalid-status',
      },
    },
  ])('returns null for invalid timer state', (invalidData) => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(invalidData));

    expect(storage.getTimerState()).toBeNull();
  });
});
