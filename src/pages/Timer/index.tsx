import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from '@/components/ui/card';
import Clock from './Clock';
import Controls from './Controls';
import Presets from './Presets';

const Timer = () => (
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

export default Timer;
