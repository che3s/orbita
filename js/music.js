/*
 * Música ambiental generada en el navegador con la Web Audio API.
 * No usa archivos de audio: acordes largos y suaves, campanas ocasionales de
 * una escala pentatónica y un viento muy tenue, todo con mucha reverberación.
 *
 * Los navegadores no dejan sonar audio hasta que la persona interactúa con la
 * página, así que la música arranca con el primer clic, toque o tecla.
 */
window.Ambient = (function () {
  const VOLUME = 0.22;
  const CHORD_SECONDS = 14;

  // Progresión tranquila en re: Dmaj9, Bm9, Gmaj7(#11), Asus2/E (notas MIDI).
  const CHORDS = [
    [38, 45, 54, 61, 64],
    [35, 42, 50, 57, 61],
    [43, 50, 54, 59, 61],
    [40, 47, 52, 57, 59],
  ];
  const BELLS = [62, 64, 66, 69, 71, 74, 76, 78, 81]; // pentatónica de re mayor

  let ctx = null;
  let master = null;
  let bus = null;
  let reverb = null;
  let running = false;
  let timers = [];
  let chordIndex = 0;
  let wind = null;

  const freq = (m) => 440 * Math.pow(2, (m - 69) / 12);
  const rand = (a, b) => a + Math.random() * (b - a);

  function impulse(seconds) {
    const len = Math.round(ctx.sampleRate * seconds);
    const buf = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let c = 0; c < 2; c++) {
      const d = buf.getChannelData(c);
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3);
    }
    return buf;
  }

  function build() {
    ctx = new (window.AudioContext || window.webkitAudioContext)();

    master = ctx.createGain();
    master.gain.value = 0;
    const tone = ctx.createBiquadFilter();
    tone.type = "lowpass";
    tone.frequency.value = 2600;
    master.connect(tone).connect(ctx.destination);

    bus = ctx.createGain(); // señal seca
    bus.gain.value = 0.55;
    bus.connect(master);

    reverb = ctx.createConvolver();
    reverb.buffer = impulse(6);
    const wet = ctx.createGain();
    wet.gain.value = 0.9;
    reverb.connect(wet).connect(master);

    // Viento: ruido filtrado cuyo tono sube y baja muy despacio.
    const noise = ctx.createBuffer(1, ctx.sampleRate * 4, ctx.sampleRate);
    const nd = noise.getChannelData(0);
    for (let i = 0; i < nd.length; i++) nd[i] = Math.random() * 2 - 1;
    const src = ctx.createBufferSource();
    src.buffer = noise;
    src.loop = true;
    const band = ctx.createBiquadFilter();
    band.type = "bandpass";
    band.frequency.value = 500;
    band.Q.value = 0.8;
    const lfo = ctx.createOscillator();
    lfo.frequency.value = 1 / 32;
    const lfoAmt = ctx.createGain();
    lfoAmt.gain.value = 320;
    lfo.connect(lfoAmt).connect(band.frequency);
    const windGain = ctx.createGain();
    windGain.gain.value = 0.035;
    src.connect(band).connect(windGain);
    windGain.connect(reverb);
    windGain.connect(bus);
    src.start();
    lfo.start();
    wind = { src, lfo };
  }

  // Una nota del colchón de acordes: dos osciladores ligeramente desafinados.
  function padNote(m, start, dur) {
    const g = ctx.createGain();
    const lp = ctx.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.value = m < 45 ? 500 : 1400;
    const peak = m < 45 ? 0.11 : 0.055;
    g.gain.setValueAtTime(0, start);
    g.gain.linearRampToValueAtTime(peak, start + 5);
    g.gain.setValueAtTime(peak, start + dur - 6);
    g.gain.linearRampToValueAtTime(0, start + dur);
    lp.connect(g);
    g.connect(bus);
    g.connect(reverb);

    [["sine", -6], ["triangle", 7]].forEach(([type, cents]) => {
      const o = ctx.createOscillator();
      o.type = type;
      o.frequency.value = freq(m);
      o.detune.value = cents;
      const og = ctx.createGain();
      og.gain.value = type === "sine" ? 1 : 0.35;
      o.connect(og).connect(lp);
      o.start(start);
      o.stop(start + dur + 0.1);
      o.onended = () => og.disconnect();
    });
  }

  function bell(m, start) {
    const pan = ctx.createStereoPanner ? ctx.createStereoPanner() : null;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0, start);
    g.gain.linearRampToValueAtTime(0.05, start + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, start + 4.5);
    if (pan) {
      pan.pan.value = rand(-0.6, 0.6);
      g.connect(pan);
      pan.connect(reverb);
      pan.connect(bus);
    } else {
      g.connect(reverb);
      g.connect(bus);
    }
    [[1, 1], [2, 0.18], [3.01, 0.05]].forEach(([mult, amp]) => {
      const o = ctx.createOscillator();
      o.type = "sine";
      o.frequency.value = freq(m) * mult;
      const og = ctx.createGain();
      og.gain.value = amp;
      o.connect(og).connect(g);
      o.start(start);
      o.stop(start + 4.6);
      o.onended = () => og.disconnect();
    });
  }

  function later(fn, ms) {
    const id = setTimeout(() => {
      timers = timers.filter((t) => t !== id);
      if (running) fn();
    }, ms);
    timers.push(id);
  }

  function chordLoop() {
    const t = ctx.currentTime + 0.1;
    // Cada acorde dura un poco más que su turno para que se solapen sin cortes.
    CHORDS[chordIndex].forEach((m) => padNote(m, t, CHORD_SECONDS + 6));
    chordIndex = (chordIndex + 1) % CHORDS.length;
    later(chordLoop, CHORD_SECONDS * 1000);
  }

  function bellLoop() {
    const t = ctx.currentTime + 0.05;
    const first = Math.floor(rand(0, BELLS.length));
    bell(BELLS[first], t);
    if (Math.random() < 0.4) bell(BELLS[Math.min(BELLS.length - 1, first + 2)], t + rand(0.4, 0.9));
    later(bellLoop, rand(3500, 8000));
  }

  function start() {
    if (running) return;
    if (!ctx) build();
    running = true;
    ctx.resume();
    const now = ctx.currentTime;
    master.gain.cancelScheduledValues(now);
    master.gain.setValueAtTime(master.gain.value, now);
    master.gain.linearRampToValueAtTime(VOLUME, now + 5);
    chordLoop();
    later(bellLoop, 2500);
  }

  function stop() {
    if (!running) return;
    running = false;
    timers.forEach(clearTimeout);
    timers = [];
    const now = ctx.currentTime;
    master.gain.cancelScheduledValues(now);
    master.gain.setValueAtTime(master.gain.value, now);
    master.gain.linearRampToValueAtTime(0, now + 1.5);
    setTimeout(() => {
      if (!running && ctx) ctx.suspend();
    }, 1700);
  }

  return {
    start,
    stop,
    get playing() {
      return running;
    },
    supported: !!(window.AudioContext || window.webkitAudioContext),
  };
})();
