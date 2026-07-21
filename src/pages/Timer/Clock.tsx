import useTimerWorker from '@/hooks/useTimerWorker';
import useDocumentTitle from '@/hooks/useDocumentTitle';
import { useTimerStore } from '../../stores/timerStore';
import { useEffect } from 'react';
import { ringAlarm } from '@/lib/alarm';

const Clock = () => {
  // STORE
  const status = useTimerStore((state) => state.currentSession.status);
  const remainingSeconds = useTimerStore(
    (state) => state.currentSession.remainingSeconds,
  );
  const tick = useTimerStore((state) => state.tick);

  // VARS
  const isRunning = status === 'running';
  const minutes = Math.floor(remainingSeconds / 60);
  const seconds = remainingSeconds % 60;
  const formattedTime = `${minutes.toString().padStart(2, '0')}:${seconds
    .toString()
    .padStart(2, '0')}`;

  // EFFECTS
  useEffect(() => {
    if (remainingSeconds === 0) ringAlarm();
  }, [remainingSeconds]);

  // HOOKS
  useTimerWorker({ isRunning, onTick: tick });
  useDocumentTitle(
    status === 'stopped' ? 'Time Tracker' : `${formattedTime}`,
  );

  return <p className="text-6xl font-semibold">{formattedTime}</p>;
};

export default Clock;
