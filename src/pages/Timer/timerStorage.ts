import storage from '@/lib/storage';
import { hydrateSession, type TimerSession } from './timer';

export const loadTimerSession = (): TimerSession =>
  hydrateSession(storage.getTimerState()?.currentSession);

export const saveTimerSession = (session: TimerSession) => {
  storage.setTimerState({ currentSession: session });
};
