// Cotton Ring: a quiz fight. Two people share one phone or one keyboard, or one person meets the computer. Right answers land the punches.
const KIT = {
  mochi: { g: '#e2557a', g2: '#b93d60', en: 'Flying Bone', vi: 'Khúc xương bay' },
  nori: { g: '#7d8fd6', g2: '#5f70b8', en: 'Dizzy Yarn', vi: 'Cuộn len chóng mặt' },
  may: { g: '#4fae9d', g2: '#37897b', en: 'Carrot Rocket', vi: 'Tên lửa cà rốt' },
  bo: { g: '#f0a13c', g2: '#c87c1f', en: 'Honey Bomb', vi: 'Hũ mật nổ tung' }
};
const THROWN = {
  mochi: `<g transform="rotate(-24 50 50)"><path d="M24 40a12 12 0 1 0-10 16 12 12 0 1 0 12 12L76 62a12 12 0 1 0 12-16 12 12 0 1 0-14-12z" fill="#fff6e6" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/></g>`,
  nori: `<circle cx="50" cy="50" r="33" fill="#97a7e4" stroke="${INK}" stroke-width="4"/><g fill="none" stroke="#5f70b8" stroke-width="4" stroke-linecap="round"><path d="M22 40q30-16 56 6M20 56q30-18 58 6M32 74q18-18 40-8M44 20q-12 30 4 60M62 22q-12 28 0 56"/></g><path d="M80 66q18 8 8 22" fill="none" stroke="#5f70b8" stroke-width="5" stroke-linecap="round"/>`,
  may: `<g fill="#73a87c" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"><path d="M30 42Q4 44 4 28q18-4 28 8Q22 14 36 8q12 12 6 30z"/></g><path d="M28 40q14-14 26-4 28 20 40 50 1 8-8 6Q52 82 30 58q-8-9-2-18z" fill="#f2954a" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><path d="M48 46l-8 7M62 58l-9 8M74 72l-8 6" stroke="#c8692a" stroke-width="4" stroke-linecap="round"/>`,
  bo: `<path d="M22 38h56q16 24 0 50-28 8-56 0-16-26 0-50z" fill="#f2b437" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><path d="M18 26h64q5 8 0 16-32 7-64 0-5-8 0-16z" fill="#fff0c4" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><path d="M30 42q0 20 7 20t7-14q0 24 8 24t8-28z" fill="#ffd978"/><path d="M50 84c-10-6-13-12-8-16 4-3 7 0 8 3 1-3 4-6 8-3 5 4 2 10-8 16z" fill="#fff6e6"/>`
};
const thrown = k => `<svg viewBox="0 0 100 100" aria-hidden="true">${THROWN[k]}</svg>`;

