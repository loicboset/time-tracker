import { Button } from '@/components/ui/button';
import { useTimerStore } from './store';

const Controls = () => {
  const isRunning = useTimerStore((state) => state.currentSession.status === 'running');
  const toggleRunning = useTimerStore((state) => state.toggleRunning);
  const stop = useTimerStore((state) => state.stop);

  return (
    <>
      <Button type="button" className="flex-1" onClick={toggleRunning}>
        {isRunning ? 'Pause' : 'Start'}
      </Button>
      <Button type="button" variant="outline" className="flex-1" onClick={stop}>
        Stop
      </Button>
    </>
  );
};

export default Controls;
