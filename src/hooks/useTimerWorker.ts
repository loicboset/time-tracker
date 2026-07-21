import { useEffect } from 'react';
import type { TimerWorkerMessage } from '@/workers/timer.worker';

type UseTimerWorkerOptions = {
  isRunning: boolean;
  onTick: () => void;
};

const useTimerWorker = ({ isRunning, onTick }: UseTimerWorkerOptions) => {
  useEffect(() => {
    if (!isRunning) return;

    onTick();

    const worker = new Worker(
      new URL('../workers/timer.worker.ts', import.meta.url),
      {
        type: 'module',
      },
    );

    worker.onmessage = (event: MessageEvent<TimerWorkerMessage>) => {
      if (event.data.type === 'tick') {
        onTick();
      }
    };

    return () => {
      worker.terminate();
    };
  }, [isRunning, onTick]);
};

export default useTimerWorker;
