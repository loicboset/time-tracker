import { Button } from '@/components/ui/button';
import { PRESETS } from './preset';
import { useTimerStore } from '../../stores/timerStore';

const Presets = () => {
  const selectedPreset = useTimerStore((state) => state.currentSession.preset);
  const setPreset = useTimerStore((state) => state.setPreset);

  return (
    <div className="flex flex-wrap gap-2">
      {PRESETS.map((preset) => (
        <Button
          key={preset.id}
          type="button"
          size="sm"
          variant={selectedPreset === preset.id ? 'default' : 'outline'}
          onClick={() => setPreset(preset.id)}
        >
          {preset.label}
        </Button>
      ))}
    </div>
  );
};

export default Presets;
