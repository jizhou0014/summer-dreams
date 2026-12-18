(function () {
  'use strict';

  var ctx = null, master = null;
  var cicadaTimer = null, fanTimer = null;
  var enabled = true;

  function ensureCtx() {
    if (ctx) return ctx;
    try {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
      master = ctx.createGain();
      master.gain.value = 0.0;
      master.connect(ctx.destination);
      return ctx;
    } catch (e) { return null; }
  }

  function fadeMaster(to, sec) {
    if (!master) return;
    var now = ctx.currentTime;
    master.gain.cancelScheduledValues(now);
    master.gain.setValueAtTime(master.gain.value, now);
    master.gain.linearRampToValueAtTime(to, now + (sec || 1));
  }

  function noiseBuffer(seconds) {
    var len = Math.floor(ctx.sampleRate * seconds);
    var buf = ctx.createBuffer(1, len, ctx.sampleRate);
    var d = buf.getChannelData(0);
    for (var i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    return buf;
  }

  function cicadaChirp() {
    if (!enabled || !ctx) return;
    var now = ctx.currentTime;
    var src = ctx.createBufferSource();
    src.buffer = noiseBuffer(0.7);
    var bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = 4200 + Math.random() * 900;
    bp.Q.value = 9;
    var g = ctx.createGain();
    g.gain.setValueAtTime(0, now);
    g.gain.linearRampToValueAtTime(0.055, now + 0.12);
    g.gain.linearRampToValueAtTime(0.03, now + 0.4);
    g.gain.linearRampToValueAtTime(0, now + 0.68);
    src.connect(bp); bp.connect(g); g.connect(master);
    src.start(now); src.stop(now + 0.7);
  }

  function fanTick() {
    if (!enabled || !ctx) return;
    var now = ctx.currentTime;
    var osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(62, now);
    osc.frequency.linearRampToValueAtTime(48, now + 0.18);
    var g = ctx.createGain();
    g.gain.setValueAtTime(0.018, now);
    g.gain.linearRampToValueAtTime(0, now + 0.2);
    osc.connect(g); g.connect(master);
    osc.start(now); osc.stop(now + 0.22);
  }

  function startCicadas() {
    if (!ensureCtx()) return;
    if (ctx.state === 'suspended') ctx.resume();
    stopCicadas();
    fadeMaster(0.8, 2);
    cicadaChirp();
    cicadaTimer = setInterval(cicadaChirp, 1900 + Math.random() * 800);
  }

  function stopCicadas() {
    if (cicadaTimer) { clearInterval(cicadaTimer); cicadaTimer = null; }
    if (fanTimer) { clearInterval(fanTimer); fanTimer = null; }
    fadeMaster(0, 1.2);
  }

  function startFan() {
    if (!ensureCtx()) return;
    if (ctx.state === 'suspended') ctx.resume();
    stopCicadas();
    fadeMaster(0.7, 1.5);
    fanTick();
    fanTimer = setInterval(fanTick, 900);
  }

  function beep(freq, dur) {
    if (!enabled || !ensureCtx()) return;
    if (ctx.state === 'suspended') ctx.resume();
    var now = ctx.currentTime;
    var osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.value = freq || 660;
    var g = ctx.createGain();
    g.gain.setValueAtTime(0.06, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + (dur || 0.08));
    osc.connect(g); g.connect(ctx.destination);
    osc.start(now); osc.stop(now + (dur || 0.08));
  }

  function setEnabled(v) {
    enabled = v;
    if (!v) stopCicadas();
  }

  window.FanxiaAudio = {
    startCicadas: startCicadas,
    stopCicadas: stopCicadas,
    startFan: startFan,
    beep: beep,
    setEnabled: setEnabled,
    isEnabled: function () { return enabled; }
  };
})();
