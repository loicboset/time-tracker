import { getPresetDurationSeconds } from '@/pages/Timer/preset';
import type { TimerSession } from '@/stores/timerStore';

export type HistoricSession = TimerSession & {
  durationSeconds: number;
};

export type SessionDay = {
  dateKey: string;
  date: Date;
  totalSeconds: number;
  sessions: HistoricSession[];
};

const getLocalDateKey = (date: Date) =>
  [
    date.getFullYear(),
    (date.getMonth() + 1).toString().padStart(2, '0'),
    date.getDate().toString().padStart(2, '0'),
  ].join('-');

export const groupSessionsByDay = (sessions: TimerSession[]): SessionDay[] => {
  const days = new Map<string, SessionDay>();

  [...sessions]
    .sort((left, right) => right.endAt - left.endAt)
    .forEach((session) => {
      const completedAt = new Date(session.endAt);
      const dateKey = getLocalDateKey(completedAt);
      const durationSeconds = Math.max(
        0,
        getPresetDurationSeconds(session.preset) - session.remainingSeconds,
      );
      const historicSession = { ...session, durationSeconds };
      const day = days.get(dateKey);

      if (day) {
        day.sessions.push(historicSession);
        day.totalSeconds += durationSeconds;
        return;
      }

      days.set(dateKey, {
        dateKey,
        date: completedAt,
        totalSeconds: durationSeconds,
        sessions: [historicSession],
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