// A pet in the ring, looking to the right. mood: brave | hurt | happy | sad
function fighter(kind, mood = 'brave') {
  const f = FUR[kind], k = KIT[kind];
  const glove = (x, y, r) => `<g transform="translate(${x} ${y})"><circle r="${r}" fill="${k.g}" stroke="${INK}" stroke-width="4"/><path d="M${-r * .1} ${r * .92}A${r * .92} ${r * .92} 0 0 0 ${r * .9} ${-r * .2}Q${r * .5} ${r * .7} ${-r * .1} ${r * .92}z" fill="${k.g2}"/><path d="M${-r * .5} ${-r * .55}q${r * .5}-${r * .45} ${r * .95} 0" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".65"/><path d="M${-r * .2} ${r * .35}q${r * .3}-${r * .5} ${r * .65}-${r * .25}" fill="none" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/></g>`;
  const arm = (x1, y1, x2, y2, c) => `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${INK}" stroke-width="29" stroke-linecap="round"/><path d="M${x1} ${y1}L${x2} ${y2}" stroke="${c}" stroke-width="21" stroke-linecap="round"/>`;
  const tail = { mochi: `<path d="M66 194q-38-4-36-42 22 4 42 24z" fill="${f.ear}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>`, nori: `<path d="M68 200q-50 2-42-46 2-11 12-7-4 28 34 34z" fill="${f.ear2}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>`, may: `<circle cx="58" cy="192" r="16" fill="#fff" stroke="${INK}" stroke-width="4"/>`, bo: `<circle cx="60" cy="194" r="12" fill="${f.ear2}" stroke="${INK}" stroke-width="4"/>` }[kind];
  const wear = {
    mochi: `<path d="M66 134q40 18 84 0l4 14q-46 20-92 0z" fill="#fff3c9" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>`,
    nori: `<path d="M68 134q40 16 82 0" fill="none" stroke="#e2557a" stroke-width="10" stroke-linecap="round"/><path d="M108 138l4 8 9 1-6 7 1 9-8-4-8 4 1-9-6-7 9-1z" fill="#ffe08a" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`,
    may: `<path d="M70 128l40 52 36-52 8 14-30 48H92l-28-46z" fill="#fff" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>`,
    bo: `<path d="M72 132v44M142 132v44" stroke="#8a6bbf" stroke-width="13" stroke-linecap="round"/>`
  }[kind];
  const cape = kind === 'nori' ? `<path class="f-cape" d="M80 126Q14 140-14 206q22-4 34 8 16-12 34 0 16-44 38-50z" fill="#e2557a" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>` : '';
  const brow = mood === 'brave' ? `<g stroke="${INK}" stroke-width="5" stroke-linecap="round"><path d="M58 83l21 6M142 83l-21 6"/></g>` : '';
  const patch = mood === 'sad' ? `<g transform="rotate(-28 146 74)"><rect x="124" y="66" width="44" height="17" rx="8" fill="#f7dcb4" stroke="${INK}" stroke-width="3"/><rect x="138" y="66" width="16" height="17" fill="#fff6e6"/></g>` : '';
  return `<svg class="fighter ${kind}" viewBox="-30 -36 270 280" aria-hidden="true"><ellipse cx="106" cy="232" rx="78" ry="9" fill="#4a2f45" opacity=".2"/><g class="f-all">${cape}<g class="f-tail">${tail}</g>
  ${arm(86, 192, 72, 214, f.b)}<ellipse cx="68" cy="222" rx="22" ry="12" fill="${f.b}" stroke="${INK}" stroke-width="4"/>
  <path d="M68 124q40 14 80 0 16 36 6 74-46 18-92 0-10-38 6-74z" fill="${f.a}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><path d="M146 128q14 34 7 68-18 7-38 9 30-26 31-77z" fill="${f.b}" opacity=".75"/>${wear}
  ${arm(128, 194, 144, 214, f.a)}<path d="M66 176q44 16 88 0l1 17q-45 16-90 0z" fill="${k.g}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><ellipse cx="110" cy="193" rx="17" ry="13" fill="#ffe08a" stroke="${INK}" stroke-width="4"/><path d="M110 200c-7-5-9-9-5-11 3-2 5 0 5 2 0-2 2-4 5-2 4 2 2 6-5 11z" fill="#e2557a"/><ellipse cx="150" cy="222" rx="23" ry="12" fill="${f.a}" stroke="${INK}" stroke-width="4"/>
  <g class="f-rear">${arm(80, 152, 104, 160, f.a)}${glove(122, 160, 21)}</g>
  <g class="f-head"><g transform="translate(22 -12) scale(.86)"><path d="M34 62Q-2 44-24 58q14 6 14 20 22-10 42 0zM34 66Q4 78-8 104q14-6 24 4 6-22 22-32z" fill="${k.g2}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>${head(kind, mood, 'none').replace('stroke-linecap="round"><path d="M100 42v16M84 45l2 11M116 45l-2 11"/>', '>')}<path d="M37 66Q100 34 163 66q4 8 5 16-68-32-136 0 1-8 5-16z" fill="${k.g}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>${brow}${patch}</g></g>
  <g class="f-lead">${arm(132, 156, 176, 148, f.a)}${glove(196, 144, 25)}</g></g></svg>`;
}
const ringArt = `<svg class="bt-scene" viewBox="0 0 800 420" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
<rect width="800" height="420" fill="var(--sky1)"/><rect y="120" width="800" height="220" fill="var(--sky2)" opacity=".75"/><circle cx="640" cy="78" r="34" fill="var(--sun)"/>
<g fill="var(--cloud)"><path d="M70 120q4-34 38-30 14-30 48-18 34-6 36 28 26 2 24 24H60q-6-2 10-4z"/><path d="M470 74q4-24 28-22 12-22 36-12 26-4 28 20 18 2 16 18H462q-4-2 8-4z" opacity=".85"/></g>
<path d="M0 270q120-70 260-22 150-74 290-8 130-50 250 6v174H0z" fill="var(--h1)"/><g fill="var(--card)" opacity=".9"><path d="M352 216v-62h20v-24l16-26 16 26v24h20v-38l18-28 18 28v100z"/><path d="M372 130l16-28 16 28zM422 116l20-32 20 32z" fill="var(--hot)" opacity=".75"/></g>
<path d="M0 306q200-60 420-14 200-40 380 6v122H0z" fill="var(--h2)"/>
<g fill="var(--t3)" stroke="none"><circle cx="34" cy="286" r="34"/><circle cx="764" cy="282" r="38"/><circle cx="722" cy="300" r="24" fill="var(--t4)"/><circle cx="82" cy="302" r="24" fill="var(--t4)"/></g>
<g stroke-linecap="round" fill="none"><path d="M96 262Q400 282 704 262" stroke="#e2557a" stroke-width="7"/><path d="M96 298Q400 318 704 298" stroke="#fffaf5" stroke-width="7"/></g>
<g stroke="${INK}" stroke-width="4"><rect x="84" y="238" width="24" height="112" rx="10" fill="#7d8fd6"/><rect x="692" y="238" width="24" height="112" rx="10" fill="#7d8fd6"/><circle cx="96" cy="234" r="15" fill="#ffe08a"/><circle cx="704" cy="234" r="15" fill="#ffe08a"/></g>
<path d="M40 348q360-34 720 0 26 6 26 22v50H14v-50q0-16 26-22z" fill="#fde3e8" stroke="${INK}" stroke-width="4"/><path d="M14 388q386-30 772 0v32H14z" fill="#f3b3c4"/><g fill="#fffaf5" opacity=".8"><circle cx="400" cy="356" r="0"/><ellipse cx="400" cy="358" rx="120" ry="9"/></g></svg>`;

