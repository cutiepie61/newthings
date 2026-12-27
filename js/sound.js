// Music box, sound effects and read-aloud
const Sound = {
  ctx: null, bus: null, timer: 0, step: 0, at: 0,
  wake() {
    if (!this.ctx) try {
      this.ctx = new (window.AudioContext || window.webkitAudioContext)();
      this.bus = this.ctx.createGain(); this.bus.gain.value = 0; this.bus.connect(this.ctx.destination);
    } catch { return false; }
    if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
    return true;
  },
  tone(f, t, len, vol, type = 'sine', to, out) {
    const o = this.ctx.createOscillator(), g = this.ctx.createGain();
    o.type = type; o.frequency.setValueAtTime(f, t); if (to) o.frequency.exponentialRampToValueAtTime(to, t + len);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + .015); g.gain.exponentialRampToValueAtTime(0.0001, t + len);
    o.connect(g); g.connect(out || this.ctx.destination); o.start(t); o.stop(t + len + .05);
  },
  fx(name) {
    if (!S.fx || !this.wake()) return;
    const t = this.ctx.currentTime + .01, n = (f, d, l = .25, v = .09, y, to) => this.tone(f, t + d, l, v, y, to);
    ({ pop: () => n(520, 0, .12, .08, 'sine', 880), page: () => { n(660, 0, .14, .05); n(880, .07, .18, .05); },
      yes: () => [523, 659, 784].forEach((f, i) => n(f, i * .08, .3, .08, 'triangle')), no: () => n(300, 0, .3, .06, 'triangle', 200),
      meow: () => { n(620, 0, .16, .06, 'triangle', 980); n(960, .15, .34, .06, 'triangle', 520); }, woof: () => { n(330, 0, .1, .1, 'triangle', 190); n(360, .17, .12, .1, 'triangle', 180); },
      punch: () => { n(170, 0, .13, .22, 'triangle', 60); n(900, 0, .05, .05, 'square', 200); }, power: () => [330, 440, 587, 880].forEach((f, i) => n(f, i * .09, .22, .07, 'triangle', f * 1.2)),
      boom: () => { n(150, 0, .32, .28, 'triangle', 42); n(620, .02, .3, .06, 'triangle', 1500); }, bell: () => [0, .22].forEach(d => { n(1180, d, .5, .07, 'triangle'); n(1770, d, .35, .03); }),
      win: () => [523, 659, 784, 1047, 784, 1047, 1319].forEach((f, i) => n(f, i * .11, .5, .08, 'triangle')), beat: () => { n(90, 0, .12, .25, 'sine', 50); n(75, .16, .14, .18, 'sine', 45); } })[name]?.();
  },
  // A slow, never-repeating pentatonic music box over four soft chords
  music(on) {
    clearInterval(this.timer); this.timer = 0;
    if (!on) { if (this.bus) this.bus.gain.setTargetAtTime(0, this.ctx.currentTime, .3); return; }
    if (!this.wake()) return;
    this.level(); this.at = this.ctx.currentTime + .1;
    const chords = [[130.8, 196, 329.6], [110, 164.8, 261.6], [87.3, 174.6, 261.6], [98, 146.8, 246.9]], scale = [523.3, 587.3, 659.3, 784, 880, 1046.5];
    let last = 2;
    this.timer = setInterval(() => {
      if (document.hidden) { this.at = Math.max(this.at, this.ctx.currentTime + .2); return; }
      while (this.at < this.ctx.currentTime + .6) {
        const b = this.step % 8, c = chords[(this.step >> 3) % 4];
        if (b === 0) c.forEach((f, i) => this.tone(f, this.at + i * .05, 3.6, .05, 'sine', 0, this.bus));
        if (b % 2 === 0 ? Math.random() < .8 : Math.random() < .3) {
          last = Math.max(0, Math.min(5, last + Math.floor(Math.random() * 5) - 2));
          this.tone(scale[last], this.at, 1.5, .05, 'sine', 0, this.bus); this.tone(scale[last] * 2, this.at, .7, .012, 'sine', 0, this.bus);
        }
        this.step++; this.at += .42;
      }
    }, 200);
  },
  level(duck) { if (this.bus) this.bus.gain.setTargetAtTime(S.music ? (duck ? .12 : S.vol) : 0, this.ctx.currentTime, .25); }
};
document.addEventListener('visibilitychange', () => { if (Sound.bus) document.hidden ? Sound.bus.gain.setTargetAtTime(0, Sound.ctx.currentTime, .1) : Sound.level(); });

// Read-aloud: the device's own voice for a language first, then Claude's voice, else say it is missing
const Voice = {
  run: 0, claude: null,
  pick(l) { try { const v = speechSynthesis.getVoices().filter(v => v.lang.toLowerCase().startsWith(l) && (navigator.onLine || v.localService)); return v.find(x => /natural|premium|enhanced|google/i.test(x.name)) || v.find(x => x.default) || v[0]; } catch { return null; } },
  stop() { this.run++; try { speechSynthesis.cancel(); } catch {} try { this.claude?.stop(); } catch {} Sound.level(); document.body.classList.remove('talking'); this.onend?.(); this.onend = null; },
  one(text, l) {
    const v = this.pick(l);
    if (v) return new Promise(ok => {
      const u = new SpeechSynthesisUtterance(text); u.voice = v; u.lang = v.lang; u.rate = S.rate; u.pitch = 1.08; u.onend = () => ok(true); u.onerror = () => ok(false);
      Voice.keep = u; setTimeout(() => ok(false), 1500 + text.length * 160 / S.rate); speechSynthesis.speak(u);
    });
    if (this.claude) return this.claude.speak(text, { language: l, rate: Math.max(.7, S.rate) }).then(() => true, () => false);
    return Promise.resolve(null);
  },
  async say(list, onend) {
    this.stop(); const id = this.run; this.onend = onend; Sound.level(true); document.body.classList.add('talking');
    for (const [text, l] of list) {
      const r = await this.one(text, l); if (id !== this.run) return;
      if (r === null && !this.told) this.told = !toast(l === 'vi' ? t('This device has no Vietnamese voice installed', 'Máy này chưa cài giọng đọc tiếng Việt') : t('This device has no English voice installed', 'Máy này chưa cài giọng đọc tiếng Anh'));
    }
    Sound.level(); document.body.classList.remove('talking'); this.onend = null; onend?.(true);
  }
};
try { speechSynthesis.getVoices(); speechSynthesis.onvoiceschanged = () => {}; } catch {}
