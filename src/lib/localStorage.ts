import { PRESETS } from '@/pages/Timer/preset';
import type { TimerSession } from '@/stores/timerStore';

export type StorageSchema = {
  currentSession: TimerSession;
  sessions: TimerSession[];
};

export const STORAGE_KEY = 'time-tracker-storage';

const isPreset = (value: unknown): value is TimerSession['preset'] =>
  typeof value === 'string' && PRESETS.some((preset) => preset.id === value);

const isSessionStatus = (value: unknown): value is TimerSession['status'] =>
  value === 'running' || value === 'paused' || value === 'stopped';

const isValidTimestamp = (value: unknown): value is number =>
  typeof value === 'number' && Number.isFinite(value) && value >= 0;

const isValidDuration = (value: unknown): value is number =>
  typeof value === 'number' && Number.isFinite(value) && value >= 0;

const isStoredTimerSession = (value: unknown): value is TimerSession =>
  typeof value === 'object' &&
  value !== null &&
  'preset' in value &&
  isPreset(value.preset) &&
  'status' in value &&
  isSessionStatus(value.status) &&
  'startAt' in value &&
  isValidTimestamp(value.startAt) &&
  'endAt' in value &&
  isValidTimestamp(value.endAt) &&
  'remainingSeconds' in value &&
  isValidDuration(value.remainingSeconds);

const parseSchema = (value: unknown): StorageSchema => {
  if (typeof value !== 'object' || value === null) {
    throw new Error('Invalid schema: value is not an object');
  }

  if (!('currentSession' in value)) {
    throw new Error('Invalid schema: missing currentSession key');
  }

  if (!isStoredTimerSession(value.currentSession)) {
    throw new Error('Invalid schema: currentSession is invalid');
  }

  if (!('sessions' in value) || !Array.isArray(value.sessions)) {
    throw new Error('Invalid schema: sessions is not an array');
  }

  if (!value.sessions.every(isStoredTimerSession)) {
    throw new Error('Invalid schema: sessions contains invalid session');
  }

  return {
    currentSession: value.currentSession,
    sessions: value.sessions,
  };
};

const setTimerState = (value: StorageSchema) => {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(value));
};

const getTimerState = () => {
  const value = window.localStorage.getItem(STORAGE_KEY);
  try {
    if (!value) return null;
    const parsedValue = JSON.parse(value) as unknown;
    const validatedSchema: StorageSchema = parseSchema(parsedValue);
    return validatedSchema;
  } catch (error) {
    console.error('Failed to parse timer state from localStorage:', error);
    return null;
  }
};

const timerStorage = {
  setTimerState,
  getTimerState,
  getHistoricSessions: () => getTimerState()?.sessions ?? [],
  addHistoricSession: (session: TimerSession) => {
    const timerState = getTimerState();

    setTimerState({
      currentSession: timerState?.currentSession ?? session,
      sessions: [...(timerState?.sessions ?? []), session],
    });
  },
  updateCurrentSession: (currentSession: TimerSession) => {
    const timerState = getTimerState();

    setTimerState({
      currentSession,
      sessions: timerState?.sessions ?? [],
    });
  },
};

export default timerStorage;
