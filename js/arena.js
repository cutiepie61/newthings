// Party Avenue comparison and the Debate Theatre
const PARTY = [['Democratic', 'Dân chủ', '#3f6fb5'], ['Republican', 'Cộng hòa', '#c2434f'], ['Libertarian', 'Libertarian', '#a87a12'], ['Green', 'Đảng Xanh', '#3f8a57']];
const crest = i => `<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M8 8h48v26q0 18-24 26Q8 52 8 34z" fill="${PARTY[i][2]}"/><path d="M32 8h24v26q0 18-24 26z" fill="#00000022"/><g fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">${['<path d="M20 34q12-16 24 0M20 34v8M44 34v8M32 18v8"/>', '<path d="M18 26h28M22 26v16M32 26v16M42 26v16M18 42h28"/>', '<path d="M24 46h16M28 46l2-22 4 0 2 22M32 14v4M20 20l4 3M44 20l-4 3"/>', '<path d="M32 46V28M32 32q-14 0-12-14 14 0 12 14M32 36q12 0 12-12-12 0-12 12"/>'][i]}</g></svg>`;

function compareHtml() {
  return `<section class="panel" id="cmp"><h2>${tx('Put four parties side by side', 'Đặt bốn đảng cạnh nhau')}</h2><p class="sub">${tx('Choose an issue. Before you read, guess what each party says.', 'Chọn một vấn đề. Trước khi đọc, hãy đoán từng đảng nói gì.')}</p>
  <div class="chips tabs" id="iss">${COMPARE.map((c, i) => `<button data-i="${i}" id="iss-${i}">${tx(c[0], c[1])}</button>`).join('')}</div><div class="four" id="four" aria-live="polite"></div>
  <p class="sub" style="margin-top:16px">${tx('Short summaries of national platforms and long-held positions. Individual politicians often differ, and positions change.', 'Tóm tắt ngắn từ cương lĩnh toàn quốc và lập trường lâu nay. Từng chính trị gia có thể khác, và lập trường thay đổi theo thời gian.')} ${tx('Read more', 'Đọc thêm')}: <a href="https://www.presidency.ucsb.edu/documents/2024-democratic-party-platform" target="_blank" rel="noopener">Democratic 2024</a>, <a href="https://www.nbcnewyork.com/news/national-international/the-republican-partys-2024-platform-reflects-a-trump-centric-shift-in-policies" target="_blank" rel="noopener">Republican 2024 (NBC)</a>, <a href="https://en.wikipedia.org/wiki/Libertarian_Party_(United_States)" target="_blank" rel="noopener">Libertarian</a>, <a href="https://gp.org/platform" target="_blank" rel="noopener">Green</a>.</p></section>
  <section class="panel now2026"><h2>${tx('Who holds power', 'Ai đang nắm quyền')}</h2><p class="sub">${tx('Checked in December 2026', 'Kiểm tra vào tháng 12/2026')}</p><div class="seats">
  ${[[tx('House, elected November 2026', 'Hạ viện, bầu tháng 11/2026'), 260, 175, 435], [tx('Senate, including 2 independents who sit with Democrats', 'Thượng viện, gồm 2 nghị sĩ độc lập theo nhóm Dân chủ'), 56, 44, 100]].map(([n, d, r, all]) => `<div><b>${n}</b><div class="seat" role="img" aria-label="${tx('Democrats', 'Dân chủ')} ${d}, ${tx('Republicans', 'Cộng hòa')} ${r}"><i style="width:${d / all * 100}%;background:${PARTY[0][2]}">${d}</i><i style="width:${r / all * 100}%;background:${PARTY[1][2]};margin-left:auto">${r}</i></div></div>`).join('')}</div>
  <p>${two('Republican Donald Trump is President. Democrats won both houses in the 2026 midterms, and the new Congress begins on January 3, 2027. The last two House races, in Louisiana, went to Republicans in the runoff on December 12.', 'Donald Trump, đảng Cộng hòa, là Tổng thống. Đảng Dân chủ thắng cả hai viện ở bầu cử giữa kỳ 2026, và Quốc hội mới bắt đầu ngày 3/1/2027. Hai ghế Hạ viện cuối cùng, ở Louisiana, về tay đảng Cộng hòa trong vòng hai ngày 12/12.')}</p><p class="sub"><a href="https://en.wikipedia.org/wiki/120th_United_States_Congress" target="_blank" rel="noopener">${tx('Seats in the new Congress', 'Số ghế trong Quốc hội mới')}</a>, <a href="https://en.wikipedia.org/wiki/2026_United_States_Senate_elections" target="_blank" rel="noopener">${tx('Senate count', 'Số liệu Thượng viện')}</a></p></section>`;
}
function wireCompare() {
  const show = i => { $$('#iss button').forEach((b, k) => b.setAttribute('aria-pressed', k === i)); $('#four').innerHTML = COMPARE[i][2].map(([en, vi], p) => `<article style="--pc:${PARTY[p][2]}"><h3>${crest(p)}${tx(PARTY[p][0], PARTY[p][1])}</h3><div>${two(esc(en), esc(vi))}</div></article>`).join(''); };
  $$('#iss button').forEach(b => b.onclick = () => { Sound.fx('pop'); show(+b.dataset.i); }); show(0);
}

