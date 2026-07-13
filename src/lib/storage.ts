export type StoredTimerSession = {
  preset: string;
  remainingSeconds: number;
  status: 'running' | 'paused' | 'stopped';
};

export type StorageSchema = {
  currentSession: StoredTimerSession;
};

type LegacyStoredTimerSession = {
  preset: string;
  elapsedTime: number;
  status: StoredTimerSession['status'];
};

export const STORAGE_KEY = 'time-tracker-storage';

const isSessionStatus = (
  value: unknown,
): value is StoredTimerSession['status'] =>
  value === 'running' || value === 'paused' || value === 'stopped';

const isValidDuration = (value: unknown): value is number =>
  typeof value === 'number' && Number.isFinite(value) && value >= 0;

const isStoredTimerSession = (value: unknown): value is StoredTimerSession =>
  typeof value === 'object' &&
  value !== null &&
  'preset' in value &&
  typeof value.preset === 'string' &&
  'remainingSeconds' in value &&
  isValidDuration(value.remainingSeconds) &&
  'status' in value &&
  isSessionStatus(value.status);

const isLegacyStoredTimerSession = (
  value: unknown,
): value is LegacyStoredTimerSession =>
  typeof value === 'object' &&
  value !== null &&
  'preset' in value &&
  typeof value.preset === 'string' &&
  'elapsedTime' in value &&
  isValidDuration(value.elapsedTime) &&
  'status' in value &&
  isSessionStatus(value.status);

const parseSchema = (value: unknown): StorageSchema => {
  if (typeof value !== 'object' || value === null) {
    throw new Error('Invalid schema: value is not an object');
  }

  if ('currentSession' in value) {
    if (!isStoredTimerSession(value.currentSession)) {
      throw new Error('Invalid schema: currentSession is invalid');
    }

    return { currentSession: value.currentSession };
  }

  if ('sessions' in value && Array.isArray(value.sessions)) {
    const legacySession = value.sessions.filter(isLegacyStoredTimerSession).at(-1);

    if (legacySession) {
      return {
        currentSession: {
          preset: legacySession.preset,
          remainingSeconds: legacySession.elapsedTime,
          status: legacySession.status,
        },
      };
    }
  }

  throw new Error('Invalid schema: missing currentSession key');
};

const storage = {
  setTimerState: (value: StorageSchema) => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(value));
  },
  getTimerState: () => {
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
  },
};

export default storage;
