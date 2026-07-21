import { useEffect } from 'react';
import { useTimerStore } from '../../stores/timerStore';

const Clock = () => {
  const isRunning = useTimerStore((state) => state.currentSession.status === 'running');
  const remainingSeconds = useTimerStore(
    (state) => state.currentSession.remainingSeconds,
  );
  const tick = useTimerStore((state) => state.tick);

  useEffect(() => {
    if (!isRunning) return;

    tick();

    const interval = setInterval(tick, 1000);

    return () => clearInterval(interval);
  }, [isRunning, tick]);

  const minutes = Math.floor(remainingSeconds / 60);
  const seconds = remainingSeconds % 60;
  const formattedTime = `${minutes.toString().padStart(2, '0')}:${seconds
    .toString()
    .padStart(2, '0')}`;

  return <p className="text-6xl font-semibold">{formattedTime}</p>;
};

export default Clock;
