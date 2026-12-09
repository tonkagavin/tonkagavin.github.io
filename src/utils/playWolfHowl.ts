interface HowlSegment {
  start: number;
  duration: number;
  startFreq: number;
  peakFreq: number;
  endFreq: number;
  peakTimeRatio: number;
  gain: number;
  vibratoDepth: number;
}

/**
 * Plays the NC State Wolfpack "AWOOOOO — WOO — WOO — AWOOOOO!" howl.
 * If `/wolf-howl.mp3` exists in `public/`, plays the real audio clip;
 * otherwise falls back to a vocal-formant Web Audio API wolf howl synthesis.
 */
export function playWolfHowl(): void {
  if (typeof window === 'undefined') return;

  if (typeof Audio !== 'undefined') {
    const clip = new Audio('/wolf-howl.mp3');
    clip.volume = 0.65;
    const playResult = clip.play?.();
    if (playResult && typeof playResult.catch === 'function') {
      void playResult.catch(() => {
        playSynthesizedWolfpackHowl();
      });
      return;
    }
  }

  playSynthesizedWolfpackHowl();
}

function createNoiseBuffer(context: AudioContext, durationSeconds: number): AudioBuffer {
  const sampleCount = Math.floor(context.sampleRate * durationSeconds);
  const buffer = context.createBuffer(1, sampleCount, context.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < sampleCount; i += 1) {
    data[i] = Math.random() * 2 - 1;
  }
  return buffer;
}

