/**
 * The intro's sound, synthesised with the Web Audio API (no audio files):
 * a suspense riser (rising drone, sweeping noise), a slap for every letter
 * landing, and a "reveal" hit (sub boom, crash and a big chord).
 */

function noiseBuffer(ctx: AudioContext, seconds: number) {
  const buffer = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * seconds), ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  return buffer;
}

/** Suspense build-up from `t0` to `t1` (AudioContext time, seconds). */
export function playRiser(ctx: AudioContext, t0: number, t1: number) {
  const master = ctx.createGain();
  master.gain.setValueAtTime(0.0001, t0);
  master.gain.exponentialRampToValueAtTime(0.55, t1);
  master.gain.setTargetAtTime(0.0001, t1, 0.03);
  master.connect(ctx.destination);

  // Detuned saw drone, opening its filter as it climbs.
  const filter = ctx.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.setValueAtTime(180, t0);
  filter.frequency.exponentialRampToValueAtTime(2600, t1);
  filter.connect(master);
  for (const detune of [-9, 0, 9]) {
    const osc = ctx.createOscillator();
    osc.type = "sawtooth";
    osc.detune.value = detune;
    osc.frequency.setValueAtTime(55, t0);
    osc.frequency.exponentialRampToValueAtTime(110, t1);
    osc.connect(filter);
    osc.start(t0);
    osc.stop(t1 + 0.1);
  }

  // Noise "whoosh" sweeping upwards.
  const noise = ctx.createBufferSource();
  noise.buffer = noiseBuffer(ctx, t1 - t0 + 0.2);
  const band = ctx.createBiquadFilter();
  band.type = "bandpass";
  band.Q.value = 1.2;
  band.frequency.setValueAtTime(400, t0);
  band.frequency.exponentialRampToValueAtTime(7000, t1);
  const noiseGain = ctx.createGain();
  noiseGain.gain.setValueAtTime(0.0001, t0);
  noiseGain.gain.exponentialRampToValueAtTime(0.35, t1);
  noise.connect(band).connect(noiseGain).connect(master);
  noise.start(t0);
  noise.stop(t1 + 0.1);
}

/** One letter slapping onto the stage: a thump plus a short, bright smack. */
export function playSlap(ctx: AudioContext, t: number, pitch = 1) {
  const thump = ctx.createOscillator();
  const thumpGain = ctx.createGain();
  thump.frequency.setValueAtTime(170 * pitch, t);
  thump.frequency.exponentialRampToValueAtTime(55, t + 0.1);
  thumpGain.gain.setValueAtTime(0.8, t);
  thumpGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.14);
  thump.connect(thumpGain).connect(ctx.destination);
  thump.start(t);
  thump.stop(t + 0.15);

  const smack = ctx.createBufferSource();
  smack.buffer = noiseBuffer(ctx, 0.1);
  const band = ctx.createBiquadFilter();
  band.type = "bandpass";
  band.frequency.value = 1900 * pitch;
  band.Q.value = 0.9;
  const smackGain = ctx.createGain();
  smackGain.gain.setValueAtTime(0.9, t);
  smackGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.07);
  smack.connect(band).connect(smackGain).connect(ctx.destination);
  smack.start(t);
}

/** The reveal: sub boom, crash and a bright major chord at time `t`. */
export function playHit(ctx: AudioContext, t: number) {
  const boom = ctx.createOscillator();
  const boomGain = ctx.createGain();
  boom.frequency.setValueAtTime(95, t);
  boom.frequency.exponentialRampToValueAtTime(32, t + 0.9);
  boomGain.gain.setValueAtTime(1, t);
  boomGain.gain.exponentialRampToValueAtTime(0.0001, t + 1.6);
  boom.connect(boomGain).connect(ctx.destination);
  boom.start(t);
  boom.stop(t + 1.7);

  const crash = ctx.createBufferSource();
  crash.buffer = noiseBuffer(ctx, 1.6);
  const high = ctx.createBiquadFilter();
  high.type = "highpass";
  high.frequency.value = 2500;
  const crashGain = ctx.createGain();
  crashGain.gain.setValueAtTime(0.45, t);
  crashGain.gain.exponentialRampToValueAtTime(0.0001, t + 1.4);
  crash.connect(high).connect(crashGain).connect(ctx.destination);
  crash.start(t);

  const chordFilter = ctx.createBiquadFilter();
  chordFilter.type = "lowpass";
  chordFilter.frequency.setValueAtTime(4000, t);
  chordFilter.frequency.exponentialRampToValueAtTime(600, t + 2);
  const chordGain = ctx.createGain();
  chordGain.gain.setValueAtTime(0.22, t);
  chordGain.gain.exponentialRampToValueAtTime(0.0001, t + 2.2);
  chordFilter.connect(chordGain).connect(ctx.destination);
  for (const freq of [110, 164.81, 220, 277.18, 329.63]) {
    const osc = ctx.createOscillator();
    osc.type = "sawtooth";
    osc.frequency.value = freq;
    osc.connect(chordFilter);
    osc.start(t);
    osc.stop(t + 2.3);
  }
}
