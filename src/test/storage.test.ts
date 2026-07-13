import { describe, it, expect, beforeEach } from 'vitest';
import storage, { STORAGE_KEY, type StorageSchema } from '@/lib/storage';

const mockData: StorageSchema = {
  sessions: [
    { preset: 'pomodoro', elapsedTime: 1500, status: 'running' },
    { preset: 'focus', elapsedTime: 3000, status: 'stopped' },
  ],
};

describe('storage', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('returns null when no data in localStorage', () => {
    const result = storage.getTimerState();
    expect(result).toBeNull();
  });

  it('returns the correct data when data is present in localStorage', () => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(mockData));

    const result = storage.getTimerState();
    expect(result).toEqual(mockData);
  });

  it('fail gracefully when data in localStorage is invalid JSON', () => {
    window.localStorage.setItem(STORAGE_KEY, 'invalid JSON');

    const result = storage.getTimerState();
    expect(result).toBeNull();
  });

  it('saves the correct data to localStorage', () => {
    storage.setTimerState(mockData);

    const storedData = window.localStorage.getItem(STORAGE_KEY);
    expect(storedData).toEqual(JSON.stringify(mockData));
  });

  it('overwrites existing data in localStorage', () => {
    const newData: StorageSchema = {
      sessions: [{ preset: 'adhd', elapsedTime: 300, status: 'paused' }],
    };

    storage.setTimerState(mockData);
    const storedDataBefore = window.localStorage.getItem(STORAGE_KEY);
    expect(storedDataBefore).toEqual(JSON.stringify(mockData));

    storage.setTimerState(newData);
    const storedData = window.localStorage.getItem(STORAGE_KEY);
    expect(storedData).toEqual(JSON.stringify(newData));
  });

  it('handles schema validation correctly', () => {
    const validSessionA = {
      preset: 'pomodoro',
      elapsedTime: 1500,
      status: 'running',
    };
    const invalidSessionA = {
      preset: 'focus',
      elapsedTime: 3000,
      status: 'invalidStatus',
    };
    const invalidSessionB = {
      preset: 'focus',
      elapsedTime: 3000,
      statu: 'running',
    };
    const invalidSessionC = {
      elapsedTime: 3000,
      statu: 'running',
    };
    const invalidSessionD = {
      elapsedTime: -3000,
      statu: 'running',
    };
    const validSessionB = {
      preset: 'focus',
      elapsedTime: 100,
      status: 'paused',
    };
    const invalidData = {
      sessions: [
        validSessionA,
        invalidSessionA,
        invalidSessionB,
        invalidSessionC,
        invalidSessionD,
        validSessionB,
      ],
    };

    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(invalidData));

    const result = storage.getTimerState();
    expect(result).toStrictEqual({
      sessions: [validSessionA, validSessionB],
    });
  });
});
