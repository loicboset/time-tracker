type SessionStatus = 'running' | 'paused' | 'stopped';

type Session = {
  preset: string;
  elapsedTime: number;
  status: SessionStatus;
};

export type StorageSchema = {
  sessions: Session[];
};

export const STORAGE_KEY = 'time-tracker-storage';

const isSessionStatus = (value: unknown): value is SessionStatus =>
  value === 'running' || value === 'paused' || value === 'stopped';

const isSession = (value: unknown): value is Session =>
  typeof value === 'object' &&
  value !== null &&
  'preset' in value &&
  typeof value.preset === 'string' &&
  'elapsedTime' in value &&
  typeof value.elapsedTime === 'number' &&
  'status' in value &&
  isSessionStatus(value.status);

const parseSchema = (value: unknown): StorageSchema => {
  if (typeof value !== 'object' || value === null) {
    throw new Error('Invalid schema: value is not an object');
  }

  if (!('sessions' in value)) {
    throw new Error('Invalid schema: missing sessions key');
  }

  const sessions = value.sessions;
  if (!Array.isArray(sessions)) {
    throw new Error('Invalid schema: sessions is not an array');
  }

  const validSessions = sessions.filter(isSession);

  return { sessions: validSessions };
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
      const valitedSchema: StorageSchema = parseSchema(parsedValue);
      return valitedSchema;
    } catch (error) {
      console.error('Failed to parse timer state from localStorage:', error);
      return null;
    }
  },
};

export default storage;
