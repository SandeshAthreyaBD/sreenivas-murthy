/* Synthesised percussion. Swap any voice for a recorded sample later by
   replacing its function with a buffer player. */
const Sound = (() => {
  let ctx, out, noiseBuf;
  const SA = 146.8; // tonic

  function ready() {
    if (!ctx) {
      ctx = new (window.AudioContext || window.webkitAudioContext)();
      const comp = ctx.createDynamicsCompressor();
      comp.threshold.value = -14; comp.ratio.value = 4;
      out = ctx.createGain(); out.gain.value = 0.8;
      out.connect(comp).connect(ctx.destination);
      // short, warm room
      const len = ctx.sampleRate * 0.9, ir = ctx.createBuffer(2, len, ctx.sampleRate);
      for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3.5); }
      const rev = ctx.createConvolver(), wet = ctx.createGain(); rev.buffer = ir; wet.gain.value = 0.14;
      out.connect(rev).connect(wet).connect(comp);
      noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 0.5, ctx.sampleRate);
      const n = noiseBuf.getChannelData(0); for (let i = 0; i < n.length; i++) n[i] = Math.random() * 2 - 1;
    }
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }

  function tone(t, f, amp, dec, { glide = 1, type = 'sine', att = 0.002, glideT = 0.08 } = {}) {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type; o.frequency.setValueAtTime(f * glide, t); o.frequency.exponentialRampToValueAtTime(f, t + glideT);
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(amp, t + att); g.gain.exponentialRampToValueAtTime(0.0001, t + dec);
    o.connect(g).connect(out); o.start(t); o.stop(t + dec + 0.05);
  }
  function noise(t, amp, dec, type, freq, q = 0.8) {
    const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
    s.buffer = noiseBuf; f.type = type; f.frequency.value = freq; f.Q.value = q;
    g.gain.setValueAtTime(amp, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dec);
    s.connect(f).connect(g).connect(out); s.start(t, Math.random() * 0.2); s.stop(t + dec + 0.02);
  }

  // The loaded right head has near-harmonic partials, so it is built from whole multiples.
  const v = {
    tha:  t => { noise(t, 0.5, 0.05, 'lowpass', 900); tone(t, 118, 0.5, 0.11, { glide: 1.3 }); },
    thom: t => { tone(t, 73.4, 0.85, 0.75, { glide: 1.22, glideT: 0.14 }); tone(t, 147, 0.16, 0.25); noise(t, 0.16, 0.03, 'lowpass', 600); },
    dhi:  t => { tone(t, SA * 2, 0.34, 0.1); tone(t, SA * 4, 0.2, 0.06); noise(t, 0.45, 0.035, 'bandpass', 1900); },
    nam:  t => { tone(t, SA * 2, 0.13, 0.5); tone(t, SA * 4, 0.34, 0.85); tone(t, SA * 6, 0.2, 0.55); tone(t, SA * 8, 0.09, 0.3); noise(t, 0.34, 0.022, 'highpass', 2600); },
    dhin: t => { tone(t, SA * 2, 0.44, 0.95); tone(t, SA * 4, 0.16, 0.5); tone(t, SA * 6, 0.06, 0.3); noise(t, 0.2, 0.025, 'bandpass', 1500); },
    ghataHi: t => { tone(t, 587, 0.26, 0.16); tone(t, 1390, 0.15, 0.09); tone(t, 2480, 0.09, 0.05); noise(t, 0.22, 0.016, 'highpass', 3200); },
    ghataLo: t => { tone(t, 98, 0.5, 0.34, { glide: 1.12 }); tone(t, 587, 0.06, 0.08); },
    khanLo: t => { tone(t, 98, 0.5, 0.36, { glide: 1.9, glideT: 0.24 }); noise(t, 0.05, 0.12, 'highpass', 7000); },
    khanHi: t => { noise(t, 0.36, 0.03, 'bandpass', 1300); noise(t, 0.13, 0.13, 'highpass', 7600); tone(t, 330, 0.16, 0.06); },
    morsing: (t, i = 0) => {
      const o = ctx.createOscillator(), f = ctx.createBiquadFilter(), g = ctx.createGain();
      o.type = 'sawtooth'; o.frequency.value = SA / 2; f.type = 'bandpass'; f.Q.value = 9;
      const a = [700, 1200, 900, 1700][i % 4]; f.frequency.setValueAtTime(a, t); f.frequency.exponentialRampToValueAtTime(a * 1.7, t + 0.2);
      g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.6, t + 0.004); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.3);
      o.connect(f).connect(g).connect(out); o.start(t); o.stop(t + 0.34);
    },
    pakHi: t => { tone(t, 220, 0.3, 0.42); tone(t, 440, 0.16, 0.26); tone(t, 660, 0.06, 0.14); noise(t, 0.26, 0.03, 'bandpass', 1500); },
    pakLo: t => { tone(t, 65.4, 0.85, 0.7, { glide: 1.35, glideT: 0.18 }); tone(t, 131, 0.2, 0.3); noise(t, 0.14, 0.04, 'lowpass', 500); }
  };
  return { ready, now: () => ctx.currentTime, hit(name, when, i) { ready(); v[name](when || ctx.currentTime + 0.005, i); } };
})();
