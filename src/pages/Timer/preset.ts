export type PresetId = 'focus' | 'pomodoro' | 'adhd';

export type Preset = {
  id: PresetId;
  label: string;
  focusMinutes: number;
  breakMinutes: number;
};

export const PRESETS: Preset[] = [
  {
    id: 'focus',
    label: 'Focus',
    focusMinutes: 50,
    breakMinutes: 10,
  },
  {
    id: 'pomodoro',
    label: 'Pomodoro',
    focusMinutes: 25,
    breakMinutes: 5,
  },
  {
    id: 'adhd',
    label: 'ADHD',
    focusMinutes: 15,
    breakMinutes: 3,
  },
];

export const findPreset = (presetId: PresetId) =>
  PRESETS.find((preset) => preset.id === presetId) ?? PRESETS[1];

export const getPresetDurationSeconds = (presetId: PresetId) =>
  findPreset(presetId).focusMinutes * 60;