const KEYS = [['A', 'S', 'D'], ['J', 'K', 'L']]; // on one keyboard each player has three keys: any of them claims the question, then they pick the answer
const keyed = () => matchMedia('(hover:hover) and (pointer:fine)').matches;
const caps = list => `<span class="caps">${list.map(k => `<kbd>${k}</kbd>`).join('')}</span>`;
const BT = { mode: 'cpu', how: 'race', a: '', b: '', from: 'well', level: 'mid', seen: [] };
try { const o = JSON.parse(localStorage.getItem('cotton-ring') || '{}'); for (const [k, ok] of [['mode', ['cpu', 'two']], ['how', ['race', 'turns']], ['a', Object.keys(KIT)], ['b', Object.keys(KIT)], ['level', ['slow', 'mid', 'fast']]]) if (ok.includes(o[k])) BT[k] = o[k]; if (typeof o.from === 'string') BT.from = o.from; } catch {}
const LEVEL = { slow: [0, 'Gentle', 'Thong thả', 'no clock', 'không giờ'], mid: [30, 'Steady', 'Vừa', '30 seconds', '30 giây'], fast: [18, 'Quick', 'Nhanh', '18 seconds', '18 giây'] };
const WELL = ['body', 'mind', 'health', 'medicine'];
function ringPool(from) {
  const ids = Object.keys(L).filter(i => from === 'all' || (from === 'mine' ? S.done[i] : from === 'well' ? WELL.includes(L[i].land) : L[i].land === from));
  return ids.flatMap(i => L[i].q.map((q, n) => ({ q, id: i, key: i + n })));
}
const kitName = k => tx(KIT[k].en, KIT[k].vi);

// how a match works, in three short steps, for this device
function howTo(short) { // short: the buttons right below already show the keys
  const k = keyed(), duo = BT.mode === 'two', race = BT.how === 'race';
  const steps = !duo ? [k ? tx('Click the right answer, or press', 'Nhấp câu đúng, hoặc bấm phím') + ' ' + caps([1, 2, 3]) : tx('Tap the right answer to land a punch.', 'Chạm câu đúng để ra đòn.'), tx('A wrong answer lets the computer hit you.', 'Trả lời sai thì máy đánh trả.')]
    : [race ? tx('Read the question. When the buttons light up, press yours first to claim it.', 'Đọc câu hỏi. Khi nút sáng lên, ai bấm nút của mình trước thì được trả lời.') : tx('You answer one question each, in turn. The arrow shows whose turn it is.', 'Mỗi người trả lời một câu, lần lượt. Mũi tên chỉ tới lượt ai.'), tx('Right: you land a punch. Wrong: your friend gets a try.', 'Đúng thì ra đòn. Sai thì bạn kia được trả lời.')];
  steps.push(tx('Three right in a row is a special move worth 2 hearts.', 'Đúng 3 lần liền là tuyệt chiêu, trừ 2 tim.'));
  const hand = i => `<div style="--g:${KIT[BT['ab'[i]]].g}"><b>${palName(BT['ab'[i]])}</b>${caps(KEYS[i])}</div>`;
  return `<div class="bt-how"><ol>${steps.map(x => `<li>${x}</li>`).join('')}</ol>${duo && k ? `${short ? '' : `<div class="bt-hands">${hand(0)}${hand(1)}</div>`}<p>${race ? tx('Your three keys do both jobs: press any one to claim the question, then press the one shown next to your answer.', 'Ba phím của bạn làm cả hai việc: bấm phím nào cũng được để giành câu hỏi, rồi bấm phím ghi cạnh câu bạn chọn.') : tx('Press the key shown next to your answer. Clicking works too.', 'Bấm phím ghi cạnh câu bạn chọn. Nhấp chuột cũng được.')}</p>` : ''}</div>`;
}

