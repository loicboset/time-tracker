import { create } from 'zustand';
import timerStorage from '@/lib/localStorage';
import {
  getPresetDurationSeconds,
  PRESETS,
  type PresetId,
} from '../pages/Timer/preset';

export type TimerStatus = 'running' | 'paused' | 'stopped';

export type TimerSession = {
  preset: PresetId;
  status: TimerStatus;
  startAt: number;
  endAt: number;
  remainingSeconds: number;
};

type TimerStore = {
  currentSession: TimerSession;
  setPreset: (presetId: PresetId) => void;
  setStatus: (status: TimerStatus) => void;
  setStartAt: () => void;
  setEndAt: (endAt: number) => void;
  start: () => void;
  pause: () => void;
  stop: () => void;
  tick: () => void;
};

const getRemainingSeconds = (session: TimerSession, currentTime: number) =>
  session.status === 'running'
    ? Math.max(0, Math.ceil((session.endAt - currentTime) / 1000))
    : session.remainingSeconds;

export const useTimerStore = create<TimerStore>((set, get) => ({
  currentSession: {
    preset: PRESETS[1].id,
    status: 'stopped',
    startAt: 0,
    endAt: 0,
    remainingSeconds: getPresetDurationSeconds(PRESETS[1].id),
  },
  setPreset: (presetId) =>
    set({
      currentSession: {
        preset: presetId,
        remainingSeconds: getPresetDurationSeconds(presetId),
        startAt: 0,
        endAt: 0,
        status: 'stopped',
      },
    }),
  setStatus: (status) =>
    set({ currentSession: { ...get().currentSession, status } }),
  setStartAt: () =>
    set({ currentSession: { ...get().currentSession, startAt: Date.now() } }),
  setEndAt: (endAt) =>
    set({ currentSession: { ...get().currentSession, endAt } }),
  start: () => {
    const currentSession = get().currentSession;
    const now = Date.now();
    const durationSeconds =
      currentSession.remainingSeconds > 0
        ? currentSession.remainingSeconds
        : getPresetDurationSeconds(currentSession.preset);

    set({
      currentSession: {
        ...currentSession,
        status: 'running',
        startAt: now,
        endAt: now + durationSeconds * 1000,
        remainingSeconds: durationSeconds,
      },
    });
  },
  pause: () => {
    get().tick();

    set({
      currentSession: {
        ...get().currentSession,
        status: 'paused',
        endAt: 0,
      },
    });
  },
  stop: () => {
    const currentSession = get().currentSession;

    if (currentSession.status === 'stopped' && currentSession.startAt === 0) return;

    const stoppedAt = Date.now();
    const remainingSeconds = getRemainingSeconds(currentSession, stoppedAt);
    const completedAt =
      currentSession.status === 'stopped' ? currentSession.endAt : stoppedAt;

    const completedSession: TimerSession = {
      ...currentSession,
      status: 'stopped',
      endAt: completedAt,
      remainingSeconds,
    };

    const resetSession: TimerSession = {
      preset: currentSession.preset,
      status: 'stopped',
      startAt: 0,
      endAt: 0,
      remainingSeconds: getPresetDurationSeconds(currentSession.preset),
    };

    timerStorage.addHistoricSession(completedSession);
    timerStorage.updateCurrentSession(resetSession);

    set({
      currentSession: resetSession,
    });
  },
  tick: () => {
    const currentSession = get().currentSession;
    if (currentSession.status !== 'running') return;

    const remainingSeconds = getRemainingSeconds(currentSession, Date.now());

    set({
      currentSession: {
        ...currentSession,
        remainingSeconds,
        status: remainingSeconds === 0 ? 'stopped' : currentSession.status,
        endAt: currentSession.endAt,
      },
    });
  },
}));
