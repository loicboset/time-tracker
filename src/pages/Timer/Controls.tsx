import { Button } from '@/components/ui/button';
import { useTimerStore } from '../../stores/timerStore';
import { prepareAlarm } from '@/lib/alarm';

const Controls = () => {
  // STORE
  const isRunning = useTimerStore((state) => state.currentSession.status === 'running');
  const start = useTimerStore((state) => state.start);
  const pause = useTimerStore((state) => state.pause);
  const stop = useTimerStore((state) => state.stop);

  // METHODS
  const handleStart = async () => {
    await prepareAlarm();
    start();
  };

  return (
    <>
      <Button type="button" className="flex-1" onClick={isRunning ? pause : handleStart}>
        {isRunning ? 'Pause' : 'Start'}
      </Button>
      <Button type="button" variant="outline" className="flex-1" onClick={stop}>
        Stop
      </Button>
    </>
  );
};

export default Controls;
