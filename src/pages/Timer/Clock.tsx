import { useTimerStore } from './store';

const Clock = () => {
  const timeRemaining = useTimerStore((state) => state.timeRemaining);

  const minutes = Math.floor(timeRemaining / 60);
  const seconds = timeRemaining % 60;
  const formattedTime = `${minutes.toString().padStart(2, '0')}:${seconds
    .toString()
    .padStart(2, '0')}`;

  return <p className="text-6xl font-semibold">{formattedTime}</p>;
};

export default Clock;
