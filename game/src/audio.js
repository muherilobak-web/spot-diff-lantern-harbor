// Gentle WebAudio chimes, created only after the first player gesture.
export function createSoundBank() {
  let audioContext = null;
  let muted = false;

  function ensureContext() {
    if (!audioContext) {
      const AudioCtor = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtor) return null;
      audioContext = new AudioCtor();
    }
    if (audioContext.state === 'suspended') audioContext.resume();
    return audioContext;
  }

  function playTone(frequency, startOffset, duration, volume, type = 'sine') {
    if (muted) return;
    const context = ensureContext();
    if (!context) return;
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    const startAt = context.currentTime + startOffset;
    oscillator.type = type;
    oscillator.frequency.setValueAtTime(frequency, startAt);
    gain.gain.setValueAtTime(0.0001, startAt);
    gain.gain.exponentialRampToValueAtTime(volume, startAt + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, startAt + duration);
    oscillator.connect(gain).connect(context.destination);
    oscillator.start(startAt);
    oscillator.stop(startAt + duration + 0.05);
  }

  return {
    unlock() {
      if (!muted) ensureContext();
    },
    playFound(comboStreak) {
      const base = 660 + Math.min(comboStreak, 6) * 60;
      playTone(base, 0, 0.22, 0.16);
      playTone(base * 1.5, 0.09, 0.3, 0.14);
    },
    playWrong() {
      playTone(170, 0, 0.24, 0.14, 'triangle');
      playTone(128, 0.1, 0.3, 0.12, 'triangle');
    },
    playHint() {
      playTone(880, 0, 0.18, 0.1);
      playTone(1174, 0.12, 0.24, 0.09);
    },
    playWin() {
      [523, 659, 784, 1046].forEach((note, index) => {
        playTone(note, index * 0.14, 0.42, 0.15);
      });
    },
    playLose() {
      [392, 330, 262].forEach((note, index) => {
        playTone(note, index * 0.18, 0.4, 0.12, 'triangle');
      });
    },
    toggleMuted() {
      muted = !muted;
      return muted;
    },
    isMuted() {
      return muted;
    },
  };
}
