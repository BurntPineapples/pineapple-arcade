// Pineapple Originals shared kit: crisp full-screen canvas, tiny synth sound, best scores, overlay menus.
'use strict';
const Kit = (() => {
  document.head.insertAdjacentHTML('beforeend', `<style>
html,body{margin:0;height:100%;overflow:hidden;background:#07040f;touch-action:none;user-select:none;-webkit-user-select:none;font-family:system-ui,"Segoe UI",Roboto,sans-serif}
canvas{display:block}
.kit-ov{position:fixed;inset:0;display:flex;align-items:center;justify-content:center;background:rgba(7,4,16,.55);backdrop-filter:blur(4px);z-index:10;color:#fff;text-align:center;animation:kitIn .25s ease}
.kit-ov[hidden]{display:none}
@keyframes kitIn{from{opacity:0}}
.kit-card{padding:28px 34px 24px;border-radius:22px;background:rgba(22,16,44,.88);border:1px solid rgba(255,255,255,.12);box-shadow:0 24px 70px rgba(0,0,0,.55);max-width:min(440px,88vw)}
.kit-card h1{margin:0 0 8px;font-size:clamp(30px,7vw,42px);line-height:1.05;letter-spacing:.3px;background:linear-gradient(90deg,#ffd23f,#ff4fa3);-webkit-background-clip:text;background-clip:text;color:transparent}
.kit-card p{margin:7px 0;color:#c9c3e6;font-size:15px;line-height:1.5}
.kit-card .big{font-size:48px;font-weight:800;color:#fff;margin:4px 0 0}
.kit-card .dim{color:#8f87b3;font-size:13px}
.kit-btn{margin:16px 6px 0;padding:12px 30px;border:0;border-radius:14px;font:800 17px system-ui,sans-serif;color:#1a0b1a;background:linear-gradient(90deg,#ffd23f,#ff4fa3);cursor:pointer;transition:transform .12s}
.kit-btn:hover{transform:translateY(-2px)}.kit-btn.alt{background:rgba(255,255,255,.1);color:#fff}
kbd{display:inline-block;min-width:18px;padding:1px 6px;border-radius:6px;border:1px solid rgba(255,255,255,.25);background:rgba(255,255,255,.08);font:600 13px system-ui,sans-serif;color:#fff}
.kit-mute{position:fixed;top:10px;right:10px;z-index:11;width:40px;height:40px;border-radius:50%;border:1px solid rgba(255,255,255,.18);background:rgba(0,0,0,.35);color:#fff;font-size:17px;cursor:pointer}
</style>`);

  // canvas sized to the window at device resolution; draw in CSS pixels via cv.W / cv.H
  function canvas(cv) {
    const ctx = cv.getContext('2d');
    const fit = () => {
      const d = Math.min(devicePixelRatio || 1, 2);
      cv.W = innerWidth; cv.H = innerHeight;
      cv.width = Math.round(cv.W * d); cv.height = Math.round(cv.H * d);
      cv.style.width = cv.W + 'px'; cv.style.height = cv.H + 'px';
      ctx.setTransform(d, 0, 0, d, 0, 0);
    };
    addEventListener('resize', fit); fit();
    return ctx;
  }

  // sound: browsers only allow audio after a click/key, so the context starts on first input
  let ac = null, muted = localStorage.getItem('po_mute') === '1';
  const unlock = () => { if (!ac) try { ac = new AudioContext(); } catch { return; } if (ac.state === 'suspended') ac.resume(); };
  addEventListener('pointerdown', unlock); addEventListener('keydown', unlock);
  function tone(freq, dur = .1, type = 'sine', vol = .12, toFreq) {
    if (muted || !ac) return;
    const t = ac.currentTime, o = ac.createOscillator(), g = ac.createGain();
    o.type = type; o.frequency.setValueAtTime(freq, t);
    if (toFreq) o.frequency.exponentialRampToValueAtTime(toFreq, t + dur);
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
    o.connect(g).connect(ac.destination); o.start(t); o.stop(t + dur + .02);
  }
  let noiseBuf = null;
  function noise(dur = .3, vol = .2, freq = 900) {
    if (muted || !ac) return;
    if (!noiseBuf) { noiseBuf = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
    const t = ac.currentTime, s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain();
    s.buffer = noiseBuf; f.type = 'lowpass'; f.frequency.value = freq;
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
    s.connect(f).connect(g).connect(ac.destination); s.start(t); s.stop(t + dur);
  }

  const btn = document.createElement('button');
  btn.className = 'kit-mute'; btn.title = 'Sound on/off (M)';
  const paint = () => btn.textContent = muted ? '🔇' : '🔊';
  const toggle = () => { muted = !muted; localStorage.setItem('po_mute', muted ? '1' : '0'); paint(); };
  btn.onclick = e => { e.stopPropagation(); toggle(); btn.blur(); };
  btn.onpointerdown = e => e.stopPropagation();
  addEventListener('keydown', e => { if (e.key === 'm' || e.key === 'M') toggle(); });
  addEventListener('DOMContentLoaded', () => { paint(); document.body.append(btn); });

  // best score per game; returns the (possibly new) best. lower=true for times.
  function best(key, val, lower = false) {
    const k = 'po_best_' + key, raw = localStorage.getItem(k), b = raw === null ? null : +raw;
    if (val !== undefined && (b === null || (lower ? val < b : val > b))) { localStorage.setItem(k, val); return val; }
    return b;
  }

  // overlay card; buttons with data-act call handlers[act]
  let ov = null;
  function overlay(html, handlers = {}) {
    if (!ov) { ov = document.createElement('div'); ov.className = 'kit-ov'; document.body.append(ov); }
    if (!html) { ov.hidden = true; ov.innerHTML = ''; return; }
    ov.hidden = false; ov.innerHTML = `<div class="kit-card">${html}</div>`;
    ov.querySelectorAll('[data-act]').forEach(b => b.onclick = e => { e.stopPropagation(); handlers[b.dataset.act]?.(); });
    ov.onpointerdown = e => e.stopPropagation();
    return ov;
  }
  const overlayOpen = () => ov && !ov.hidden;

  return { canvas, tone, noise, best, overlay, overlayOpen, get muted() { return muted; } };
})();
