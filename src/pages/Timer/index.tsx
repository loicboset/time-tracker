import { useEffect } from 'react';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from '@/components/ui/card';
import Clock from './Clock';
import Controls from './Controls';
import Presets from './Presets';
import { saveTimerState, useTimerStore } from './store';

const Timer = () => {
  const isRunning = useTimerStore((state) => state.currentSession.status === 'running');
  const tick = useTimerStore((state) => state.tick);

  useEffect(() => {
    if (!isRunning) return;

    const interval = window.setInterval(tick, 1000);

    return () => window.clearInterval(interval);
  }, [isRunning, tick]);

  useEffect(() => {
    if (!isRunning) return;

    const interval = window.setInterval(saveTimerState, 5000);

    return () => window.clearInterval(interval);
  }, [isRunning]);

  return (
    <div className="flex justify-center px-4 py-10">
      <Card className="w-full max-w-md">
        <CardHeader className="gap-4">
          <Presets />
        </CardHeader>
        <CardContent className="py-8 text-center">
          <Clock />
        </CardContent>
        <CardFooter className="flex gap-3">
          <Controls />
        </CardFooter>
      </Card>
    </div>
  );
};

export default Timer;
