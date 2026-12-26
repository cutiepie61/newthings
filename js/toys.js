// Hands-on toys that follow some lessons. Each returns html and a wire(root) function.
const fmt = n => Math.round(n).toLocaleString('en-US');
const tb = (en, vi) => S.lang === 'both' ? `${vi} <small>${en}</small>` : tx(en, vi);
const TOYS = {
  supply: {
    html: () => `<h2>${t('Run the cupcake market', 'Điều hành chợ cupcake')}</h2><label for="t1">${tb('Price', 'Giá')}: <b id="o1"></b></label><input id="t1" type="range" min="1" max="10" value="2">
    <p>${tb('Buyers want', 'Người mua muốn')}: <b id="o2"></b></p><div class="bar"><i id="b1"></i></div><p>${tb('Bakers make', 'Thợ bánh làm')}: <b id="o3"></b></p><div class="bar two"><i id="b2"></i></div><p class="msg" id="o4"></p>`,
    wire(r) {
      const q = s => r.querySelector(s), go = () => {
        const p = +q('#t1').value, d = 20 - 2 * p, s = 2 * p;
        q('#o1').textContent = p + (S.lang === 'en' ? ' coins' : ' xu'); q('#o2').textContent = d; q('#o3').textContent = s; q('#b1').style.width = d * 5 + '%'; q('#b2').style.width = s * 5 + '%';
        q('#o4').className = 'msg ' + (d === s ? 'good' : 'bad'); q('#o4').innerHTML = d === s ? t('Equilibrium! Everyone who wants a cake at this price gets one.', 'Cân bằng! Ai muốn mua ở giá này đều có bánh.') : d > s ? t(`Shortage: ${d - s} buyers go home hungry.`, `Thiếu hụt: ${d - s} người về tay không.`) : t(`Surplus: ${s - d} cakes go stale.`, `Dư thừa: ${s - d} chiếc bánh bị ế.`);
        if (d === s) Sound.fx('yes');
      }; q('#t1').oninput = go; go();
    }
  },
  tax: {
    html: () => `<h2>${t('Pour your income into the cups', 'Rót thu nhập vào các ly')}</h2><label for="t1">${tb('Income', 'Thu nhập')}: <b id="o1"></b></label><input id="t1" type="range" min="0" max="80" step="5" value="45"><div class="cups">${[['0–10k', '10%'], ['10–40k', '20%'], ['40k+', '30%']].map(([a, b], i) => `<div>${b}<p><i id="c${i}"></i></p>${a}</div>`).join('')}</div><p class="big" id="o2"></p><small>${t('These rates are made up to keep the sums easy. Real brackets change every year.', 'Mức thuế này được bịa ra cho dễ tính. Bậc thuế thật thay đổi hằng năm.')}</small>`,
    wire(r) {
      const q = s => r.querySelector(s), go = () => {
        const x = +q('#t1').value, a = Math.min(x, 10), b = Math.max(0, Math.min(x, 40) - 10), c = Math.max(0, x - 40), tax = a * .1 + b * .2 + c * .3;
        q('#o1').textContent = '$' + fmt(x * 1000);[a / 10, b / 30, c / 40].forEach((v, i) => q('#c' + i).style.height = v * 100 + '%');
        q('#o2').innerHTML = t(`Tax $${fmt(tax * 1000)}, which is only ${x ? (tax / x * 100).toFixed(1) : 0}% of everything.`, `Thuế $${fmt(tax * 1000)}, chỉ bằng ${x ? (tax / x * 100).toFixed(1) : 0}% tổng thu nhập.`);
      }; q('#t1').oninput = go; go();
    }
  },
  compound: {
    html: () => `<h2>${t('Roll the snowball', 'Lăn quả cầu tuyết')}</h2><label for="t1">${tb('Every month', 'Mỗi tháng')}: <b id="o1"></b></label><input id="t1" type="range" min="10" max="500" step="10" value="100"><label for="t2">${tb('Years', 'Số năm')}: <b id="o2"></b></label><input id="t2" type="range" min="1" max="40" value="20"><label for="t3">${tb('Yearly growth', 'Tăng mỗi năm')}: <b id="o3"></b></label><input id="t3" type="range" min="0" max="12" value="7">
    <p style="margin-top:14px">${tb('You put in', 'Bạn bỏ vào')}: <b id="o4"></b></p><div class="bar two"><i id="b1"></i></div><p>${tb('It becomes', 'Nó thành')}: <b id="o5"></b></p><div class="bar"><i style="width:100%"></i></div><small>${t('A steady rate is pretend. Real investments jump up and down and can lose money.', 'Tốc độ tăng đều chỉ là giả định. Đầu tư thật lên xuống và có thể lỗ.')}</small>`,
    wire(r) {
      const q = s => r.querySelector(s), go = () => {
        const m = +q('#t1').value, y = +q('#t2').value, g = +q('#t3').value / 1200, n = y * 12, put = m * n, end = g ? m * ((1 + g) ** n - 1) / g : put;
        q('#o1').textContent = '$' + m; q('#o2').textContent = y; q('#o3').textContent = q('#t3').value + '%'; q('#o4').textContent = '$' + fmt(put); q('#o5').textContent = '$' + fmt(end); q('#b1').style.width = put / end * 100 + '%';
      }; r.querySelectorAll('input').forEach(i => i.oninput = go); go();
    }
  },
  heart: {
    html: () => `<h2>${t('Tap along with your pulse', 'Gõ theo mạch của bạn')}</h2><p>${t('Two fingers on your wrist, below the thumb. Tap the heart at every beat, at least 10 times.', 'Đặt hai ngón tay lên cổ tay, phía dưới ngón cái. Chạm vào trái tim mỗi nhịp, ít nhất 10 lần.')}</p><button id="t1" aria-label="Beat" style="display:block;margin:10px auto;width:170px">${landmark('body')}</button><p class="big" id="o1" style="text-align:center;font-size:24px">&nbsp;</p>`,
    wire(r) {
      let hits = []; r.querySelector('#t1').onclick = () => {
        const n = performance.now(); if (hits.length && n - hits.at(-1) > 3000) hits = []; hits.push(n); Sound.fx('beat'); if (hits.length > 16) hits.shift();
        const o = r.querySelector('#o1'); if (hits.length < 10) return o.textContent = hits.length + ' / 10';
        const b = Math.round(60000 * (hits.length - 1) / (n - hits[0])); o.innerHTML = t(`About ${b} beats a minute`, `Khoảng ${b} nhịp một phút`);
      };
    }
  },
  breath: {
    html: () => `<h2>${t('Breathe with the bubble', 'Thở cùng bong bóng')}</h2><p>${t('In for 4 seconds, out for 6. Stop if you feel dizzy.', 'Hít vào 4 giây, thở ra 6 giây. Dừng lại nếu thấy chóng mặt.')}</p><div class="lung" id="o1"></div><p id="o2" style="text-align:center"></p>`,
    wire(r) {
      const o = r.querySelector('#o1'); let n = 0, on = false;
      const go = () => { if (!o.isConnected) return; on = !on; o.style.transitionDuration = on ? '4s' : '6s'; o.style.transform = on ? 'scale(1)' : 'scale(.62)'; o.innerHTML = on ? t('Breathe in', 'Hít vào') : t('Breathe out', 'Thở ra'); if (on) r.querySelector('#o2').innerHTML = t(`Breath ${++n}`, `Hơi thở ${n}`); setTimeout(go, on ? 4000 : 6000); };
      setTimeout(go, 500);
    }
  },
  neuron: {
    html: () => `<h2>${t('Be a vote counter', 'Làm máy đếm phiếu')}</h2><p>${t('Is it time for a walk? Three voices vote. The neuron fires when the total reaches 5.', 'Có nên đi dạo không? Ba tiếng nói bỏ phiếu. Nơ-ron phóng xung khi tổng đạt 5.')}</p>
    <label for="t1">${tb('Sunny sky says go', 'Trời nắng nói đi')}: <b id="o1"></b></label><input id="t1" type="range" min="0" max="5" value="2"><label for="t2">${tb('A friend says go', 'Một người bạn nói đi')}: <b id="o2"></b></label><input id="t2" type="range" min="0" max="5" value="2"><label for="t3">${tb('Tired legs say stay', 'Đôi chân mỏi nói ở lại')}: <b id="o3"></b></label><input id="t3" type="range" min="0" max="5" value="1">
    <svg id="ns" viewBox="0 0 600 170" style="width:100%;height:auto" aria-hidden="true"><path d="M250 85Q170 20 60 30M250 85H60M250 85q-80 60-190 55" fill="none" stroke="var(--line)" stroke-width="9" stroke-linecap="round"/><path id="ax" d="M300 85h240" stroke="var(--line)" stroke-width="13" stroke-linecap="round"/><circle cx="60" cy="30" r="13" fill="#ffd34f"/><circle cx="60" cy="85" r="13" fill="#f7a8bb"/><circle cx="60" cy="140" r="13" fill="#8fb7e0"/><circle id="nb" cx="280" cy="85" r="48" fill="#cfc0ee"/><circle cx="264" cy="78" r="6" fill="#4a2f45"/><circle cx="296" cy="78" r="6" fill="#4a2f45"/><path d="M270 98q10 9 20 0" fill="none" stroke="#4a2f45" stroke-width="5" stroke-linecap="round"/><circle id="nd" cx="545" cy="85" r="18" fill="var(--line)"/></svg><p class="msg" id="o4" role="status"></p>`,
    wire(r) {
      const q = s => r.querySelector(s); let was = null; const go = () => {
        const [a, b, c] = [1, 2, 3].map(i => +q('#t' + i).value), sum = a + b - c, fire = sum >= 5; q('#o1').textContent = '+' + a; q('#o2').textContent = '+' + b; q('#o3').textContent = '−' + c;
        q('#nb').setAttribute('fill', fire ? '#ffd34f' : '#cfc0ee'); q('#ax').setAttribute('stroke', fire ? '#f2a65a' : 'var(--line)'); q('#nd').setAttribute('fill', fire ? '#ffd34f' : 'var(--line)'); q('#o4').className = 'msg ' + (fire ? 'good' : 'bad');
        q('#o4').innerHTML = fire ? t(`Total ${sum}. It fires: time for a walk!`, `Tổng ${sum}. Phóng xung: đi dạo thôi!`) : t(`Total ${sum}. Below 5, so it stays quiet.`, `Tổng ${sum}. Chưa tới 5 nên im lặng.`); if (fire && was === false) Sound.fx('yes'); was = fire;
      }; r.querySelectorAll('input').forEach(i => i.oninput = go); go();
    }
  },
  crowd: {
    html: () => `<h2>${t('Puppy and kitten town', 'Thị trấn cún và mèo')}</h2><label for="t1">${tb('Each wants at least this many similar neighbors', 'Mỗi bạn muốn ít nhất bấy nhiêu hàng xóm giống mình')}: <b id="o1"></b></label><input id="t1" type="range" min="0" max="70" step="10" value="30"><div class="town" id="o2" aria-hidden="true"></div><div class="row"><button class="btn lite" id="t2">${t('Unhappy ones move', 'Bạn chưa vui dời nhà')}</button><button class="btn lite" id="t3">${t('Mix again', 'Trộn lại')}</button></div><p id="o3" role="status" style="margin-top:12px;font-weight:700"></p><small>${t('A toy town with one rule. Real places have many more causes.', 'Thị trấn đồ chơi chỉ có một quy tắc. Nơi thật có nhiều nguyên nhân hơn.')}</small>`,
    wire(r) {
      const q = s => r.querySelector(s), n = 10; let g = [], turns = 0;
      const near = i => { const x = i % n, y = i / n | 0, a = []; for (let dy = -1; dy < 2; dy++) for (let dx = -1; dx < 2; dx++) if ((dx || dy) && x + dx >= 0 && x + dx < n && y + dy >= 0 && y + dy < n) { const v = g[(y + dy) * n + x + dx]; if (v) a.push(v); } return a.length ? a.filter(v => v === g[i]).length / a.length : 1; };
      const draw = () => { const want = q('#t1').value / 100, who = g.map((v, i) => i).filter(i => g[i]), sad = who.filter(i => near(i) < want), same = who.reduce((s, i) => s + near(i), 0) / who.length; q('#o1').textContent = q('#t1').value + '%'; q('#o2').innerHTML = g.map((v, i) => `<i class="${v === 1 ? 'a' : v === 2 ? 'b' : ''} ${sad.includes(i) ? 'sad' : ''}"></i>`).join('');
        q('#o3').innerHTML = t(`${Math.round(same * 100)}% of neighbors are alike. ${sad.length ? sad.length + ' want to move.' : 'Everyone is content.'}`, `${Math.round(same * 100)}% hàng xóm giống nhau. ${sad.length ? sad.length + ' bạn muốn dời nhà.' : 'Ai cũng hài lòng.'}`); q('#t2').disabled = !sad.length; return sad; };
      const mix = () => { g = shuffle([...Array(43).fill(1), ...Array(43).fill(2), ...Array(14).fill(0)]); draw(); }; q('#t1').oninput = draw; q('#t3').onclick = mix;
      q('#t2').onclick = () => { for (const i of shuffle(draw())) { const e = shuffle(g.map((v, j) => j).filter(j => !g[j]))[0]; g[e] = g[i]; g[i] = 0; } Sound.fx('pop'); draw(); }; mix();
    }
  },
  bodyclock: {
    html: () => `<h2>${t('Your day around the clock in Seattle', 'Một ngày của bạn quanh đồng hồ ở Seattle')}</h2><div class="dial"><svg id="o1" viewBox="0 0 240 240" aria-hidden="true"></svg><div><label for="t1">${tb('Fall asleep', 'Ngủ lúc')}: <b id="a1"></b></label><input id="t1" type="range" min="20" max="30" step=".5" value="26"><label for="t2">${tb('Wake up', 'Dậy lúc')}: <b id="a2"></b></label><input id="t2" type="range" min="5" max="14" step=".5" value="11"><label for="t3">${tb('Month', 'Tháng')}: <b id="a3"></b></label><input id="t3" type="range" min="1" max="12" value="${new Date().getMonth() + 1}"></div></div><p id="o2" role="status" style="font-weight:700"></p><small>${t('Yellow is daylight, blue is your sleep. Sun times are calculated for the 21st of the month and can be off by a few minutes.', 'Vàng là lúc trời sáng, xanh là lúc bạn ngủ. Giờ mặt trời tính cho ngày 21 của tháng, có thể lệch vài phút.')}</small>`,
    wire(r) {
      const q = s => r.querySelector(s), hm = h => { h = (Math.round(h * 60) + 1440) % 1440; return `${h / 60 | 0}:${String(h % 60).padStart(2, '0')}`; };
      const sun = m => { const N = Math.round((m - 1) * 30.44 + 21), B = 2 * Math.PI * (N - 81) / 364, eot = 9.87 * Math.sin(2 * B) - 7.53 * Math.cos(B) - 1.5 * Math.sin(B), d = 23.44 * Math.PI / 180 * Math.sin(2 * Math.PI * (284 + N) / 365), la = 47.61 * Math.PI / 180, H = Math.acos((Math.sin(-.833 * Math.PI / 180) - Math.sin(la) * Math.sin(d)) / (Math.cos(la) * Math.cos(d))) * 12 / Math.PI, noon = 12 + (122.33 - 120) / 15 - eot / 60 + (m >= 3 && m <= 10 ? 1 : 0); return [noon - H, noon + H]; };
      const arc = (a, b, R, c, w) => { const P = h => { const k = h / 24 * 2 * Math.PI + Math.PI / 2; return `${(120 + Math.cos(k) * R).toFixed(1)} ${(120 + Math.sin(k) * R).toFixed(1)}`; }, len = ((b - a) % 24 + 24) % 24; return `<path d="M${P(a)}A${R} ${R} 0 ${len > 12 ? 1 : 0} 1 ${P(b)}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`; };
      const go = () => {
        const bed = +q('#t1').value % 24, wake = +q('#t2').value, m = +q('#t3').value, [up, down] = sun(m), sleep = (wake - bed + 24) % 24; let lit = 0; for (let h = 0; h < 24; h += 1 / 12) { const awake = (h - wake + 24) % 24 < (bed - wake + 24) % 24; if (awake && h > up && h < down) lit += 1 / 12; }
        q('#a1').textContent = hm(bed); q('#a2').textContent = hm(wake); q('#a3').textContent = m;
        q('#o1').innerHTML = `<circle cx="120" cy="120" r="92" fill="none" stroke="var(--line)" stroke-width="20"/>${arc(up, down, 92, '#ffcf5c', 20)}${arc(bed, wake, 66, '#7f9be0', 18)}<g fill="var(--ink)" font-size="15" font-weight="700" text-anchor="middle"><text x="120" y="235">0</text><text x="8" y="125">6</text><text x="120" y="15">12</text><text x="230" y="125">18</text></g><text x="120" y="117" text-anchor="middle" font-size="25" font-weight="700" fill="var(--ink)">${lit.toFixed(1)}</text><text x="120" y="137" text-anchor="middle" font-size="13" fill="var(--soft)">${tx('hours of light', 'giờ trời sáng')}</text>`;
        q('#o2').innerHTML = t(`Sun from ${hm(up)} to ${hm(down)}. You sleep ${sleep} hours and are awake for about ${lit.toFixed(1)} hours of daylight.`, `Mặt trời từ ${hm(up)} tới ${hm(down)}. Bạn ngủ ${sleep} tiếng và thức khoảng ${lit.toFixed(1)} giờ có ánh sáng ban ngày.`);
      }; r.querySelectorAll('input').forEach(i => i.oninput = go); go();
    }
  },
  forget: {
    html: () => `<h2>${t('Patch the leaky bucket', 'Vá chiếc xô thủng')}</h2><p>${t('Tap to add a review and watch how much stays after 30 days.', 'Chạm để thêm lần ôn và xem sau 30 ngày còn lại bao nhiêu.')}</p><svg id="o1" viewBox="0 0 600 240" style="width:100%;height:auto" aria-hidden="true"></svg><div class="row"><button class="btn lite" id="t1">${t('Add a review', 'Thêm lần ôn')}</button><button class="btn lite" id="t2">${t('Start again', 'Làm lại')}</button><b id="o2"></b></div><small>${t('A simplified picture of the idea, not measured data.', 'Hình minh họa ý tưởng, không phải số liệu đo.')}</small>`,
    wire(r) {
      let n = 0; const days = [1, 3, 7, 15], go = () => {
        let s = 1.6, last = 0, d = '', rev = days.slice(0, n), y = 1;
        for (let x = 0; x <= 30; x += .25) { if (rev.length && x >= rev[0]) { rev.shift(); last = x; s *= 2.4; } y = .15 + .85 * Math.exp(-(x - last) / s); d += (x ? 'L' : 'M') + (40 + x * 18) + ' ' + (210 - y * 185); }
        r.querySelector('#o1').innerHTML = `<path d="M40 20V210H585" fill="none" stroke="var(--line)" stroke-width="4"/><path d="${d}" fill="none" stroke="var(--hot)" stroke-width="7" stroke-linejoin="round"/>${days.slice(0, n).map(x => `<circle cx="${40 + x * 18}" cy="25" r="10" fill="var(--good)"/>`).join('')}<g fill="var(--soft)" font-size="16" font-weight="700"><text x="40" y="232">0</text><text x="${S.lang === 'en' ? 520 : 508}" y="232">${S.lang === 'en' ? '30 days' : '30 ngày'}</text></g>`;
        r.querySelector('#o2').innerHTML = t(`${Math.round(y * 100)}% still there`, `Còn ${Math.round(y * 100)}%`); r.querySelector('#t1').disabled = n > 3;
      }; r.querySelector('#t1').onclick = () => { n++; Sound.fx('pop'); go(); }; r.querySelector('#t2').onclick = () => { n = 0; go(); }; go();
    }
  },
  sugar: {
    html: () => `<h2>${t('Build a sugar', 'Xếp một loại đường')}</h2><p>${t('Join rings, then see which food you made.', 'Nối các vòng lại, rồi xem bạn vừa làm ra món gì.')}</p><svg id="o1" viewBox="0 0 600 170" style="width:100%;height:auto" aria-hidden="true"></svg><p class="msg good" id="o2" aria-live="polite"></p><div class="row"><button class="btn" id="t1">${tb('Glucose', 'Thêm glucose')}</button><button class="btn" id="t2">${tb('Fructose', 'Thêm fructose')}</button><button class="btn lite" id="t3">${tb('Digest: cut one link', 'Tiêu hóa: cắt một mối')}</button></div><small>${t('Simplified shapes. Real starch has hundreds of rings or more.', 'Hình đã đơn giản hóa. Tinh bột thật có hàng trăm vòng trở lên.')}</small>`,
    wire(r) {
      const q = s => r.querySelector(s), ring = (n, x, y, R, turn) => Array.from({ length: n }, (_, i) => { const a = turn + i * 6.2832 / n; return `${(x + R * Math.cos(a)).toFixed(1)},${(y + R * Math.sin(a)).toFixed(1)}`; }).join(' '); let list = ['g'];
      const go = () => {
        const n = list.length, gap = Math.min(110, 520 / n), R = Math.min(42, gap * .4), x0 = 300 - (n - 1) * gap / 2;
        q('#o1').innerHTML = `${n > 1 ? `<path d="M${x0} 85H${x0 + (n - 1) * gap}" stroke="var(--soft)" stroke-width="7"/>` : ''}${list.map((k, i) => `<polygon points="${k === 'g' ? ring(6, x0 + i * gap, 85, R, 0) : ring(5, x0 + i * gap, 85, R * .95, -1.57)}" fill="${k === 'g' ? '#ffd978' : '#f7a8bb'}" stroke="#4a2f45" stroke-width="4" stroke-linejoin="round"/><text x="${x0 + i * gap}" y="${85 + R * .3}" text-anchor="middle" font-size="${R * .85}" font-weight="700" fill="#4a2f45">${k === 'g' ? 'G' : 'F'}</text>`).join('')}`;
        const f = list.filter(k => k === 'f').length;
        q('#o2').innerHTML = n === 1 ? (f ? t('Fructose: the sweetest simple sugar, common in fruit and honey.', 'Fructose: loại đường đơn ngọt nhất, có nhiều trong trái cây và mật ong.') : t('Glucose: the sugar your cells burn for energy.', 'Glucose: loại đường tế bào đốt để lấy năng lượng.'))
          : n === 2 && f === 1 ? t('Sucrose! This is table sugar.', 'Sucrose! Đây chính là đường trắng.') : n === 2 && !f ? t('Maltose: malt sugar, from sprouting grain.', 'Maltose: đường mạch nha, từ hạt nảy mầm.')
          : !f ? t(`${n} glucose rings in a row: the beginning of starch, as in rice and bread.`, `${n} vòng glucose nối nhau: khởi đầu của tinh bột, như trong cơm và bánh mì.`) : t('An unusual mix. Try one glucose with one fructose, or glucose only.', 'Một cách ghép hiếm gặp. Thử một glucose với một fructose, hoặc chỉ glucose.');
        q('#t1').disabled = q('#t2').disabled = n > 7; q('#t3').disabled = n < 2;
      };
      q('#t1').onclick = () => { list.push('g'); Sound.fx('pop'); go(); }; q('#t2').onclick = () => { if (list.length === 1 && list[0] === 'f') list = ['f']; list.push('f'); Sound.fx('pop'); go(); }; q('#t3').onclick = () => { list.pop(); Sound.fx('page'); go(); }; go();
    }
  },
  loud: {
    html: () => `<h2>${t('How long can your ears stay?', 'Đôi tai ở lại được bao lâu?')}</h2><label for="t1">${tb('Loudness', 'Độ to')}: <b id="o1"></b></label><input id="t1" type="range" min="70" max="110" value="80"><p id="o2" style="font-weight:700"></p><div class="bar"><i id="b1"></i></div><p class="msg" id="o3" aria-live="polite"></p><small>${t('Based on the WHO weekly allowance: about 40 hours at 80 decibels, halved for every 3 more.', 'Theo mức mỗi tuần của WHO: khoảng 40 giờ ở 80 decibel, cứ thêm 3 decibel thì còn một nửa.')}</small>`,
    wire(r) {
      const q = s => r.querySelector(s), go = () => {
        const d = +q('#t1').value, h = 40 * 2 ** ((80 - d) / 3), m = Math.max(1, Math.round(h * 60)), what = d < 78 ? ['a normal talk or a vacuum cleaner nearby', 'trò chuyện hoặc máy hút bụi ở gần'] : d < 88 ? ['heavy traffic', 'đường phố đông xe'] : d < 98 ? ['a motorbike or a hair dryer close to you', 'xe máy hoặc máy sấy tóc sát tai'] : ['a loud concert or club', 'buổi hòa nhạc hoặc quán bar ồn'];
        q('#o1').textContent = d + ' dB'; q('#o2').innerHTML = t(`Roughly like ${what[0]}`, `Gần giống ${what[1]}`); q('#b1').style.width = Math.min(100, h / 40 * 100) + '%';
        q('#o3').className = 'msg ' + (h >= 40 ? 'good' : 'bad'); q('#o3').innerHTML = h >= 40 ? t('Safe for 40 hours a week or more.', 'An toàn từ 40 giờ mỗi tuần trở lên.') : h >= 1 ? t(`About ${h.toFixed(h < 10 ? 1 : 0)} hours a week.`, `Khoảng ${h.toFixed(h < 10 ? 1 : 0)} giờ mỗi tuần.`) : t(`About ${m} minutes a week.`, `Khoảng ${m} phút mỗi tuần.`);
      }; q('#t1').oninput = go; go();
    }
  },
  surprise: { // a learner that updates its guess: error = got - expected
    html: () => `<h2>${t('Surprise the dopamine cell', 'Làm tế bào dopamine bất ngờ')}</h2><p>${t('The bell rings. Will there be a treat? You decide, and the cell learns to guess.', 'Chuông reo. Có quà hay không? Bạn quyết định, còn tế bào thì học cách đoán.')}</p><svg id="o1" viewBox="0 0 600 190" style="width:100%;height:auto" aria-hidden="true"></svg><p class="msg good" id="o2" aria-live="polite"></p><div class="row"><button class="btn" id="t1">${tb('Bell, then a treat', 'Chuông, rồi có quà')}</button><button class="btn lite" id="t2">${tb('Bell, no treat', 'Chuông, không có quà')}</button><button class="btn lite" id="t3">${tb('Start again', 'Làm lại')}</button></div><small>${t('A simple model. Try five treats in a row, then none.', 'Mô hình đơn giản. Thử năm lần có quà liền nhau, rồi một lần không.')}</small>`,
    wire(r) {
      const q = s => r.querySelector(s); let guess = 0, past = [];
      const draw = () => {
        q('#o1').innerHTML = `<path d="M20 100h560" stroke="var(--line)" stroke-width="3" stroke-dasharray="4 8"/>` + past.slice(-8).map(([got, g, e], i) => { const x = 30 + i * 70, h = Math.max(4, Math.abs(e) * 74); return `<rect x="${x + 8}" y="${e >= 0 ? 100 - h : 100}" width="38" height="${h}" rx="10" fill="${e >= 0 ? '#f28fa5' : '#8fa8de'}"/><circle cx="${x + 27}" cy="182" r="7" fill="${got ? '#ffd34f' : 'none'}" stroke="var(--line)" stroke-width="3"/>`; }).join('');
        const l = past.at(-1), e = l?.[2];
        q('#o2').innerHTML = !l ? t('Pink bars go up: better than expected. Blue bars go down: worse than expected.', 'Cột hồng đi lên: tốt hơn mong đợi. Cột xanh đi xuống: tệ hơn mong đợi.')
          : (e > .5 ? t('A big burst! It did not see that coming.', 'Bùng lên mạnh! Nó không ngờ tới.') : e > .12 ? t('A smaller burst. The treat is becoming normal.', 'Bùng nhẹ hơn. Món quà đang thành chuyện thường.') : e >= 0 ? (l[0] ? t('Almost nothing. The treat came as expected.', 'Gần như không có gì. Quà tới đúng như chờ đợi.') : t('No treat, but it expected none.', 'Không có quà, mà nó cũng đâu có chờ.')) : e < -.5 ? t('A deep dip. It was so sure!', 'Tụt sâu. Nó đã chắc mẩm mà!') : t('A small dip. It hoped a little.', 'Tụt nhẹ. Nó có hy vọng một chút.')) + ` <b>${tx('Expected', 'Đang chờ')}: ${Math.round(guess * 100)}%</b>`;
      }, ring = got => { const e = got - guess; past.push([got, guess, e]); guess = Math.max(0, Math.min(1, guess + .45 * e)); Sound.fx(got ? 'yes' : 'pop'); draw(); };
      q('#t1').onclick = () => ring(1); q('#t2').onclick = () => ring(0); q('#t3').onclick = () => { guess = 0; past = []; draw(); }; draw();
    }
  },
  gentle: {
    html: () => `<h2>${t('Find the gentle start', 'Tìm câu mở lời nhẹ nhàng')}</h2><p id="o1" style="font-weight:700"></p><div class="row" id="o2" style="flex-direction:column;align-items:stretch"></div><p class="msg" id="o3" aria-live="polite" hidden></p><button class="btn" id="t1" hidden>${tb('Next', 'Tiếp')}</button>`,
    wire(r) {
      const q = s => r.querySelector(s), R = [
        [['They are one hour late.', 'Người ấy đến trễ một tiếng.'], ['I was worried. Could you text me next time?', 'Mình đã lo. Lần sau nhắn mình nhé?'], ['You never think about me.', 'Bạn chẳng bao giờ nghĩ tới mình.'], ['A feeling and a wish. "Never" makes people defend themselves.', 'Có cảm xúc và mong muốn. Chữ "chẳng bao giờ" khiến người ta chống chế.']],
        [['The kitchen is messy again.', 'Bếp lại bừa bộn.'], ['I feel tired when I see the dishes. Can we make a plan?', 'Nhìn chồng chén mình thấy mệt. Mình cùng chia việc nhé?'], ['What a pig you are.', 'Bạn ở bẩn như heo.'], ['Talk about the dishes, not about the person. Name calling is contempt.', 'Nói về chồng chén, đừng nói về con người. Gọi tên xúc phạm là khinh thường.']],
        [['They look at the phone while you talk.', 'Người ấy nhìn điện thoại khi bạn đang nói.'], ['This matters to me. Can I have ten minutes with you?', 'Chuyện này quan trọng với mình. Cho mình mười phút nhé?'], ['Fine. I will never tell you anything.', 'Được. Mình sẽ không kể gì nữa.'], ['A clear small request is easier to answer than a closed door.', 'Một lời nhờ nhỏ, rõ ràng dễ đáp lại hơn một cánh cửa đóng.']],
        [['You are too angry to think.', 'Bạn đang quá giận để nghĩ.'], ['I need 30 minutes. I will come back at eight.', 'Mình cần 30 phút. Tám giờ mình quay lại.'], ['I am leaving. Do not call.', 'Tôi đi đây. Đừng gọi.'], ['A break works when the other person knows you will return.', 'Nghỉ một chút có tác dụng khi người kia biết bạn sẽ quay lại.']]];
      let i = 0, n = 0; const show = () => {
        q('#o3').hidden = q('#t1').hidden = true; if (i === R.length) { q('#o1').innerHTML = t(`${n} of ${R.length} on the first try. Now try one in real life.`, `Đúng ${n} trên ${R.length} ngay lần đầu. Giờ thử một câu ngoài đời nhé.`); q('#o2').innerHTML = ''; return; }
        const [s, good, bad, why] = R[i]; let first = true; q('#o1').innerHTML = `${i + 1}/${R.length}. ` + t(...s); q('#o2').innerHTML = shuffle([[good, 1], [bad, 0]]).map(([x, ok]) => `<button class="btn lite" data-ok="${ok}" style="white-space:normal">${t(...x)}</button>`).join('');
        r.querySelectorAll('[data-ok]').forEach(b => b.onclick = () => { const ok = +b.dataset.ok; if (ok && first) n++; first = false; Sound.fx(ok ? 'yes' : 'pop'); q('#o3').hidden = false; q('#o3').className = 'msg ' + (ok ? 'good' : 'bad'); q('#o3').innerHTML = ok ? t(...why) : t('That one closes the door. Try the other.', 'Câu này đóng cửa lại rồi. Thử câu kia nhé.'); if (ok) { r.querySelectorAll('[data-ok]').forEach(x => x.disabled = true); q('#t1').hidden = false; } });
      }; q('#t1').onclick = () => { i++; show(); }; show();
    }
  }
};
