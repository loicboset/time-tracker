let audioContext: AudioContext | null = null;

export const prepareAlarm = async (): Promise<boolean> => {
  if (typeof AudioContext === 'undefined') {
    return false;
  }

  console.log('audioContext.state', audioContext?.state);

  try {
    if (!audioContext || audioContext.state === 'closed') {
      audioContext = new AudioContext();
    }

    if (audioContext.state === 'suspended') {
      await audioContext.resume();
    }

    return audioContext.state === 'running';
  } catch (error) {
    console.warn('Could not enable timer sound:', error);
    return false;
  }
};

export const ringAlarm = (): boolean => {
  const context = audioContext;

  if (!context || context.state !== 'running') {
    return false;
  }

  const startAt = context.currentTime;

  [0, 0.25, 0.5].forEach((offset) => {
    const oscillator = context.createOscillator();
    const gain = context.createGain();

    const beepStart = startAt + offset;
    const beepEnd = beepStart + 0.18;

    oscillator.type = 'sine';
    oscillator.frequency.setValueAtTime(880, beepStart);

    gain.gain.setValueAtTime(0.0001, beepStart);
    gain.gain.exponentialRampToValueAtTime(0.8, beepStart + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, beepEnd);

    oscillator.connect(gain);
    gain.connect(context.destination);

    oscillator.start(beepStart);
    oscillator.stop(beepEnd);

    oscillator.addEventListener(
      'ended',
      () => {
        oscillator.disconnect();
        gain.disconnect();
      },
      { once: true },
    );
  });

  return true;
};
