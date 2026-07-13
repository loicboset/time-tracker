import { Button } from '@/components/ui/button';
import { useTimerStore } from './store';
import { PRESETS } from './timer';

const Presets = () => {
  const selectedPresetId = useTimerStore((state) => state.currentSession.preset);
  const selectPreset = useTimerStore((state) => state.selectPreset);

  return (
    <div className="flex flex-wrap gap-2">
      {PRESETS.map((preset) => (
        <Button
          key={preset.id}
          type="button"
          size="sm"
          variant={selectedPresetId === preset.id ? 'default' : 'outline'}
          onClick={() => selectPreset(preset.id)}
        >
          {preset.label}
        </Button>
      ))}
    </div>
  );
};

export default Presets;
