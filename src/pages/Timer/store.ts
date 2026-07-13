import { create } from 'zustand';
import {
  createStoppedSession,
  findPreset,
  tickSession,
  toggleStatus,
  type PresetId,
  type TimerSession,
} from './timer';
import { loadTimerSession, saveTimerSession } from './timerStorage';

type TimerStore = {
  currentSession: TimerSession;
  selectPreset: (presetId: PresetId) => void;
  toggleRunning: () => void;
  tick: () => void;
  stop: () => void;
};

export const useTimerStore = create<TimerStore>((set, get) => {
  const commit = (session: TimerSession, persist = true) => {
    set({ currentSession: session });

    if (persist) {
      saveTimerSession(session);
    }
  };

  return {
    currentSession: loadTimerSession(),
    selectPreset: (presetId) => {
      commit(createStoppedSession(findPreset(presetId)));
    },
    toggleRunning: () => {
      const currentSession = get().currentSession;
      commit({
        ...currentSession,
        status: toggleStatus(currentSession.status),
      });
    },
    tick: () => {
      const currentSession = get().currentSession;
      const nextSession = tickSession(currentSession);

      if (nextSession === currentSession) {
        return;
      }

      commit(nextSession, nextSession.remainingSeconds === 0);
    },
    stop: () => {
      const preset = findPreset(get().currentSession.preset);
      commit(createStoppedSession(preset));
    },
  };
});

export const saveTimerState = () => {
  saveTimerSession(useTimerStore.getState().currentSession);
};
