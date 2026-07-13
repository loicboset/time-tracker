import { beforeEach, describe, expect, it, vi } from 'vitest';
import {
  SESSION_HISTORY_KEY,
  formatDuration,
  getSessionHistory,
  groupSessionsByDay,
  recordTimerSession,
  type SessionHistoryEntry,
} from '@/lib/sessionHistory';

describe('session history', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('records elapsed focus time when a timer is stopped', () => {
    vi.spyOn(crypto, 'randomUUID').mockReturnValue('00000000-0000-4000-8000-000000000000');

    expect(
      recordTimerSession(
        { preset: 'pomodoro', remainingSeconds: 1200, status: 'paused' },
        new Date('2026-07-13T10:00:00.000Z'),
      ),
    ).toEqual({
      id: '00000000-0000-4000-8000-000000000000',
      preset: 'pomodoro',
      durationSeconds: 300,
      completedAt: '2026-07-13T10:00:00.000Z',
    });
    expect(getSessionHistory()).toHaveLength(1);
  });

  it('does not record a timer with no elapsed time', () => {
    expect(
      recordTimerSession({
        preset: 'focus',
        remainingSeconds: 3000,
        status: 'stopped',
      }),
    ).toBeNull();
    expect(window.localStorage.getItem(SESSION_HISTORY_KEY)).toBeNull();
  });

  it('sorts sessions into days and calculates daily totals', () => {
    const entries: SessionHistoryEntry[] = [
      {
        id: 'older',
        preset: 'focus',
        durationSeconds: 1200,
        completedAt: '2026-07-12T12:00:00.000Z',
      },
      {
        id: 'newer',
        preset: 'pomodoro',
        durationSeconds: 1500,
        completedAt: '2026-07-13T11:00:00.000Z',
      },
      {
        id: 'same-day',
        preset: 'adhd',
        durationSeconds: 600,
        completedAt: '2026-07-13T09:00:00.000Z',
      },
    ];

    const days = groupSessionsByDay(entries);

    expect(days).toHaveLength(2);
    expect(days[0]?.sessions.map((session) => session.id)).toEqual([
      'newer',
      'same-day',
    ]);
    expect(days[0]?.totalSeconds).toBe(2100);
    expect(days[1]?.sessions[0]?.id).toBe('older');
  });

  it('formats durations for cards', () => {
    expect(formatDuration(45)).toBe('45s');
    expect(formatDuration(1500)).toBe('25m');
    expect(formatDuration(7500)).toBe('2h 5m');
  });
});