// ---------- theatre lobby ----------
function theatreHtml() {
  const bouts = Object.values(S.bouts);
  return `<section class="panel"><h2>${tx('Choose a motion and step on stage', 'Chọn chủ đề và bước lên sân khấu')}</h2><p class="sub">${tx('Each topic gives both sides at their strongest. Practise the side you disagree with too.', 'Mỗi chủ đề có lập luận mạnh nhất của cả hai phía. Hãy tập cả phía bạn không đồng ý.')}</p><div class="topics">${TOPICS.map(p => { const n = bouts.filter(b => b.id === p.id).length; return `<button data-t="${p.id}">${landmark(p.land)}<span>${t(esc(p.en), esc(p.vi))}${n ? `<small>${tx(`Practised ${n} times`, `Đã tập ${n} lần`)}</small>` : ''}</span></button>`; }).join('')}</div></section>
  <section class="panel"><h2>${tx('Sentences to keep in your pocket', 'Những câu bỏ túi')}</h2><p class="sub">${tx('Tap to hear, then say it aloud three times.', 'Chạm để nghe, rồi nói to ba lần.')}</p><div class="bank">${PHRASES_DEBATE.map(([en, vi, list]) => `<div><h3>${tx(en, vi)}</h3>${list.map(([a, b]) => `<button data-say="${esc(a)}" data-vi="${esc(b)}">${ic('sound')}<span>${two(esc(a), esc(b))}</span></button>`).join('')}</div>`).join('')}</div></section>`;
}
function wireTheatre() {
  $$('[data-t]').forEach(b => b.onclick = () => location.hash = 'duel-' + b.dataset.t);
  $$('[data-say]').forEach(b => b.onclick = () => Voice.say(S.lang === 'vi' ? [[b.dataset.vi, 'vi']] : [[b.dataset.say, 'en']]));
}

