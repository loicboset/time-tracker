import { findPreset, type PresetId, type TimerSession } from '@/pages/Timer/timer';

export type SessionHistoryEntry = {
  id: string;
  preset: PresetId;
  durationSeconds: number;
  completedAt: string;
};

export type SessionDay = {
  dateKey: string;
  date: Date;
  totalSeconds: number;
  sessions: SessionHistoryEntry[];
};

export const SESSION_HISTORY_KEY = 'time-tracker-session-history';

const isHistoryEntry = (value: unknown): value is SessionHistoryEntry => {
  if (typeof value !== 'object' || value === null) return false;

  const candidate = value as Partial<SessionHistoryEntry>;

  return (
    typeof candidate.id === 'string' &&
    typeof candidate.preset === 'string' &&
    findPreset(candidate.preset).id === candidate.preset &&
    typeof candidate.durationSeconds === 'number' &&
    Number.isFinite(candidate.durationSeconds) &&
    candidate.durationSeconds > 0 &&
    typeof candidate.completedAt === 'string' &&
    !Number.isNaN(Date.parse(candidate.completedAt))
  );
};

export const getSessionHistory = (): SessionHistoryEntry[] => {
  const value = window.localStorage.getItem(SESSION_HISTORY_KEY);

  if (!value) return [];

  try {
    const parsedValue: unknown = JSON.parse(value);

    if (!Array.isArray(parsedValue)) return [];

    return parsedValue.filter(isHistoryEntry);
  } catch (error) {
    console.error('Failed to parse session history from localStorage:', error);
    return [];
  }
};

const createHistoryId = () =>
  typeof crypto.randomUUID === 'function'
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(36).slice(2)}`;

export const recordTimerSession = (
  session: TimerSession,
  completedAt = new Date(),
): SessionHistoryEntry | null => {
  const preset = findPreset(session.preset);
  const durationSeconds = preset.focusMinutes * 60 - session.remainingSeconds;

  if (durationSeconds <= 0) return null;

  const entry: SessionHistoryEntry = {
    id: createHistoryId(),
    preset: preset.id,
    durationSeconds,
    completedAt: completedAt.toISOString(),
  };

  window.localStorage.setItem(
    SESSION_HISTORY_KEY,
    JSON.stringify([...getSessionHistory(), entry]),
  );

  return entry;
};

const getLocalDateKey = (date: Date) =>
  [
    date.getFullYear(),
    (date.getMonth() + 1).toString().padStart(2, '0'),
    date.getDate().toString().padStart(2, '0'),
  ].join('-');

export const groupSessionsByDay = (
  entries: SessionHistoryEntry[],
): SessionDay[] => {
  const days = new Map<string, SessionDay>();

  [...entries]
    .sort(
      (left, right) =>
        Date.parse(right.completedAt) - Date.parse(left.completedAt),
    )
    .forEach((entry) => {
      const completedAt = new Date(entry.completedAt);
      const dateKey = getLocalDateKey(completedAt);
      const day = days.get(dateKey);

      if (day) {
        day.sessions.push(entry);
        day.totalSeconds += entry.durationSeconds;
        return;
      }

      days.set(dateKey, {
        dateKey,
        date: completedAt,
        totalSeconds: entry.durationSeconds,
        sessions: [entry],
      });
    });

  return [...days.values()];
};

export const formatDuration = (totalSeconds: number) => {
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  if (hours > 0) return `${hours}h ${minutes}m`;
  if (minutes > 0) return `${minutes}m`;
  return `${seconds}s`;
};
