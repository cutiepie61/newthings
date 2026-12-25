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
  }
};