// ---------- one practice debate ----------
let mic = null, D = null, clock = 0;
window.claude?.use?.('dictation').then(x => { mic = x; $$('.needs-mic').forEach(e => e.hidden = !mic); }).catch(() => {});
function duel(id) {
  const p = TOPICS.find(x => x.id === id); if (!p) return land('debate');
  if (D?.id !== id) D = { id, side: 'pro', tone: 'kind', in: S.lang === 'vi' ? 'vi' : 'en', phase: 'plan', plan: '', draft: '', log: [], round: 0, busy: false, result: null };
  clearInterval(clock); const mine = () => D.side === 'pro' ? p.pro : p.con, theirs = () => D.side === 'pro' ? p.con : p.pro, say = (en, vi) => D.in === 'en' ? en : vi;
  const side = s => s === 'pro' ? tx('For', 'Ủng hộ') : tx('Against', 'Phản đối');
  const seg = (n, list) => `<div class="pick" data-d="${n}">${list.map(([v, h]) => `<button type="button" data-v="${v}" aria-pressed="${D[n] === v}">${h}</button>`).join('')}</div>`;
  const points = (list, c) => `<ol class="${c}">${list.map(x => `<li>${two(esc(x[0]), esc(x[1]))}</li>`).join('')}</ol>`;
  const shell = inner => view(`<section class="land theatre"><div class="wrap"><button class="btn lite" id="bk">${ic('back')}${tx('Theatre', 'Nhà hát')}</button><h1 style="margin:18px 0 22px;max-width:24ch">${two(esc(p.en), esc(p.vi))}</h1>${inner}</div></section>`);
  const bk = () => $('#bk').onclick = () => { D = null; location.hash = 'land-debate'; };
  if (D.phase === 'plan') {
    shell(`<div class="panel"><h2>${tx('Your corner', 'Góc của bạn')}</h2><div class="three"><fieldset><legend>${tx('I will speak', 'Tôi sẽ nói')}</legend>${seg('side', [['pro', side('pro')], ['con', side('con')]])}</fieldset><fieldset><legend>${tx('Opponent', 'Đối thủ')}</legend>${seg('tone', [['kind', tx('Gentle', 'Nhẹ nhàng')], ['sharp', tx('Sharp', 'Sắc bén')]])}</fieldset><fieldset><legend>${tx('Speaking in', 'Nói bằng')}</legend>${seg('in', [['en', 'English'], ['vi', 'Tiếng Việt']])}</fieldset></div></div>
    <div class="duo"><div class="panel"><h2>${tx('Your strongest points', 'Luận điểm mạnh nhất của bạn')}</h2>${points(mine(), 'mine')}</div><div class="panel"><h2>${tx('What they will say', 'Đối phương sẽ nói')}</h2>${points(theirs(), 'their')}</div></div>
    <div class="panel"><h2>${tx('The question under the question', 'Câu hỏi nằm bên dưới')}</h2><p style="font-size:19px">${two(esc(p.crux[0]), esc(p.crux[1]))}</p></div>
    <div class="panel"><div class="row" style="justify-content:space-between"><h2>${tx('My plan', 'Kế hoạch của tôi')}</h2><button class="btn lite" id="tm">${tx('Start 2 minutes', 'Bấm giờ 2 phút')}</button></div><p class="sub" style="margin:6px 0 10px">${tx('Claim, reason, evidence, impact.', 'Khẳng định, lý do, bằng chứng, tác động.')}</p><textarea id="plan" rows="5" aria-label="${tx('My plan', 'Kế hoạch của tôi')}"></textarea><button class="btn" id="up" style="margin-top:16px">${ic('play')}${tx('Step on stage', 'Lên sân khấu')}</button></div>`);
    bk(); $$('[data-d] button').forEach(b => b.onclick = () => { D[b.parentNode.dataset.d] = b.dataset.v; Sound.fx('pop'); const y = scrollY; duel(id); scrollTo(0, y); });
    $('#plan').value = D.plan; $('#plan').oninput = e => D.plan = e.target.value; timer($('#tm'), 120);
    $('#up').onclick = () => { D.phase = 'talk'; Sound.fx('win'); D.log = [{ who: 'them', text: say(`Welcome. You speak ${D.side === 'pro' ? 'for' : 'against'} the motion, and I answer. You go first.`, `Chào bạn. Bạn nói phía ${D.side === 'pro' ? 'ủng hộ' : 'phản đối'}, tôi sẽ đáp lại. Mời bạn trước.`) }]; duel(id); scrollTo(0, 0); }; return;
  }
  if (D.phase === 'talk') {
    const over = D.round >= 3;
    shell(`<div class="ring"><div class="ringside">${pet(S.pal, 'happy', S.acc)}<b>${side(D.side)}</b></div><div class="panel"><div class="rounds" role="img" aria-label="${tx('Round', 'Vòng')} ${Math.min(3, D.round + 1)}/3">${[0, 1, 2].map(i => `<i class="${i < D.round ? 'on' : ''}"></i>`).join('')}</div><div id="dlog" aria-live="polite"></div>
    ${over ? `<button class="btn" id="judge" ${D.busy ? 'disabled' : ''} style="margin-top:14px">${tx('Hear the coach', 'Nghe huấn luyện viên')}</button>` : `<p class="sub" style="margin:14px 0 8px">${[tx('Round 1: give your best point in four parts.', 'Vòng 1: nêu luận điểm hay nhất với bốn phần.'), tx('Round 2: they say, but, because, therefore.', 'Vòng 2: họ nói, nhưng, bởi vì, do đó.'), tx('Round 3: concede one small thing, then say what matters most.', 'Vòng 3: nhường một điều nhỏ, rồi nói điều quan trọng nhất.')][D.round]}</p><textarea id="sp" rows="4" aria-label="${tx('My speech', 'Lời tôi nói')}" placeholder="${tx('Say it aloud first, then write it here', 'Nói to trước, rồi viết vào đây')}"></textarea><div class="row" style="margin-top:12px"><button class="btn" id="send" ${D.busy ? 'disabled' : ''}>${tx('Say it', 'Nói')}${ic('next')}</button><button class="btn lite needs-mic" id="mic" ${mic ? '' : 'hidden'}>${tx('Speak', 'Dùng giọng nói')}</button><button class="btn lite" id="tm">${tx('Start 1 minute', 'Bấm giờ 1 phút')}</button></div>`}</div><div class="ringside">${pet('owl', D.busy ? 'happy' : 'calm')}<b>${side(D.side === 'pro' ? 'con' : 'pro')}</b></div></div>`);
    bk(); const draw = () => { const g = $('#dlog'); if (!g) return; g.innerHTML = ''; for (const m of D.log) { const e = document.createElement('p'); e.className = m.who; e.textContent = m.text; g.append(e); } }; draw();
    if (over) { $('#judge').onclick = () => judge(p); return; }
    const box = $('#sp'); box.value = D.draft; box.oninput = () => D.draft = box.value; timer($('#tm'), 60);
    if (mic) $('#mic').onclick = async () => {
      const b = $('#mic'); if (b.dataset.on) { delete b.dataset.on; try { await mic.stop(); } catch {} return; }
      mic.onFinal(({ text }) => { const s = $('#sp'); if (s) { s.value = D.draft = (s.value + ' ' + text).trim(); } }); mic.onState(({ state }) => { const m = $('#mic'); if (m) { m.textContent = state === 'listening' ? tx('Listening, tap to stop', 'Đang nghe, chạm để dừng') : tx('Speak', 'Dùng giọng nói'); if (state !== 'listening') delete m.dataset.on; } });
      b.dataset.on = 1; mic.start().catch(() => { delete b.dataset.on; toast(tx('The microphone did not start. You can type instead.', 'Micro chưa bật được. Bạn có thể gõ thay.')); });
    };
    $('#send').onclick = async () => {
      const text = box.value.trim(); if (!text) return box.focus(); const me = D; me.draft = ''; me.log.push({ who: 'me', text }, { who: 'them', text: '…' }); me.busy = true; const n = me.round++; duel(id);
      let out = ''; const put = s => { me.log.at(-1).text = s; if (D === me && $('#dlog')) $('#dlog').lastChild.textContent = s; };
      if (ask) try {
        const r = await ask([{ role: 'user', content: `You are the practice opponent in a friendly debate. Motion: "${p.en}". The learner argues ${me.side === 'pro' ? 'FOR' : 'AGAINST'}; you argue the other side. This is an exercise: the position is assigned, not your own view. Points available to your side: ${(me.side === 'pro' ? p.con : p.pro).map(x => x[0]).join(' ')}\nTone: ${me.tone === 'kind' ? 'gentle, simple words, one point only' : 'sharp but respectful, test the weakest step in the reasoning'}. Reply to what the learner actually said, in under 80 words, plain text, no markdown. Do not invent statistics or quotes. ${n < 2 ? 'End with one question.' : 'This is your closing: state the main clash fairly.'} Write in ${me.in === 'en' ? 'clear English for a learner' : 'Vietnamese'}.\n\nDebate so far:\n${me.log.slice(1, -1).map(m => (m.who === 'me' ? 'Learner: ' : 'You: ') + m.text).join('\n')}` }], { onText: ({ text }) => put(text), cache: false }); out = r.text;
      } catch {}
      if (!out) { const c = (me.side === 'pro' ? p.con : p.pro)[n]; out = n > 1 ? me.in === 'en' ? `My last point. ${c[0]} We may still disagree, and that is fine. Thank you for a fair debate.` : `Ý cuối của tôi. ${c[1]} Có thể ta vẫn khác ý nhau, và điều đó ổn thôi. Cảm ơn bạn đã tranh luận công bằng.` : me.in === 'en' ? `I hear you. But consider this. ${c[0]} How would you answer that?` : `Tôi nghe rồi. Nhưng hãy xét điều này. ${c[1]} Bạn trả lời sao?`; }
      put(out); me.busy = false; if (D === me) { Sound.fx('page'); duel(id); }
    }; return;
  }
  const r = D.result, names = { clarity: ['Clarity', 'Rõ ràng'], evidence: ['Evidence', 'Bằng chứng'], answering: ['Answering them', 'Phản biện'], respect: ['Respect', 'Tôn trọng'] };
  shell(`<div class="panel"><h2>${tx('What the coach heard', 'Huấn luyện viên nhận xét')}</h2>${r.scores ? `<div class="marks">${Object.entries(names).map(([k, n]) => `<div><b>${tx(...n)}</b><div class="bar"><i style="width:${r.scores[k] * 20}%"></i></div><span>${r.scores[k]}/5</span></div>`).join('')}</div>` : ''}${r.text ? `<p style="white-space:pre-wrap;font-size:18px;margin-top:14px">${esc(r.text)}</p>` : ''}
  ${r.self ? `<p>${tx('Listen back to yourself. Tick what you did.', 'Nghĩ lại phần nói của mình. Đánh dấu điều bạn đã làm.')}</p>${[['I gave one clear claim', 'Tôi nêu một khẳng định rõ'], ['I gave a reason and evidence', 'Tôi đưa lý do và bằng chứng'], ['I answered their point, not my own idea of it', 'Tôi trả lời đúng ý họ'], ['I admitted one thing they got right', 'Tôi thừa nhận một điều họ đúng'], ['I stayed kind', 'Tôi vẫn tử tế']].map((x, i) => `<label class="tick" for="tk${i}"><input type="checkbox" id="tk${i}">${tx(...x)}</label>`).join('')}<p class="msg good" id="ticks" role="status"></p>` : ''}
  <div class="row" style="margin-top:20px"><button class="btn" id="swap">${tx('Now argue the other side', 'Giờ hãy đổi phía')}</button><button class="btn lite" id="ho">${tx('Another motion', 'Chủ đề khác')}</button></div></div>`);
  $$('.tick input').forEach(b => b.onchange = () => { const n = $$('.tick input:checked').length; $('#ticks').textContent = n === 5 ? tx('5 of 5. A complete speaker.', '5 trên 5. Một người nói trọn vẹn.') : tx(`${n} of 5. Pick one unticked line for next time.`, `${n} trên 5. Chọn một dòng chưa đánh dấu cho lần sau nhé.`); });
  bk(); $('#swap').onclick = () => { const s = D.side === 'pro' ? 'con' : 'pro', k = D; D = { ...k, side: s, phase: 'plan', plan: '', draft: '', log: [], round: 0, result: null }; duel(id); scrollTo(0, 0); }; $('#ho').onclick = () => { D = null; location.hash = 'land-debate'; };
}
async function judge(p) {
  const me = D, b = $('#judge'); b.disabled = true; b.textContent = '…'; let res = null;
  if (ask) try {
    const r = await ask([{ role: 'user', content: `You are a warm, honest debate coach. Judge only the learner's skill, never which side is right. Do not reward accent-free or fancy language. Motion: "${p.en}". Learner's side: ${me.side === 'pro' ? 'for' : 'against'}.\n${me.log.slice(1).map(m => (m.who === 'me' ? 'Learner: ' : 'Opponent: ') + m.text).join('\n')}\n\nReturn only JSON: {"clarity":1-5,"evidence":1-5,"answering":1-5,"respect":1-5,"text":"..."}. In text write, in ${S.lang === 'en' ? 'English' : 'Vietnamese'}, under 130 words, plain text: the best thing they did (quote a few of their words), the one most useful improvement, and a stronger version of one of their sentences${me.in === 'en' ? ' in English' : ''}.` }], { cache: false });
    const j = JSON.parse(r.text.slice(r.text.indexOf('{'), r.text.lastIndexOf('}') + 1)), n = v => Math.max(1, Math.min(5, Math.round(+v) || 1)); res = { scores: { clarity: n(j.clarity), evidence: n(j.evidence), answering: n(j.answering), respect: n(j.respect) }, text: String(j.text || '') };
  } catch {}
  const at = Date.now(); me.result = res || { self: true }; me.phase = 'end'; S.bouts[at] = { id: p.id, side: me.side, at, ...(res ? { scores: res.scores } : {}) }; plan().game = true; save();
  if (D === me && location.hash === '#duel-' + p.id) { Sound.fx('win'); party(); duel(p.id); scrollTo(0, 0); }
}
function timer(b, sec) {
  const label = b.textContent; clearInterval(clock); b.onclick = () => { if (b.dataset.on) { clearInterval(clock); delete b.dataset.on; b.textContent = label; return; } b.dataset.on = 1; let s = sec; const f = () => { b.textContent = `${s / 60 | 0}:${String(s % 60).padStart(2, '0')}`; if (!b.isConnected) clearInterval(clock); else if (s-- <= 0) { clearInterval(clock); delete b.dataset.on; b.textContent = label; Sound.fx('yes'); } }; f(); clock = setInterval(f, 1000); };
}