function playSynthesizedWolfpackHowl(): void {
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return;

  try {
    const context = new AudioCtx();
    const now = context.currentTime;
    const noiseBuffer = createNoiseBuffer(context, 1.6);

    // NC State Wolfpack cadence: long "awooooo" -> short "woo" -> short "woo" -> long "awooooo!"
    const segments: HowlSegment[] = [
      {
        start: 0.0,
        duration: 1.0,
        startFreq: 420,
        peakFreq: 780,
        endFreq: 660,
        peakTimeRatio: 0.35,
        gain: 0.24,
        vibratoDepth: 12,
      },
      {
        start: 1.08,
        duration: 0.18,
        startFreq: 540,
        peakFreq: 820,
        endFreq: 620,
        peakTimeRatio: 0.42,
        gain: 0.22,
        vibratoDepth: 5,
      },
      {
        start: 1.32,
        duration: 0.18,
        startFreq: 580,
        peakFreq: 860,
        endFreq: 650,
        peakTimeRatio: 0.42,
        gain: 0.23,
        vibratoDepth: 5,
      },
      {
        start: 1.58,
        duration: 1.5,
        startFreq: 480,
        peakFreq: 900,
        endFreq: 560,
        peakTimeRatio: 0.32,
        gain: 0.25,
        vibratoDepth: 15,
      },
    ];

    for (const seg of segments) {
      const t0 = now + seg.start;
      const tPeak = t0 + seg.duration * seg.peakTimeRatio;
      const tEnd = t0 + seg.duration;

      // Dual slightly-detuned vocal oscillators + sub-octave chest/bass layer
      const oscA = context.createOscillator();
      const oscB = context.createOscillator();
      const subOsc = context.createOscillator();
      const oscBGain = context.createGain();
      const subGain = context.createGain();
      const vibratoOsc = context.createOscillator();
      const vibratoGain = context.createGain();

      oscA.type = 'sawtooth';
      oscB.type = 'triangle';
      subOsc.type = 'sine';
      oscBGain.gain.setValueAtTime(0.55, t0);
      subGain.gain.setValueAtTime(0.45, t0);

      oscA.frequency.setValueAtTime(seg.startFreq, t0);
      oscA.frequency.exponentialRampToValueAtTime(seg.peakFreq, tPeak);
      oscA.frequency.exponentialRampToValueAtTime(seg.endFreq, tEnd);

      oscB.frequency.setValueAtTime(seg.startFreq * 1.008, t0);
      oscB.frequency.exponentialRampToValueAtTime(seg.peakFreq * 1.008, tPeak);
      oscB.frequency.exponentialRampToValueAtTime(seg.endFreq * 1.008, tEnd);

      subOsc.frequency.setValueAtTime(seg.startFreq * 0.5, t0);
      subOsc.frequency.exponentialRampToValueAtTime(seg.peakFreq * 0.5, tPeak);
      subOsc.frequency.exponentialRampToValueAtTime(seg.endFreq * 0.5, tEnd);

      vibratoOsc.type = 'sine';
      vibratoOsc.frequency.setValueAtTime(5.0, t0);
      vibratoGain.gain.setValueAtTime(seg.vibratoDepth, t0);
      vibratoOsc.connect(vibratoGain);
      vibratoGain.connect(oscA.frequency);
      vibratoGain.connect(oscB.frequency);
      vibratoGain.connect(subOsc.frequency);

      // Two parallel vowel-formant filters ("oo" / "aw") tuned for higher wolf pitch
      const formant1 = context.createBiquadFilter();
      formant1.type = 'bandpass';
      formant1.frequency.setValueAtTime(680, t0);
      formant1.frequency.exponentialRampToValueAtTime(1050, tPeak);
      formant1.frequency.exponentialRampToValueAtTime(640, tEnd);
      formant1.Q.setValueAtTime(4.2, t0);

      const formant2 = context.createBiquadFilter();
      formant2.type = 'bandpass';
      formant2.frequency.setValueAtTime(1400, t0);
      formant2.frequency.exponentialRampToValueAtTime(1900, tPeak);
      formant2.frequency.exponentialRampToValueAtTime(1250, tEnd);
      formant2.Q.setValueAtTime(5.2, t0);

      const formant2Gain = context.createGain();
      formant2Gain.gain.setValueAtTime(0.42, t0);

      // Breathy air/rasp noise layer
      const noiseSource = context.createBufferSource();
      noiseSource.buffer = noiseBuffer;
      const noiseFilter = context.createBiquadFilter();
      noiseFilter.type = 'bandpass';
      noiseFilter.frequency.setValueAtTime(1350, t0);
      noiseFilter.Q.setValueAtTime(2.5, t0);
      const noiseGain = context.createGain();
      noiseGain.gain.setValueAtTime(0.07, t0);

      // Warm master lowpass + smooth vocal envelope
      const warmthFilter = context.createBiquadFilter();
      warmthFilter.type = 'lowpass';
      warmthFilter.frequency.setValueAtTime(2400, t0);

      const envGain = context.createGain();
      const attack = Math.min(0.12, seg.duration * 0.22);
      const releaseStart = t0 + seg.duration * 0.65;
      envGain.gain.setValueAtTime(0.0001, t0);
      envGain.gain.exponentialRampToValueAtTime(seg.gain, t0 + attack);
      envGain.gain.setValueAtTime(seg.gain * 0.92, releaseStart);
      envGain.gain.exponentialRampToValueAtTime(0.0001, tEnd);

      oscA.connect(formant1);
      oscA.connect(formant2);
      oscB.connect(oscBGain);
      oscBGain.connect(formant1);
      oscBGain.connect(formant2);
      subOsc.connect(subGain);
      subGain.connect(warmthFilter);

      formant1.connect(warmthFilter);
      formant2.connect(formant2Gain);
      formant2Gain.connect(warmthFilter);

      noiseSource.connect(noiseFilter);
      noiseFilter.connect(noiseGain);
      noiseGain.connect(warmthFilter);

      warmthFilter.connect(envGain);
      envGain.connect(context.destination);

      oscA.start(t0);
      oscB.start(t0);
      subOsc.start(t0);
      vibratoOsc.start(t0);
      noiseSource.start(t0);

      oscA.stop(tEnd + 0.05);
      oscB.stop(tEnd + 0.05);
      subOsc.stop(tEnd + 0.05);
      vibratoOsc.stop(tEnd + 0.05);
      noiseSource.stop(tEnd + 0.05);
    }

    window.setTimeout(() => {
      void context.close();
    }, 3600);
  } catch {
    // Ignore autoplay or audio hardware errors
  }
}
