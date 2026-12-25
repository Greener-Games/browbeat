/** Every sound is synthesised, so there are no audio files to download or license. */

let context: AudioContext | null = null;

function getContext(): AudioContext | null {
  if (typeof AudioContext === 'undefined') return null;
  context ??= new AudioContext();
  if (context.state !== 'running') void context.resume();
  return context;
}

interface Note {
  from: number;
  to?: number;
  delay?: number;
  length: number;
  volume?: number;
  type?: OscillatorType;
}

function playNotes(notes: Note[]): void {
  const audio = getContext();
  if (!audio) return;
  for (const { from, to, delay = 0, length, volume = 0.3, type = 'triangle' } of notes) {
    const start = audio.currentTime + delay;
    const oscillator = audio.createOscillator();
    const gain = audio.createGain();
    oscillator.type = type;
    oscillator.frequency.setValueAtTime(from, start);
    if (to) oscillator.frequency.exponentialRampToValueAtTime(to, start + length);
    gain.gain.setValueAtTime(0.001, start);
    gain.gain.linearRampToValueAtTime(volume, start + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.001, start + length);
    oscillator.connect(gain).connect(audio.destination);
    oscillator.start(start);
    oscillator.stop(start + length + 0.02);
  }
}

/** Wakes the audio engine. Browsers only allow this during a tap, so call it from one. */
export function unlockAudio(): void {
  getContext();
}

/** Rising two-note chime for a correct guess. */
export function playCorrect(): void {
  playNotes([
    { from: 659.25, length: 0.14 },
    { from: 987.77, delay: 0.1, length: 0.32 },
  ]);
}

/** Falling slide for a pass, clearly different from a correct guess without looking. */
export function playPass(): void {
  playNotes([{ from: 330, to: 150, length: 0.32 }]);
}

/** One beep of the countdown, or of the last few seconds. */
export function playBeep(isLast = false): void {
  playNotes([{ from: isLast ? 1046.5 : 523.25, length: isLast ? 0.4 : 0.12 }]);
}

/** Buzzer at the end of a round. */
export function playTimeUp(): void {
  playNotes([
    { from: 196, length: 0.28, type: 'sawtooth', volume: 0.2 },
    { from: 147, delay: 0.26, length: 0.6, type: 'sawtooth', volume: 0.2 },
  ]);
}
