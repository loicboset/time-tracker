import { useTimerStore } from './store';

const Clock = () => {
  const remainingSeconds = useTimerStore(
    (state) => state.currentSession.remainingSeconds,
  );

  const minutes = Math.floor(remainingSeconds / 60);
  const seconds = remainingSeconds % 60;
  const formattedTime = `${minutes.toString().padStart(2, '0')}:${seconds
    .toString()
    .padStart(2, '0')}`;

  return <p className="text-6xl font-semibold">{formattedTime}</p>;
};

export default Clock;