function battle() { // the corner: pick who fights and what about
  document.body.classList.remove('focus', 'fight'); clearInterval(gameT); $$('.conf').forEach(e => e.hidden = true);
  if (!BT.a) BT.a = KIT[S.pal] ? S.pal : 'mochi'; if (!BT.b || BT.b === BT.a) BT.b = Object.keys(KIT).find(k => k !== BT.a);
  if (BT.from !== 'well' && BT.from !== 'all' && !LANDS[BT.from] && BT.from !== 'mine' || ringPool(BT.from).length < 10) BT.from = 'well';
  const keep = () => { const { seen, ...o } = BT; try { localStorage.setItem('cotton-ring', JSON.stringify(o)); } catch {} };
  const pickRow = (name, list, label) => `<div class="pick bt-pick" data-n="${name}" role="group" aria-label="${label}">${list.map(([v, h]) => `<button type="button" data-v="${v}" aria-pressed="${BT[name] === v}">${h}</button>`).join('')}</div>`;
  const side = (n, who) => `<div class="bt-corner"><div class="bt-stand ${n}">${fighter(BT[n])}</div><h3>${who}: ${palName(BT[n])}</h3><small>${kitName(BT[n])}</small><div class="bt-faces" data-n="${n}" role="group" aria-label="${who}">${Object.keys(KIT).map(k => `<button type="button" data-v="${k}" aria-pressed="${BT[n] === k}" aria-label="${palName(k)}"><svg viewBox="0 -20 200 180" aria-hidden="true">${head(k, 'happy')}</svg></button>`).join('')}</div></div>`;
  const mine = ringPool('mine').length, name = k => tx(LANDS[k].en, LANDS[k].vi);
  view(`<div class="wrap bt-setup"><div class="playtop"><button class="btn lite" id="bk">${ic('back')}${tx('Games', 'Trò chơi')}</button><h1>${tx('Cotton Ring', 'Võ đài Bông')}</h1></div>
  ${pickRow('mode', [['cpu', `<b>${tx('Me and the computer', 'Đấu với máy')}</b>`], ['two', `<b>${tx('Two people, one screen', '2 người chung máy')}</b>`]], tx('Who plays', 'Ai chơi'))}
  ${BT.mode === 'two' ? `<div class="bt-how2">${pickRow('how', [['race', `<b>${tx('Race', 'Giành nhau')}</b><small>${tx('first to press', 'ai bấm trước')}</small>`], ['turns', `<b>${tx('Take turns', 'Lần lượt')}</b><small>${tx('one question each', 'mỗi người một câu')}</small>`]], tx('Who answers', 'Ai được trả lời'))}</div>` : ''}
  <div class="bt-vs">${side('a', BT.mode === 'two' ? tx('Left', 'Trái') : tx('You', 'Bạn'))}<b class="bt-x" aria-hidden="true">VS</b>${side('b', BT.mode === 'two' ? tx('Right', 'Phải') : tx('Computer', 'Máy'))}</div>
  <div class="bt-set"><div><label for="bfrom">${tx('Questions about', 'Câu hỏi về')}</label><select id="bfrom"><option value="well">${tx('Health and mind', 'Sức khỏe và tâm trí')}</option><option value="all">${tx('The whole kingdom', 'Cả vương quốc')}</option>${mine >= 10 ? `<option value="mine">${tx('Lessons I have finished', 'Bài tôi đã học')}</option>` : ''}${Object.keys(LANDS).filter(k => ringPool(k).length >= 10).map(k => `<option value="${k}">${name(k)}</option>`).join('')}</select></div>
  ${BT.mode === 'cpu' ? `<div><span class="bt-lab">${tx('Time for each question', 'Thời gian mỗi câu')}</span>${pickRow('level', Object.entries(LEVEL).map(([k, l]) => [k, `<b>${tx(l[1], l[2])}</b><small>${tx(l[3], l[4])}</small>`]), tx('Time for each question', 'Thời gian mỗi câu'))}</div>` : ''}</div>
  ${howTo()}
  <div class="bt-go"><button class="btn" id="bgo">${ic('play')}${tx('Ring the bell', 'Vào trận')}</button></div></div>`);
  $('#bk').onclick = () => location.hash = 'games'; $('#bfrom').value = BT.from; $('#bfrom').onchange = e => { BT.from = e.target.value; keep(); };
  $$('.bt-setup [data-v]').forEach(b => b.onclick = () => {
    const n = b.parentNode.dataset.n, v = b.dataset.v, other = n === 'a' ? 'b' : 'a'; if (KIT[v] && BT[other] === v) BT[other] = BT[n]; BT[n] = v; keep(); Sound.fx('pop');
    const y = scrollY; battle(); scrollTo(0, y); $(`[data-n="${n}"] [data-v="${v}"]`)?.focus({ preventScroll: true });
  });
  $('#bgo').onclick = fight;
}

