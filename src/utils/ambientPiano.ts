/**
 * Subtle, felted ambient solo piano synthesized cleanly with the Web Audio API.
 * No external MP3 dependencies, works offline, starts strictly after user gesture.
 */

// Slow romantic Italian-cinema chord progression in D minor -> Bb -> F -> C -> Gm -> A7
const CHORDS: number[][] = [
  [146.83, 220.0, 261.63, 329.63, 349.23], // Dm9
  [116.54, 174.61, 220.0, 293.66, 349.23], // Bbmaj7
  [174.61, 220.0, 261.63, 329.63, 392.0],  // Fmaj9
  [130.81, 196.0, 246.94, 293.66, 329.63], // Cmaj7/add9
  [98.0, 196.0, 233.08, 293.66, 349.23],   // Gm7
  [110.0, 164.81, 220.0, 277.18, 329.63],  // A7(sus -> resolve)
];

// Gentle melody notes paired with each chord (sparse, tender)
const MELODY: Array<Array<{ note: number; beat: number; dur: number }>> = [
  [{ note: 587.33, beat: 0.5, dur: 2.2 }, { note: 523.25, beat: 2.8, dur: 2.4 }],
  [{ note: 440.0, beat: 0.6, dur: 2.6 }, { note: 523.25, beat: 3.1, dur: 1.9 }],
  [{ note: 587.33, beat: 0.4, dur: 2.0 }, { note: 659.25, beat: 2.3, dur: 1.6 }, { note: 523.25, beat: 3.7, dur: 1.8 }],
  [{ note: 493.88, beat: 0.6, dur: 2.4 }, { note: 440.0, beat: 2.9, dur: 2.2 }],
  [{ note: 466.16, beat: 0.5, dur: 2.2 }, { note: 392.0, beat: 2.8, dur: 2.2 }],
  [{ note: 440.0, beat: 0.7, dur: 2.2 }, { note: 415.3, beat: 3.2, dur: 2.2 }],
];

class AmbientPianoEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private filter: BiquadFilterNode | null = null;
  private timer: number | null = null;
  private chordIndex = 0;
  private isPlaying = false;
  private isMuted = false;

  private ensureContext(): boolean {
    if (typeof window === 'undefined') return false;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return false;
      this.ctx = new AudioCtx();

      this.filter = this.ctx.createBiquadFilter();
      this.filter.type = 'lowpass';
      this.filter.frequency.value = 1150;
      this.filter.Q.value = 0.65;

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0;

      // Soft warm stereo-like echo feedback for intimate cinema room ambience
      const delay = this.ctx.createDelay(1.2);
      delay.delayTime.value = 0.42;
      const delayGain = this.ctx.createGain();
      delayGain.gain.value = 0.24;
      const delayFilter = this.ctx.createBiquadFilter();
      delayFilter.type = 'lowpass';
      delayFilter.frequency.value = 780;

      this.filter.connect(this.masterGain);
      this.filter.connect(delay);
      delay.connect(delayFilter);
      delayFilter.connect(delayGain);
      delayGain.connect(delay);
      delayGain.connect(this.masterGain);

      this.masterGain.connect(this.ctx.destination);
    }
    return true;
  }

  private playNote(freq: number, startTime: number, duration: number, velocity: number) {
    if (!this.ctx || !this.filter) return;

    const osc1 = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const noteGain = this.ctx.createGain();

    // Warm felted piano blend
    osc1.type = 'triangle';
    osc1.frequency.setValueAtTime(freq, startTime);

    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(freq * 2, startTime);

    const osc2Gain = this.ctx.createGain();
    osc2Gain.gain.setValueAtTime(0.14, startTime);

    noteGain.gain.setValueAtTime(0.0001, startTime);
    noteGain.gain.linearRampToValueAtTime(velocity, startTime + 0.065);
    noteGain.gain.exponentialRampToValueAtTime(velocity * 0.42, startTime + duration * 0.35);
    noteGain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc1.connect(noteGain);
    osc2.connect(osc2Gain);
    osc2Gain.connect(noteGain);
    noteGain.connect(this.filter);

    osc1.start(startTime);
    osc2.start(startTime);
    osc1.stop(startTime + duration + 0.08);
    osc2.stop(startTime + duration + 0.08);
  }

  private scheduleBar() {
    if (!this.ctx || !this.isPlaying) return;
    const now = this.ctx.currentTime + 0.06;
    const chord = CHORDS[this.chordIndex % CHORDS.length];
    const melodyLine = MELODY[this.chordIndex % MELODY.length];

    // Gentle broken chord arpeggio
    chord.forEach((freq, idx) => {
      const offset = idx * 0.34;
      const vel = idx === 0 ? 0.14 : 0.065;
      this.playNote(freq, now + offset, 4.9 - offset * 0.4, vel);
    });

    // Tender high melody notes
    melodyLine.forEach((item) => {
      this.playNote(item.note, now + item.beat, item.dur, 0.072);
    });

    this.chordIndex = (this.chordIndex + 1) % CHORDS.length;
  }

  async start() {
    if (!this.ensureContext() || !this.ctx || !this.masterGain) return;
    if (this.ctx.state === 'suspended') {
      await this.ctx.resume();
    }
    this.isPlaying = true;
    this.isMuted = false;

    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setTargetAtTime(0.32, now, 0.6);

    if (this.timer === null) {
      this.scheduleBar();
      this.timer = window.setInterval(() => this.scheduleBar(), 5100);
    }
  }

  setMuted(muted: boolean) {
    this.isMuted = muted;
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setTargetAtTime(muted ? 0 : 0.32, now, 0.35);
  }

  /** Duck gently while the user watches our video */
  setDucked(ducked: boolean) {
    if (!this.ctx || !this.masterGain || !this.isPlaying || this.isMuted) return;
    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setTargetAtTime(ducked ? 0.0 : 0.32, now, 0.4);
  }

  toggle(): boolean {
    if (!this.isPlaying) {
      void this.start();
      return true;
    }
    this.setMuted(!this.isMuted);
    return !this.isMuted;
  }

  getActive(): boolean {
    return this.isPlaying && !this.isMuted;
  }

  stop() {
    this.isPlaying = false;
    if (this.timer !== null) {
      window.clearInterval(this.timer);
      this.timer = null;
    }
    if (this.ctx && this.masterGain) {
      this.masterGain.gain.setTargetAtTime(0, this.ctx.currentTime, 0.25);
    }
  }
}

export const ambientPiano = new AmbientPianoEngine();
