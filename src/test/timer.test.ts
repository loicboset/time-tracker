import { beforeEach, describe, expect, it, vi } from 'vitest';
import { STORAGE_KEY } from '@/lib/storage';
import {
  DEFAULT_PRESET,
  createStoppedSession,
  hydrateSession,
  tickSession,
  toggleStatus,
  type TimerSession,
} from '@/pages/Timer/timer';

const runningSession: TimerSession = {
  preset: 'pomodoro',
  remainingSeconds: 10,
  status: 'running',
};

describe('timer model', () => {
  it('creates the default session when there is no stored session', () => {
    expect(hydrateSession()).toEqual(createStoppedSession(DEFAULT_PRESET));
  });

  it('pauses a running stored session during hydration', () => {
    expect(hydrateSession(runningSession)).toEqual({
      ...runningSession,
      status: 'paused',
    });
  });

  it('resets a stopped stored session to its preset duration', () => {
    expect(
      hydrateSession({
        preset: 'focus',
        remainingSeconds: 12,
        status: 'stopped',
      }),
    ).toEqual({
      preset: 'focus',
      remainingSeconds: 3000,
      status: 'stopped',
    });
  });

  it('uses the default preset when a stored preset is unknown', () => {
    expect(
      hydrateSession({
        preset: 'unknown',
        remainingSeconds: 12,
        status: 'paused',
      }),
    ).toEqual({
      preset: DEFAULT_PRESET.id,
      remainingSeconds: 12,
      status: 'paused',
    });
  });

  it('makes every status transition explicit', () => {
    expect(toggleStatus('stopped')).toBe('running');
    expect(toggleStatus('paused')).toBe('running');
    expect(toggleStatus('running')).toBe('paused');
  });

  it('ticks a running session and pauses it at zero', () => {
    expect(tickSession(runningSession).remainingSeconds).toBe(9);
    expect(
      tickSession({ ...runningSession, remainingSeconds: 1 }),
    ).toEqual({
      ...runningSession,
      remainingSeconds: 0,
      status: 'paused',
    });
  });

  it('does not tick an inactive session', () => {
    const pausedSession: TimerSession = {
      ...runningSession,
      status: 'paused',
    };

    expect(tickSession(pausedSession)).toBe(pausedSession);
  });
});

describe('timer store', () => {
  beforeEach(() => {
    window.localStorage.clear();
    vi.resetModules();
  });

  it('hydrates its current session from storage', async () => {
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ currentSession: runningSession }),
    );

    const { useTimerStore } = await import('@/pages/Timer/store');

    expect(useTimerStore.getState().currentSession).toEqual({
      ...runningSession,
      status: 'paused',
    });
  });

  it('persists user-driven transitions', async () => {
    const { useTimerStore } = await import('@/pages/Timer/store');

    useTimerStore.getState().selectPreset('focus');
    useTimerStore.getState().toggleRunning();

    expect(JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? '')).toEqual({
      currentSession: {
        preset: 'focus',
        remainingSeconds: 3000,
        status: 'running',
      },
    });
  });

  it('keeps ordinary ticks in memory until the timer is explicitly saved', async () => {
    const { saveTimerState, useTimerStore } = await import(
      '@/pages/Timer/store'
    );

    useTimerStore.getState().selectPreset('pomodoro');
    useTimerStore.getState().toggleRunning();
    useTimerStore.getState().tick();

    expect(useTimerStore.getState().currentSession.remainingSeconds).toBe(1499);
    expect(JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? '')).toEqual({
      currentSession: {
        preset: 'pomodoro',
        remainingSeconds: 1500,
        status: 'running',
      },
    });

    saveTimerState();

    expect(JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? '')).toEqual({
      currentSession: {
        preset: 'pomodoro',
        remainingSeconds: 1499,
        status: 'running',
      },
    });
  });
});