function fight() {
  const two2 = BT.mode === 'two', race = two2 && BT.how === 'race', keys = keyed(), kinds = [BT.a, BT.b], secs = two2 ? (race ? 12 : 25) : LEVEL[BT.level][0], hp = [5, 5], run = [0, 0], right = [0, 0], miss = [];
  const who = i => two2 ? palName(kinds[i]) : i ? tx('Computer', 'Máy') : tx('You', 'Bạn');
  let deck = [], n = 0, cur = null, phase = '', turn = 0, tried = [], left = 0, over = false, since = 0;
  const draw = () => { // fresh questions first, long ones last because everything has to fit one screen
    if (!deck.length) { const all = shuffle(ringPool(BT.from)), len = x => x.q.en.length + x.q.a.flat().join('').length; deck = [...all.filter(x => !BT.seen.includes(x.key) && len(x) < 330), ...all.filter(x => BT.seen.includes(x.key) && len(x) < 330)]; }
    const x = deck.shift(); BT.seen = [...BT.seen.filter(k => k !== x.key), x.key].slice(-120); return x;
  };
  document.body.classList.add('focus', 'fight'); $$('.conf').forEach(e => e.hidden = true); scrollTo(0, 0); Sound.fx('bell');
  const board = i => `<div class="bt-side s${i}"><b>${two2 ? '' : who(i) + ' '}<span>${palName(kinds[i])}</span></b><span class="bt-hp" id="hp${i}" role="img"></span><span class="bt-run" id="run${i}" role="img"></span></div>`;
  view(`<div class="bt-fight"><div class="bt-top"><button class="round" id="bq" aria-label="${tx('Leave the match', 'Rời trận')}">${ic('x')}</button>${board(0)}${board(1)}</div>
  <div class="bt-ring" id="ring">${ringArt}<div class="bt-f l" id="f0">${fighter(kinds[0])}</div><div class="bt-f r" id="f1"><div class="flip-x">${fighter(kinds[1])}</div></div><div class="bt-fx" id="bfx"></div><div class="bt-call" id="call"></div><div class="bt-cue" id="cue"></div></div>
  <div class="bt-q" id="bq0"></div><div class="bt-bar" id="bar"></div><p class="bt-sr" role="status" id="bsay"></p></div>`);
  const heart = on => `<svg viewBox="0 0 24 22" aria-hidden="true"><path d="M12 21C3 14 1 10 1 7a5.6 5.6 0 0 1 11-2 5.6 5.6 0 0 1 11 2c0 3-2 7-11 14z" fill="${on ? '#e2557a' : 'transparent'}" stroke="${on ? '#a93357' : 'currentColor'}" stroke-width="1.8" ${on ? '' : 'opacity=".45"'}/></svg>`;
  const scores = () => [0, 1].forEach(i => { $('#hp' + i).innerHTML = [0, 1, 2, 3, 4].map(j => heart(j < hp[i])).join(''); $('#hp' + i).setAttribute('aria-label', tx(`${who(i)}: ${hp[i]} hearts`, `${who(i)}: ${hp[i]} tim`)); $('#run' + i).style.visibility = !two2 && i ? 'hidden' : ''; $('#run' + i).innerHTML = [0, 1, 2].map(j => `<i class="${j < run[i] ? 'on' : ''}"></i>`).join(''); $('#run' + i).setAttribute('aria-label', tx(`${run[i]} of 3 for the special move`, `${run[i]} trên 3 để ra tuyệt chiêu`)); });
  const alive = () => $('#ring') && !over, say = m => { if ($('#bsay')) $('#bsay').textContent = m; };
  const face = (i, mood) => { const e = $('#f' + i); if (e) (i ? e.firstElementChild : e).innerHTML = fighter(kinds[i], mood); };
  // whose turn it is: a sign above the ring, an arrow over the fighter, their name lit up, and the other one dimmed
  const cue = (text, i = -1) => {
    if (!$('#cue')) return; $('#cue').innerHTML = text ? `<b${i < 0 ? '' : ` class="s${i}" style="--g:${KIT[kinds[i]].g}"`}>${text}</b>` : '';
    [0, 1].forEach(j => { $('#f' + j).style.setProperty('--g', KIT[kinds[j]].g); $('#f' + j).classList.toggle('on', i === j); $('#f' + j).classList.toggle('off', two2 && i === 1 - j); const b = $('.bt-side.s' + j); b.style.setProperty('--g', KIT[kinds[j]].g); b.classList.toggle('on', i === j); });
  };
  const mark = i => $$('#bq0 .opt > i').forEach((e, j) => { e.textContent = i >= 0 && two2 && keys ? KEYS[i][j] : j + 1; e.classList.toggle('mine', i >= 0 && two2); if (i >= 0) e.style.setProperty('--g', KIT[kinds[i]].g); });
  const buttons = (label, off) => [0, 1].map(i => `<button class="bt-buzz s${i}" data-b="${i}" style="--g:${KIT[kinds[i]].g};--g2:${KIT[kinds[i]].g2}" ${off ? 'disabled' : ''}><span><b>${palName(kinds[i])}</b><small>${label}</small></span>${keys ? caps(KEYS[i]) : ''}</button>`);
  const press = f => $$('.bt-buzz').forEach(b => { const go = e => { e.preventDefault(); f(+b.dataset.b); }; b.onpointerdown = go; b.onclick = go; });
  let set = [];
  function ready() { // both players press once, so each one knows which button is theirs
    phase = 'ready'; set = []; cue(tx('Press your own button', 'Bấm nút của mình đi'));
    $('#bq0').innerHTML = `<div class="bt-in bt-ready"><h2>${tx('Ready?', 'Sẵn sàng chưa?')}</h2>${howTo(true)}</div>`; $('#bar').innerHTML = buttons(tx('I am ready', 'Mình sẵn sàng')).join(''); press(join);
  }
  function join(i) {
    if (phase !== 'ready' || set.includes(i)) return; set.push(i); Sound.fx(i ? 'meow' : 'woof'); const b = $(`[data-b="${i}"]`); b.classList.add('in'); $('small', b).textContent = tx('Ready!', 'Đã sẵn sàng!'); face(i, 'happy');
    if (set.length < 2) return cue(tx(`Waiting for ${palName(kinds[1 - i])}`, `Đang chờ ${palName(kinds[1 - i])}`)); phase = 'busy'; Sound.fx('bell'); setTimeout(() => alive() && ask1(), 700);
  }
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const stop = () => clearInterval(gameT);
  const clockRun = () => { stop(); if (!secs) return; left = secs; const line = $('#tm'); if (!line) return; let was = performance.now(); const tick = () => { const now = performance.now(); if (!document.hidden) left -= Math.min(.5, (now - was) / 1000); was = now; line.style.transform = `scaleX(${Math.max(0, left / secs)})`; line.classList.toggle('low', left < 5); const s = $('#ts'); if (s) s.textContent = Math.max(0, Math.ceil(left)); if (left <= 0) { stop(); answer(-1); } }; tick(); gameT = setInterval(tick, 100); };

  function ask1() {
    if (!$('#ring')) return; n++; cur = draw(); tried = []; turn = 0; [0, 1].forEach(i => face(i, 'brave')); $('#call').innerHTML = '';
    const order = shuffle(cur.q.a.map((_, i) => i));
    $('#bq0').innerHTML = `<div class="bt-in"><h2><span class="bt-no">${tx('Question', 'Câu')} ${n}</span>${two(esc(cur.q.en), esc(cur.q.vi))}</h2><div class="opts">${order.map((i, j) => `<button class="opt" data-a="${i}"><i aria-hidden="true">${j + 1}</i><span>${cur.q.a[i][0] === cur.q.a[i][1] ? esc(cur.q.a[i][0]) : two(esc(cur.q.a[i][0]), esc(cur.q.a[i][1] || cur.q.a[i][0]))}</span></button>`).join('')}</div></div>`;
    $$('#bq0 .opt').forEach(b => b.onclick = () => answer(+b.dataset.a)); $('#bq0').scrollTop = 0;
    if (two2 && !race) { const i = (n - 1) % 2; take(i, tx(`${palName(kinds[i])}, pick an answer`, `${palName(kinds[i])} chọn một câu nhé`)); }
    else if (two2) {
      phase = 'read'; $('#bq0').classList.add('locked'); cue(tx('Read the question', 'Đọc câu hỏi đã'));
      const b = buttons(tx('Wait...', 'Chờ chút...'), true), read = Math.min(3600, Math.max(1600, 700 + $('#bq0 h2').innerText.length * 16));
      $('#bar').innerHTML = b[0] + `<button class="bt-pass" id="pass" disabled>${tx('Both<br>skip', 'Cùng<br>bỏ qua')}${keys ? `<kbd>${tx('Space', 'Cách')}</kbd>` : ''}</button>` + b[1]; $('#bar').style.setProperty('--rd', read + 'ms');
      const mine = n; setTimeout(() => { if (!alive() || n !== mine || phase !== 'read') return; phase = 'buzz'; $$('#bar button').forEach(b => b.disabled = false); $$('.bt-buzz small').forEach(s => s.textContent = tx('I know!', 'Tôi biết!')); cue(tx('Who knows? Press first!', 'Ai biết? Bấm trước!')); Sound.fx('pop'); }, read);
      press(buzz); $('#pass').onclick = () => reveal(tx('Nobody took this one', 'Câu này không ai nhận'));
    } else { phase = 'answer'; $('#bq0').classList.remove('locked'); cue(tx('Your turn', 'Lượt của bạn'), 0); $('#bar').innerHTML = secs ? timer(keys ? tx('Click an answer, or press', 'Nhấp một câu, hoặc bấm') + ' ' + caps([1, 2, 3]) : tx('Pick an answer', 'Chọn một câu')) : `<p class="bt-hint">${tx('Take your time. Tap the right answer to punch.', 'Cứ thong thả. Chạm câu đúng để ra đòn.')}</p>`; clockRun(); }
    fit();
  }
  const timer = text => `<div class="bt-timer"><p><span>${text}</span>${secs ? ` <b id="ts" aria-hidden="true">${secs}</b>` : ''}</p>${secs ? '<div class="bt-time"><i id="tm"></i></div>' : ''}</div>`;
  function take(i, text) { turn = i; phase = 'answer'; since = performance.now(); mark(i); cue(tx(`${palName(kinds[i])}'s turn`, `Lượt của ${palName(kinds[i])}`), i); $('#bq0').classList.remove('locked'); $('#bar').innerHTML = timer(text + (keys ? ' ' + caps(KEYS[i]) : '')); $('#bar').firstElementChild.style.setProperty('--g', KIT[kinds[i]].g); $('#bar').firstElementChild.classList.add('s' + i); say(text); clockRun(); }
  function buzz(i) { if (phase !== 'buzz') return; Sound.fx(i ? 'meow' : 'woof'); take(i, tx(`${palName(kinds[i])}, pick an answer`, `${palName(kinds[i])} trả lời đi`)); $('#f' + i).animate?.([{ transform: 'translateY(0)' }, { transform: 'translateY(-12%)' }, { transform: 'translateY(0)' }], calm ? 0 : 260); }
  async function answer(a) {
    if (phase !== 'answer' || !alive()) return; phase = 'busy'; stop(); cue(''); const i = turn, b = $(`#bq0 .opt[data-a="${a}"]`);
    if (a === 0) { b.classList.add('yes'); right[i]++; run[i]++; const big = run[i] === 3; if (big) run[i] = 0; $('#bar').innerHTML = `<p class="bt-hint">${big ? kitName(kinds[i]) + '!' : tx('Right!', 'Chính xác!')}</p>`; scores(); if (tried.length) note(); await hit(i, big); return after(big ? tx(`${who(i)} used ${kitName(kinds[i])}: 2 hearts`, `${who(i)} tung ${kitName(kinds[i])}: trừ 2 tim`) : tx(`${who(i)} landed a punch`, `${who(i)} ra đòn trúng`)); }
    run[i] = 0; scores(); tried.push(i); Sound.fx('no'); if (b) { b.classList.add('no'); b.disabled = true; }
    if (two2 && tried.length < 2) { const o = 1 - i; return take(o, a < 0 ? tx(`Time is up. ${palName(kinds[o])}, your chance`, `Hết giờ. Tới lượt ${palName(kinds[o])}`) : tx(`Not that one. ${palName(kinds[o])}, your chance`, `Chưa đúng. Tới lượt ${palName(kinds[o])}`)); }
    note(); show();
    if (two2) return after(tx('Both missed, so nobody is hurt', 'Cả hai chưa đúng, không ai trúng đòn'));
    await hit(1, false); after(a < 0 ? tx('Time ran out, and the computer hit you', 'Hết giờ, máy đánh trúng bạn') : tx('Not quite. The computer hit you', 'Chưa đúng. Máy đánh trúng bạn'));
  }
  const note = () => { if (!miss.includes(cur)) miss.push(cur); }, show = () => $('#bq0 .opt[data-a="0"]')?.classList.add('yes');
  function reveal(text) { if (phase !== 'buzz') return; phase = 'busy'; cue(''); $('#bq0').classList.remove('locked'); note(); show(); after(text); }
  function after(text) {
    if (!$('#ring')) return; show(); say(text); phase = 'done'; const end = hp[0] <= 0 || hp[1] <= 0; if (end) over = true;
    $('#bar').innerHTML = `<p class="bt-hint">${text}</p><button class="btn" id="bn">${end ? tx('See the result', 'Xem kết quả') : tx('Next', 'Câu tiếp')}</button>`; $('#bn').onclick = () => end ? result() : ask1(); $('#bn').focus({ preventScroll: true });
  }
  async function hit(i, big) {
    const o = 1 - i, me = $('#f' + i), you = $('#f' + o), dir = i ? -1 : 1, fx = $('#bfx'), W = $('#ring').clientWidth, gap = Math.max(0, W - me.offsetWidth * 1.5 - 2 * Math.abs(me.offsetLeft - (i ? W - me.offsetWidth : 0))), move = (e, k, ms, easing = 'ease-in-out') => calm || !e.animate ? wait(0) : e.animate(k, { duration: ms, easing }).finished.catch(() => {});
    if (big) {
      $('#call').innerHTML = `<b style="--g:${KIT[kinds[i]].g}">${kitName(kinds[i])}!</b>`; Sound.fx('power'); $('#ring').classList.add('dim'); face(i, 'happy');
      await Promise.all([move(me, [{ transform: 'none' }, { transform: 'translateY(-16%) scale(1.08)' }, { transform: 'none' }], 620), wait(calm ? 200 : 620)]); if (!$('#ring')) return;
      const p = document.createElement('div'); p.className = 'bt-shot'; p.innerHTML = thrown(kinds[i]); p.style[i ? 'right' : 'left'] = me.offsetWidth * .72 + 'px'; fx.append(p);
      const go = W - me.offsetWidth * 1.44 - p.offsetWidth * .6; await move(p, [0, .25, .5, .75, 1].map(s => ({ transform: `translate(${dir * go * s}px,${-Math.sin(s * Math.PI) * 46}px) rotate(${dir * 720 * s}deg) scale(${1 + s * .35})` })), 560, 'linear'); p.remove();
    } else await move(me, [{ transform: 'none' }, { transform: `translateX(${-dir * 7}%) rotate(${-dir * 5}deg)`, offset: .35 }, { transform: `translateX(${dir * gap}px) rotate(${dir * 4}deg)` }], 380, 'cubic-bezier(.5,0,.8,.6)');
    if (!$('#ring')) return; Sound.fx(big ? 'boom' : 'punch'); hp[o] = Math.max(0, hp[o] - (big ? 2 : 1)); scores(); face(o, 'hurt'); if (i === 0 || two2) face(i, 'happy');
    const s = document.createElement('div'); s.className = 'bt-pow' + (big ? ' big' : ''); const w = big ? 112 : 80; s.style.left = (i ? you.offsetLeft + you.offsetWidth - w * .6 : you.offsetLeft - w * .4) + 'px'; s.innerHTML = `<svg viewBox="0 0 120 120" aria-hidden="true"><path d="M60 4l12 26 26-14-6 28 26 6-22 18 16 24-28-2-2 28-22-18-22 18-2-28-28 2 16-24L2 50l26-6-6-28 26 14z" fill="#ffe08a" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/></svg><b>−${big ? 2 : 1}</b>`; fx.append(s); setTimeout(() => s.remove(), 1100);
    await Promise.all([big ? 0 : move(me, [{ transform: `translateX(${dir * gap}px)` }, { transform: 'none' }], 320, 'ease-out'), move(you, [{ transform: 'none' }, { transform: `translateX(${dir * 12}%) rotate(${dir * 11}deg)` }, { transform: `translateX(${dir * 5}%) rotate(${-dir * 5}deg)` }, { transform: 'none' }], big ? 620 : 460, 'ease-out'), wait(calm ? 300 : 460)]);
    $('#ring')?.classList.remove('dim'); if ($('#call')) $('#call').innerHTML = ''; if (hp[o] <= 0) { face(o, 'sad'); $('#f' + o)?.classList.add('down'); }
  }
  function result() {
    document.body.classList.remove('focus', 'fight'); const w = hp[0] > 0 ? 0 : 1, good = two2 || !w; plan().game = true; save(); if (good) { Sound.fx('win'); party(); } else Sound.fx('page');
    view(`<div class="wrap bt-end"><div class="bt-ring still">${ringArt}<div class="bt-f l ${w ? 'down' : 'up'}">${fighter(kinds[0], w ? 'sad' : 'happy')}</div><div class="bt-f r ${w ? 'up' : 'down'}"><div class="flip-x">${fighter(kinds[1], w ? 'happy' : 'sad')}</div></div></div>
    <h1>${two2 ? tx(`${palName(kinds[w])} wins!`, `${palName(kinds[w])} thắng rồi!`) : w ? tx('The computer wins this one', 'Trận này máy thắng') : tx('You win!', 'Bạn thắng rồi!')}</h1>
    <p>${two2 ? tx(`${palName(kinds[0])} ${right[0]} right, ${palName(kinds[1])} ${right[1]} right, in ${n} questions.`, `${palName(kinds[0])} đúng ${right[0]} câu, ${palName(kinds[1])} đúng ${right[1]} câu, trong ${n} câu hỏi.`) : tx(`You got ${right[0]} of ${n} questions right.`, `Bạn đúng ${right[0]} trên ${n} câu.`)}</p>
    <div class="row bt-acts"><button class="btn" id="ra">${ic('play')}${tx('Fight again', 'Đấu lại')}</button><button class="btn lite" id="rc">${tx('Change fighters', 'Đổi võ sĩ')}</button><button class="btn lite" id="rg">${tx('Games', 'Trò chơi')}</button></div>
    ${miss.length ? `<h2>${tx('Worth another look', 'Những câu nên xem lại')}</h2><div class="bt-miss">${miss.map(x => `<article><b>${two(esc(x.q.en), esc(x.q.vi))}</b><p>${ic('check')}<span>${two(esc(x.q.a[0][0]), esc(x.q.a[0][1]))}</span></p><a class="inles" href="#lesson-${x.id}">${tx('Read the lesson', 'Đọc bài')}: ${esc(tx(L[x.id].en, L[x.id].vi))}</a></article>`).join('')}</div>` : `<p>${tx('Not one question missed. Try a new topic next.', 'Không sai câu nào. Lần tới thử chủ đề khác nhé.')}</p>`}</div>`);
    scrollTo(0, 0); $('#ra').onclick = fight; $('#rc').onclick = () => { battle(); scrollTo(0, 0); }; $('#rg').onclick = () => location.hash = 'games';
  }
  $('#bq').onclick = () => { over = true; battle(); scrollTo(0, 0); };
  fight.key = e => { // physical keys, so a Vietnamese typing tool that is switched on changes nothing
    if (e.repeat) return; const k = e.code.replace(/^(Key|Digit|Numpad)/, ''), i = KEYS.findIndex(x => x.includes(k));
    if (two2 && i >= 0) {
      if (phase === 'ready') join(i); else if (phase === 'buzz') buzz(i);
      else if (phase === 'answer' && i !== turn) $('#cue b')?.animate?.([{ transform: 'none' }, { transform: 'scale(1.15)' }, { transform: 'none' }], calm ? 0 : 260);
      else if (phase === 'answer' && performance.now() - since > 350) $$('#bq0 .opt')[KEYS[i].indexOf(k)]?.click(); // a double press must not answer by accident
    } else if (k === 'Space' && phase === 'buzz') { e.preventDefault(); $('#pass').click(); } else if (!two2 && /^[123]$/.test(k) && phase === 'answer') $$('#bq0 .opt')[k - 1]?.click();
  };
  addEventListener('resize', fit); addEventListener('keydown', ringKeys); // adding the same listener twice does nothing
  scores(); if (two2) ready(); else ask1();
}
// shrink the words a little when a long question would not fit the screen
function fit() { const f = $('.bt-fight'), q = $('#bq0'); if (!f || !q) return; f.classList.remove('tight', 'tighter'); for (const c of ['tight', 'tighter']) if (q.scrollHeight > q.clientHeight + 1) f.classList.add(c); }
function ringKeys(e) { if ($('.bt-fight') && !e.metaKey && !e.ctrlKey && !e.altKey) fight.key?.(e); }
