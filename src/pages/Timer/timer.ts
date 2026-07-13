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
export type PresetId = Preset['id'];
export type TimerStatus = 'running' | 'paused' | 'stopped';

export type TimerSession = {
  preset: PresetId;
  remainingSeconds: number;
  status: TimerStatus;
};

type HydratableSession = Omit<TimerSession, 'preset'> & {
  preset: string;
};

export const DEFAULT_PRESET = PRESETS[2];

export const findPreset = (presetId: string) =>
  PRESETS.find((preset) => preset.id === presetId) ?? DEFAULT_PRESET;

export const createStoppedSession = (preset: Preset): TimerSession => ({
  preset: preset.id,
  remainingSeconds: preset.focusMinutes * 60,
  status: 'stopped',
});

export const hydrateSession = (
  storedSession?: HydratableSession,
): TimerSession => {
  if (!storedSession) {
    return createStoppedSession(DEFAULT_PRESET);
  }

  const preset = findPreset(storedSession.preset);

  if (storedSession.status === 'stopped') {
    return createStoppedSession(preset);
  }

  return {
    ...storedSession,
    preset: preset.id,
    status: 'paused',
  };
};

export const toggleStatus = (status: TimerStatus): TimerStatus => {
  switch (status) {
    case 'running':
      return 'paused';
    case 'paused':
    case 'stopped':
      return 'running';
  }
};

export const tickSession = (session: TimerSession): TimerSession => {
  if (session.status !== 'running') {
    return session;
  }

  if (session.remainingSeconds <= 1) {
    return {
      ...session,
      remainingSeconds: 0,
      status: 'paused',
    };
  }

  return {
    ...session,
    remainingSeconds: session.remainingSeconds - 1,
  };
};
