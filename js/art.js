// All pictures in the kingdom are drawn here. Characters are original: Mochi the puppy, Nori the kitten, Mây the bunny, Bơ the bear cub, Professor Owl.
const INK = '#5a3b50';

// Accessories sit on the head. Unlocked by number of finished lessons (see app.js).
const ACC = {
  none: '',
  flower: `<g transform="translate(142 44)"><g fill="#fff3c9">${[0, 72, 144, 216, 288].map(a => `<ellipse cx="0" cy="-11" rx="8" ry="11" transform="rotate(${a})"/>`).join('')}</g><circle r="7" fill="#f2a65a"/></g>`,
  scarf: `<path d="M56 146q44 22 88 0l4 14q-48 24-96 0z" fill="#e2557a"/><path d="M122 158l16 34-18 4-10-32z" fill="#c9416a"/>`,
  glasses: `<g fill="#ffffff55" stroke="${INK}" stroke-width="4"><circle cx="70" cy="100" r="19"/><circle cx="130" cy="100" r="19"/><path d="M89 98q11-7 22 0" fill="none"/></g>`,
  beret: `<path d="M52 46q48-44 100 2 6 14-14 14-40-14-76 0-18 0-10-16z" fill="#7d8fd6"/><path d="M52 46q48-44 100 2-44-20-100-2z" fill="#97a7e4"/><path d="M102 24l4-12" stroke="#7d8fd6" stroke-width="6" stroke-linecap="round"/>`,
  headphones: `<path d="M34 98Q32 26 100 26t66 72" fill="none" stroke="#5fb7a8" stroke-width="9"/><rect x="22" y="82" width="24" height="38" rx="12" fill="#48a294"/><rect x="154" y="82" width="24" height="38" rx="12" fill="#48a294"/>`,
  wizard: `<path d="M50 52L112-14l38 66q-50-16-100 0z" fill="#8a6bbf"/><path d="M112-14l38 66q-20-7-42-7z" fill="#7355a8"/><ellipse cx="100" cy="52" rx="62" ry="11" fill="#a488d6"/><path d="M94 14l4 9 10 1-7 7 2 9-9-5-8 5 1-9-7-7 10-1z" fill="#ffe08a"/>`,
  crown: `<path d="M58 50l-6-40 26 20 22-30 22 30 26-20-6 40q-42-12-84 0z" fill="#ffcf5c"/><path d="M100 0l22 30 26-20-6 40q-20-6-42-6z" fill="#f2b437"/><circle cx="100" cy="30" r="6" fill="#e2557a"/>`
};

const FUR = {
  mochi: { a: '#fff1dc', b: '#f3d9b8', ear: '#d99a66', ear2: '#c08050' },
  nori: { a: '#d9d3e8', b: '#c0b7d8', ear: '#d9d3e8', ear2: '#a89cc6' },
  may: { a: '#fdf3f5', b: '#ecd6df', ear: '#fdf3f5', ear2: '#d9b9c8' },
  bo: { a: '#e8bd84', b: '#d39f62', ear: '#e8bd84', ear2: '#b98246' }
};

function mouth(m) {
  if (m === 'talk') return `<path d="M88 120q12 24 24 0z" fill="#b4475f"/><path d="M94 129q6 6 12 0-6-5-12 0z" fill="#ff9fb0"/>`;
  if (m === 'sad') return `<path d="M90 128q10-9 20 0" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`;
  return `<path d="M86 119q7 10 14 0q7 10 14 0" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`;
}
function eyes(m) {
  if (m === 'happy') return `<g fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"><path d="M60 104q10-14 20 0"/><path d="M120 104q10-14 20 0"/></g>`;
  if (m === 'sleepy') return `<g fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"><path d="M60 100q10 9 20 0"/><path d="M120 100q10 9 20 0"/></g>`;
  return `<g class="eyes" fill="${INK}"><ellipse cx="70" cy="101" rx="8" ry="10"/><ellipse cx="130" cy="101" rx="8" ry="10"/><g fill="#fff"><circle cx="73" cy="97" r="3"/><circle cx="133" cy="97" r="3"/></g></g>`;
}
function head(kind, mood, acc, fur) {
  const f = fur || FUR[kind], dog = kind === 'mochi';
  const ears = dog
    ? `<path d="M46 58Q14 54 14 100q0 34 22 34 16 0 18-40z" fill="${f.ear}"/><path d="M154 58q32-4 32 42 0 34-22 34-16 0-18-40z" fill="${f.ear2}"/>`
    : `<path d="M34 86L36 24q1-9 9-4l42 26z" fill="${f.ear}"/><path d="M166 86l-2-62q-1-9-9-4l-42 26z" fill="${f.ear2}"/><path d="M46 66l1-28 22 15z" fill="#f6b3c2"/><path d="M154 66l-1-28-22 15z" fill="#eaa0b2"/>`;
  const marks = dog
    ? `<path d="M112 62q34-6 42 32 0 26-22 28-26-4-26-32 0-18 6-28z" fill="${f.ear}" opacity=".55"/>`
    : `<g stroke="${f.ear2}" stroke-width="7" stroke-linecap="round"><path d="M100 42v16M84 45l2 11M116 45l-2 11"/></g><g stroke="${INK}" stroke-width="2.5" stroke-linecap="round" opacity=".5"><path d="M40 112l-22-4M40 121l-21 5M160 112l22-4M160 121l21 5"/></g>`;
  if (kind === 'may' || kind === 'bo') { // the bunny and the bear cub share a face, with their own ears and muzzle
    const e = kind === 'may'
      ? `<g><path d="M62 58Q34-18 60-18q26 0 30 66z" fill="${f.ear}"/><path d="M138 58q28-76 2-76-26 0-30 66z" fill="${f.b}"/><path d="M66 46Q50-4 62-6q14 0 18 48z" fill="#f6b3c2"/><path d="M134 46q16-50 4-52-14 0-18 48z" fill="#eaa0b2"/></g>`
      : `<circle cx="46" cy="50" r="25" fill="${f.ear}"/><circle cx="154" cy="50" r="25" fill="${f.b}"/><circle cx="47" cy="52" r="13" fill="#f7dcb4"/><circle cx="153" cy="52" r="13" fill="#eec893"/>`;
    return `${e}<path d="M100 38c44 0 70 26 70 60s-28 56-70 56-70-22-70-56 26-60 70-60z" fill="${f.a}"/><path d="M150 58c14 10 20 24 20 40 0 34-28 56-70 56-22 0-40-6-52-16 60 12 110-14 102-80z" fill="${f.b}" opacity=".6"/>${kind === 'bo' ? '<ellipse cx="100" cy="122" rx="31" ry="23" fill="#fbe8c9"/>' : ''}${eyes(mood)}<g fill="#ff9db0" opacity=".6"><ellipse cx="50" cy="120" rx="11" ry="7"/><ellipse cx="150" cy="120" rx="11" ry="7"/></g><path d="M92 109q8-5 16 0-2 9-8 9t-8-9z" fill="${kind === 'bo' ? INK : '#e88199'}"/>${mouth(mood)}${ACC[acc] || ''}`;
  }
  const back = dog ? '' : ears, front = dog ? ears : '';
  return `${back}<path d="M100 38c44 0 70 26 70 60s-28 56-70 56-70-22-70-56 26-60 70-60z" fill="${f.a}"/>
  <path d="M150 58c14 10 20 24 20 40 0 34-28 56-70 56-22 0-40-6-52-16 60 12 110-14 102-80z" fill="${f.b}" opacity=".6"/>${marks}${front}
  ${eyes(mood)}<g fill="#ff9db0" opacity=".6"><ellipse cx="52" cy="120" rx="11" ry="7"/><ellipse cx="148" cy="120" rx="11" ry="7"/></g>
  <path d="M92 109q8-5 16 0-2 9-8 9t-8-9z" fill="${dog ? INK : '#e88199'}"/>${mouth(mood)}${ACC[acc] || ''}`;
}

// Whole character. mood: calm | talk | happy | sleepy | sad
function pet(kind, mood = 'calm', acc = 'none') {
  if (kind === 'owl') return owl(mood);
  const f = FUR[kind], dog = kind === 'mochi';
  const tail = kind === 'may' || kind === 'bo' ? `<circle class="tail" cx="152" cy="206" r="${kind === 'may' ? 17 : 12}" fill="${f.ear2}"/>` : dog
    ? `<path class="tail" d="M146 206q34-6 30-40-20 4-36 22z" fill="${f.ear}"/>`
    : `<path class="tail" d="M144 212q46 4 38-46-2-12-12-8 6 30-30 34z" fill="${f.ear2}"/>`;
  return `<svg class="pet ${kind}" viewBox="0 -20 200 260" aria-hidden="true"><ellipse cx="102" cy="230" rx="62" ry="8" fill="#4a2f45" opacity=".16"/>${tail}
  <path d="M62 144q38 18 76 0 22 44 12 80-50 12-100 0-10-36 12-80z" fill="${f.a}"/><path d="M138 144q22 44 12 80-24 6-50 6 36-26 28-80z" fill="${f.b}" opacity=".7"/>
  <ellipse cx="76" cy="222" rx="19" ry="12" fill="${f.a}"/><ellipse cx="124" cy="222" rx="19" ry="12" fill="${f.a}"/>
  <path d="M62 224q14 14 28 0M110 224q14 14 28 0" fill="none" stroke="${f.ear2}" stroke-width="3" stroke-linecap="round"/>
  <path d="M100 162c-9-12-24-2-16 10 4 6 10 9 16 14 6-5 12-8 16-14 8-12-7-22-16-10z" fill="#ff9db0"/>
  <g class="nod">${head(kind, mood, acc)}</g></svg>`;
}
function owl(mood) {
  return `<svg class="pet owl" viewBox="0 -20 200 260" aria-hidden="true"><ellipse cx="100" cy="230" rx="56" ry="8" fill="#4a2f45" opacity=".16"/>
  <path d="M40 60Q36 20 60 34q40-16 80 0 24-14 20 26 22 164-60 166T40 60z" fill="#b98b6a"/><path d="M150 40q14 0 10 24 22 160-60 162 60-50 50-186z" fill="#a27455"/>
  <path d="M100 112q46 0 42 56-8 48-42 48t-42-48q-4-56 42-56z" fill="#f7e3c8"/><g fill="none" stroke="#d9b48f" stroke-width="4" stroke-linecap="round"><path d="M76 154q8 8 16 0M108 154q8 8 16 0M92 176q8 8 16 0"/></g>
  <circle cx="72" cy="86" r="29" fill="#fff6e6"/><circle cx="128" cy="86" r="29" fill="#fff6e6"/><g class="eyes" fill="${INK}"><circle cx="74" cy="88" r="${mood === 'happy' ? 11 : 13}"/><circle cx="126" cy="88" r="${mood === 'happy' ? 11 : 13}"/><g fill="#fff"><circle cx="79" cy="83" r="4"/><circle cx="131" cy="83" r="4"/></g></g>
  <path d="M90 102h20l-10 17z" fill="#f2a65a"/><path d="M52 30l48-22 48 22-48 20z" fill="#5a4b8a"/><path d="M100 8l48 22-48 20z" fill="#4a3c78"/><path d="M146 31v26" stroke="#ffcf5c" stroke-width="4"/><circle cx="146" cy="60" r="6" fill="#ffcf5c"/></svg>`;
}

// Sticker faces: 60 variations from colour + accessory + kind
const COATS = [['#fff1dc', '#f3d9b8', '#d99a66', '#c08050'], ['#d9d3e8', '#c0b7d8', '#d9d3e8', '#a89cc6'], ['#ffd9c2', '#f5bb9b', '#f0a37c', '#d98860'], ['#f4f1ee', '#ddd3cf', '#8d7b86', '#75646f'], ['#e9cfa8', '#d5b283', '#a97a4d', '#8c6039'], ['#cfe0ea', '#afc8d8', '#8fb0c6', '#7698b0']];
function sticker(i, on = true) {
  const k = i % 2 ? 'nori' : 'mochi', c = COATS[(i * 5 + (i / 6 | 0)) % 6], a = Object.keys(ACC)[(i * 3 + (i / 8 | 0)) % 8];
  if (!on) return `<svg viewBox="0 -20 200 200" aria-hidden="true"><path d="${k === 'mochi' ? 'M46 58Q14 54 14 100q0 34 22 34 26 20 64 20t64-20q22 0 22-34 0-46-32-42-20-20-54-20T46 58z' : 'M36 24q1-9 9-4l36 20q20-4 38 0l36-20q8-5 9 4l2 62q18 68-66 68T34 86z'}" fill="currentColor" opacity=".16"/></svg>`;
  const f = { a: c[0], b: c[1], ear: k === 'nori' ? c[0] : c[2], ear2: c[3] };
  return `<svg viewBox="0 -20 200 200" aria-hidden="true">${head(k, i % 3 ? 'happy' : 'calm', a === 'scarf' ? 'flower' : a, f)}</svg>`;
}

// Landmarks. Light comes from the left, so right-hand planes are darker.
const LAND_ART = {
  politics: `<path d="M22 186V96h28v90zM150 186V96h28v90z" fill="#f7a8bb"/><path d="M36 186V96h14v90zM164 186V96h14v90z" fill="#e58ca3"/><path d="M50 186V112h100v74z" fill="#ffc6d3"/><path d="M118 186V112h32v74z" fill="#f2aebf"/><path d="M76 116V62h48v54z" fill="#ffd8e1"/><path d="M104 116V62h20v54z" fill="#f2b7c7"/><path d="M16 98l20-40 20 40zM144 98l20-40 20 40zM68 64l32-48 32 48z" fill="#8a6bbf"/><path d="M36 58l20 40H40zM164 58l20 40h-16zM100 16l32 48h-24z" fill="#7355a8"/><path d="M100 16V2l22 7-22 7" fill="#e2557a" stroke="#7a4b69" stroke-width="2"/><path d="M84 186v-28a16 16 0 0132 0v28z" fill="#7a4b69"/><g fill="#fff1b8"><path d="M92 92v-8a8 8 0 0116 0v8zM30 124v-7a6 6 0 0112 0v7zM158 124v-7a6 6 0 0112 0v7zM62 140v-7a6 6 0 0112 0v7zM126 140v-7a6 6 0 0112 0v7z"/></g><path d="M50 112v-9h12v9h13v-9h12v9M113 112v-9h12v9h13v-9h12v9" fill="#ffc6d3"/>`,
  law: `<path d="M24 176h152v12H24zM32 164h136v12H32z" fill="#e9dcd0"/><path d="M40 92h120v72H40z" fill="#cdbdd8"/><g fill="#fffaf3"><path d="M42 92h18v72H42zM74 92h18v72H74zM108 92h18v72h-18zM140 92h18v72h-18z"/></g><g fill="#e3d5cb"><path d="M53 92h7v72h-7zM85 92h7v72h-7zM119 92h7v72h-7zM151 92h7v72h-7z"/></g><path d="M26 92L100 40l74 52z" fill="#fff4e4"/><path d="M100 40l74 52h-34z" fill="#ecd9c6"/><path d="M26 82h148v12H26z" fill="#f1ded0"/><g fill="none" stroke="#d58a3c" stroke-width="4" stroke-linecap="round"><path d="M100 56v26M82 63h36"/><path d="M75 74q7 7 14 0l-7-11zM111 74q7 7 14 0l-7-11z" fill="#ffcf5c"/></g>`,
  economics: `<path d="M34 104h132v82H34z" fill="#ffe7bd"/><path d="M130 104h36v82h-36z" fill="#f5d197"/><path d="M22 60h156l12 44H10z" fill="#fff7ea"/><path d="M22 60h22l-8 44H10zM68 60h22l-3 44H60zM112 60h22l8 44h-28zM156 60h22l12 44h-26z" fill="#ef7f8f"/><path d="M10 104q13 18 26 0 13 18 26 0 13 18 25 0 13 18 27 0 13 18 27 0 12 18 24 0 13 18 25 0" fill="#fff7ea"/><path d="M26 146h148v14H26z" fill="#c98a5b"/><path d="M34 160h132v26H34z" fill="#dda271"/><g><path d="M50 146l-6-18h26l-6 18z" fill="#8fb7e0"/><path d="M42 129q0-14 15-16 15 2 15 16z" fill="#ff9db0"/><circle cx="57" cy="111" r="4" fill="#e2557a"/><path d="M94 146l-6-18h26l-6 18z" fill="#a9cf8f"/><path d="M86 129q0-14 15-16 15 2 15 16z" fill="#fff3c9"/><circle cx="101" cy="111" r="4" fill="#e2557a"/></g><g fill="#ffcf5c" stroke="#d99a2b" stroke-width="2"><ellipse cx="146" cy="142" rx="14" ry="5"/><ellipse cx="146" cy="135" rx="14" ry="5"/><ellipse cx="146" cy="128" rx="14" ry="5"/></g><path d="M72 34h56v28H72z" fill="#c98a5b"/><path d="M100 53c-14-9-12-18-5-17 3 0 5 3 5 5 0-2 2-5 5-5 7-1 9 8-5 17z" fill="#fff7ea"/>`,
  body: `<path d="M92 188q4-44 0-70h18q-6 30 2 70z" fill="#a9724f"/><path d="M103 188q-6-40 2-70h5q-6 30 2 70z" fill="#8c5a3c"/><path d="M100 146C10 92 26 18 68 20c18 1 28 14 32 26 4-12 14-25 32-26 42-2 58 72-32 126z" fill="#f28fa5"/><path d="M132 20c42-2 58 72-32 126 40-40 62-88 32-126z" fill="#dc7390"/><path d="M48 46q8-14 22-12" stroke="#ffd0da" stroke-width="8" stroke-linecap="round" fill="none"/><path d="M40 84h34l9-20 15 42 11-26 6 10h42" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><g fill="#fff3c9"><circle cx="40" cy="178" r="7"/><circle cx="158" cy="180" r="7"/><circle cx="66" cy="184" r="5"/></g><path d="M28 190q12-12 24 0zM146 190q12-12 26 0z" fill="#86b98a"/>`,
  mind: `<path d="M40 160q-30-4-26-32 4-22 28-20 0-34 34-36 16-28 48-16 26 10 26 34 34-2 38 26 2 40-42 44z" fill="#fff"/><path d="M150 90q34-2 38 26 2 40-42 44H70q90-6 80-70z" fill="#dcd6f3"/><path d="M76 150v-36h48v36z" fill="#b7a6e6"/><path d="M104 150v-36h20v36z" fill="#9f8cd6"/><path d="M66 118l34-32 34 32z" fill="#f7a8bb"/><path d="M100 86l34 32h-24z" fill="#e58ca3"/><path d="M92 150v-16a8 8 0 0116 0v16z" fill="#fff1b8"/><g fill="#ffcf5c"><path d="M42 40l4 10 11 1-8 7 2 11-9-6-9 6 2-11-8-7 11-1zM158 30l3 8 8 1-6 5 2 8-7-4-7 4 2-8-6-5 8-1z"/></g>`,
  health: `<path d="M40 186V84h120v102z" fill="#fffaf3"/><path d="M126 186V84h34v102z" fill="#dcecea"/><path d="M28 88l72-50 72 50z" fill="#6cbcb0"/><path d="M100 38l72 50h-36z" fill="#53a297"/><circle cx="100" cy="76" r="19" fill="#fff"/><path d="M95 64h10v7h7v10h-7v7H95v-7h-7V71h7z" fill="#e2557a"/><path d="M84 186v-46h32v46z" fill="#6cbcb0"/><path d="M100 140h16v46h-16z" fill="#53a297"/><g fill="#a8d8ea"><path d="M52 108h20v22H52zM128 108h20v22h-20zM52 146h20v22H52zM128 146h20v22h-20z"/></g><path d="M18 188q12-22 24 0zM158 188q12-22 24 0z" fill="#86b98a"/>`,
  history: `<path d="M66 188V68h68v120z" fill="#d9a77f"/><path d="M112 188V68h22v120z" fill="#c08b63"/><path d="M58 72l42-54 42 54z" fill="#5f7fb5"/><path d="M100 18l42 54h-24z" fill="#4c6a9e"/><path d="M58 70h84v10H58z" fill="#f3dcc0"/><circle cx="100" cy="108" r="24" fill="#fffaf0" stroke="#8a5a3c" stroke-width="5"/><path class="hand" d="M100 108V93M100 108l10 6" stroke="#5a3b50" stroke-width="4" stroke-linecap="round"/><path d="M84 188v-26a16 16 0 0132 0v26z" fill="#7a4b3a"/><path d="M36 188v-44h30v44zM134 188v-44h30v44z" fill="#e9c19c"/><path d="M134 188v-44h30v44z" fill="#cf9f77"/><path d="M30 146l20-20 20 20zM130 146l20-20 20 20z" fill="#5f7fb5"/><g fill="#fff1b8"><path d="M44 170v-8a7 7 0 0114 0v8zM142 170v-8a7 7 0 0114 0v8z"/></g><path d="M100 18V6" stroke="#8a5a3c" stroke-width="4"/>`,
  parties: `<path d="M16 184h168v8H16z" fill="#c9a98f"/><path d="M26 184V96h62v88z" fill="#cfe0f7"/><path d="M66 184V96h22v88z" fill="#a9c4e8"/><path d="M20 98l37-34 37 34z" fill="#3f6fb5"/><path d="M57 64l37 34H72z" fill="#335c98"/><path d="M112 184V96h62v88z" fill="#ffd9d6"/><path d="M152 184V96h22v88z" fill="#f2b8b4"/><path d="M106 98l37-34 37 34z" fill="#c2434f"/><path d="M143 64l37 34h-22z" fill="#a43641"/><g fill="#fff1b8"><path d="M36 112h14v16H36zM60 112h14v16H60zM122 112h14v16h-14zM146 112h14v16h-14z"/></g><path d="M48 184v-30a9 9 0 0118 0v30z" fill="#335c98"/><path d="M134 184v-30a9 9 0 0118 0v30z" fill="#8f2f39"/><path d="M57 64V34M143 64V34" stroke="#7a5c73" stroke-width="4"/><path d="M57 34q12-8 24 0v16q-12-8-24 0z" fill="#7fa6dc"/><path d="M143 34q12-8 24 0v16q-12-8-24 0z" fill="#ef7f8f"/><path d="M20 58Q100 100 180 58" fill="none" stroke="#7a5c73" stroke-width="2"/><g><path d="M52 71l12 3-8 13z" fill="#ffcf5c"/><path d="M78 77l12 1-6 14z" fill="#86b98a"/><path d="M108 78l12-1-6 14z" fill="#ffcf5c"/><path d="M134 75l12-3-4 14z" fill="#86b98a"/></g>`,
  debate: `<path d="M20 188h160v-18H20z" fill="#b98260"/><path d="M130 188h50v-18h-50z" fill="#9b6a4b"/><path d="M28 170V74q72-62 144 0v96z" fill="#f7d9b5"/><path d="M42 170V84q58-46 116 0v86z" fill="#5a4378"/><path d="M42 84q58-46 116 0v12q-10 14-20 0-10 14-19 0-10 14-19 0-10 14-19 0-10 14-19 0-10 14-20 0z" fill="#e2557a"/><path d="M42 96q20 38 0 74h22q8-44-2-68zM158 96q-20 38 0 74h-22q-8-44 2-68z" fill="#e2557a"/><path d="M158 96q-20 38 0 74h-10q-12-40 4-70z" fill="#c03f63"/><path d="M100 88l26 82H74z" fill="#fff1b8" opacity=".35"/><path d="M66 124h36q10 0 10 10v8q0 10-10 10H84l-10 9v-9h-8q-10 0-10-10v-8q0-10 10-10z" fill="#fff"/><path d="M104 104h30q9 0 9 9v7q0 9-9 9h-5v8l-9-8h-16q-9 0-9-9v-7q0-9 9-9z" fill="#ffcf5c"/><g fill="#5a4378"><circle cx="74" cy="138" r="3"/><circle cx="84" cy="138" r="3"/><circle cx="94" cy="138" r="3"/></g><path d="M100 22l5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1z" fill="#ffcf5c"/>`,
  thinking: `<path d="M20 190q30-34 80-34t80 34z" fill="#b7a08e"/><path d="M110 157q46 4 70 33h-60z" fill="#9d8776"/><path d="M76 164l8-104h32l8 104z" fill="#fffaf3"/><path d="M104 164l-2-104h14l8 104z" fill="#e6dad4"/><path d="M82 84h36l2 22H80zM78 128h44l2 22H76z" fill="#ef7f8f"/><path d="M103 84h15l2 22h-16zM104 128h18l2 22h-19z" fill="#d96578"/><path d="M78 52h44v10H78z" fill="#7a4b69"/><path d="M86 32h28v20H86z" fill="#fff1b8"/><path d="M80 34l20-22 20 22z" fill="#8a6bbf"/><path d="M100 12l20 22h-12z" fill="#7355a8"/><path class="beam" d="M112 38l84-22v46l-84-14zM88 38L4 16v46l84-14z" fill="#fff1b8" opacity=".55"/><path d="M94 164v-14a7 7 0 0114 0v14z" fill="#7a4b69"/>`
};
const landmark = k => `<svg class="mark" viewBox="0 0 200 200" aria-hidden="true">${LAND_ART[k]}</svg>`;

// The map ground: sky, moon or sun, far hills, near hills, river, path, trees
function ground() {
  const tree = (x, y, s, c, d) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="4" cy="2" rx="26" ry="5" fill="#4a2f45" opacity=".12"/><path d="M-4 0v-24h8V0z" fill="#a9724f"/><circle cy="-42" r="26" fill="${c}"/><path d="M12-65a26 26 0 010 46 30 30 0 000-46z" fill="${d}"/></g>`;
  return `<svg class="ground" viewBox="0 0 1200 760" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
  <defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--sky1)"/><stop offset="1" stop-color="var(--sky2)"/></linearGradient><linearGradient id="riv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--riv1)"/><stop offset="1" stop-color="var(--riv2)"/></linearGradient></defs>
  <path d="M0 0h1200v760H0z" fill="url(#sky)"/>
  <g class="stars" fill="#fff6d8">${Array.from({ length: 34 }, (_, i) => `<circle cx="${(i * 197) % 1200}" cy="${(i * 83) % 270 + 10}" r="${1.4 + i % 3 * .8}"/>`).join('')}</g>
  <radialGradient id="halo"><stop offset="0" stop-color="var(--sun)" stop-opacity=".95"/><stop offset=".25" stop-color="var(--sun)" stop-opacity=".45"/><stop offset="1" stop-color="var(--sun)" stop-opacity="0"/></radialGradient><linearGradient id="lit" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="var(--lit)"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#3a2a50" stop-opacity=".12"/></linearGradient><radialGradient id="mist"><stop offset="0" stop-color="var(--cloud)" stop-opacity=".75"/><stop offset="1" stop-color="var(--cloud)" stop-opacity="0"/></radialGradient><circle cx="1040" cy="92" r="330" fill="url(#halo)"/><circle cx="1040" cy="92" r="46" fill="var(--sun)"/><path class="crater" d="M1056 52a46 46 0 010 80 62 62 0 000-80z" fill="#00000018"/>
  <g class="cloud c1" fill="var(--cloud)"><path d="M120 190q-34 0-30-26 6-22 30-16 8-34 42-28 24 4 28 28 34-4 34 22 0 20-24 20z"/></g><g class="cloud c2" fill="var(--cloud)"><path d="M820 130q-26 0-24-20 6-18 24-12 8-28 34-22 20 4 22 22 28-2 26 18-2 14-18 14z"/></g>
  <path d="M0 330q150-110 330-34t340-26 300 14 230-40v516H0z" fill="var(--h1)"/><path d="M0 330q150-110 330-34t340-26 300 14 230-40v516H0z" fill="url(#lit)"/><ellipse cx="300" cy="410" rx="420" ry="62" fill="url(#mist)"/><ellipse cx="960" cy="392" rx="380" ry="54" fill="url(#mist)"/>
  <path d="M0 420q200-90 420-20t420-26 360-10v396H0z" fill="var(--h2)"/><path d="M0 420q200-90 420-20t420-26 360-10v396H0z" fill="url(#lit)"/>
  <path d="M700 372q-60 60 10 110t-30 120-80 158h170q0-80 60-150t-30-130-40-108z" fill="url(#riv)"/><path d="M712 420q-20 30 14 58M700 610q-24 40-30 90" stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none" opacity=".5"/>
  <path d="M0 560q220-60 460-6t420 0 320-16v222H0z" fill="var(--h3)" opacity=".75"/><path d="M0 560q220-60 460-6t420 0 320-16v222H0z" fill="url(#lit)"/>
  <path d="M180 760q40-120 180-140t120-110 60-100" fill="none" stroke="var(--path)" stroke-width="26" stroke-linecap="round" stroke-dasharray="2 34"/>
  <path d="M540 560q200 30 330-20t240-40" fill="none" stroke="var(--path)" stroke-width="20" stroke-linecap="round" stroke-dasharray="2 30"/>
  ${tree(70, 420, .9, 'var(--t1)', 'var(--t2)')}${tree(590, 396, .7, 'var(--t3)', 'var(--t4)')}${tree(1150, 470, 1, 'var(--t3)', 'var(--t4)')}${tree(480, 610, 1, 'var(--t1)', 'var(--t2)')}${tree(1140, 700, 1.2, 'var(--t1)', 'var(--t2)')}${tree(60, 690, 1.3, 'var(--t3)', 'var(--t4)')}${tree(560, 740, 1, 'var(--t3)', 'var(--t4)')}
  </svg>`;
}
const I = { // small interface icons, one stroke style
  play: 'M8 5l11 7-11 7z', sound: 'M4 10v4h4l5 4V6L8 10zM16 9q3 3 0 6M18.5 6.5q5.5 5.5 0 11', mute: 'M4 10v4h4l5 4V6L8 10zM17 10l4 4M21 10l-4 4', note: 'M9 18V6l10-2v12M9 18a2.5 2.5 0 11-2.5-2.5A2.5 2.5 0 019 18zM19 16a2.5 2.5 0 11-2.5-2.5A2.5 2.5 0 0119 16z',
  map: 'M4 6l5-2 6 2 5-2v14l-5 2-6-2-5 2zM9 4v14M15 6v14', path: 'M5 20q0-6 7-6t7-7M5 20h.01M19 5a2 2 0 11-.01 0', game: 'M7 8h10a5 5 0 015 5q0 5-3 5-2 0-3-3H8q-1 3-3 3-3 0-3-5a5 5 0 015-5zM8 11v3M6.500 12.500h3M16 12h.01M18 13.500h.01', book: 'M5 4h11a3 3 0 013 3v13H8a3 3 0 01-3-3zM5 17a3 3 0 013-3h11', gear: 'M4 7h10M18 7h2M4 17h2M10 17h10M16 5v4M8 15v4',
  bulb: 'M9 18h6M10 21h4M8.500 15q-3-2-3-6a6.500 6.500 0 0113 0q0 4-3 6v0h-7z', people: 'M9 11a3 3 0 100-6 3 3 0 000 6zM3 19q0-5 6-5t6 5M16 5.500a3 3 0 010 5.500M17.500 14.300q3.500.700 3.500 4.700', send: 'M4 12L20 5l-5 15-4-6zM11 14l9-9', phone: 'M8 3h8a1 1 0 011 1v16a1 1 0 01-1 1H8a1 1 0 01-1-1V4a1 1 0 011-1zM11 18h2', lock: 'M6 11h12v9H6zM8.500 11V8a3.500 3.500 0 017 0v3',
  stop: 'M12 3a9 9 0 100 18 9 9 0 000-18zM10 9v6M14 9v6', fact: 'M2.500 12q4-6.500 9.500-6.500T21.500 12q-4 6.500-9.500 6.500T2.500 12zM12 9.500a2.500 2.500 0 100 5 2.500 2.500 0 000-5z', root: 'M12 3v9M12 12q-1 5-6 8M12 12q1 5 6 8M12 12v9M8 6l4 3 4-3', split: 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z', top: 'M12 4l9 16H3zM8.500 14h7', proof: 'M10.500 4a6.500 6.500 0 100 13 6.500 6.500 0 000-13zM15.500 15.500L20 20M8 10.500l2 2 3-3.500', bias: 'M4 7h4l8 10h4M4 17h4l2.500-3M13.500 10L16 7h4M18 4.500L20.500 7 18 9.500M18 14.500l2.500 2.500-2.500 2.500', other: 'M4 4h16v16H4zM12 4v16M4 12h16', trade: 'M12 4v16M8 20h8M5 7h14M5 7l-2.500 6h5zM19 7l-2.500 6h5z', odds: 'M5 5h14v14H5zM9 9h.01M15 9h.01M12 12h.01M9 15h.01M15 15h.01', flow: 'M4 9a2 2 0 100 .01M12 9a2 2 0 100 .01M20 9a2 2 0 100 .01M4 17h15M16 14l3 3-3 3', total: 'M12 4c4 0 7 1 7 2.500S16 9 12 9 5 8 5 6.500 8 4 12 4zM5 6.500v11Q5 20 12 20t7-2.500v-11M5 12q0 2.500 7 2.500t7-2.500',
  talk: 'M3 5h11v8H8l-4 3v-3H3zM17 9h4v8h-1v3l-4-3h-5v-2',
  ask: 'M4 5h16v11H11l-5 4v-4H4zM9 10h.01M12 10h.01M15 10h.01', back: 'M15 5l-7 7 7 7', next: 'M9 5l7 7-7 7', x: 'M6 6l12 12M18 6L6 18', check: 'M5 13l4 4L19 7', star: 'M12 4l2.500 5.200 5.700.700-4.200 3.900 1.100 5.600L12 16.600 6.900 19.400 8 13.800 3.800 9.900l5.700-.700z', card: 'M4 7h12v13H4zM8 7V4h12v13h-4'
};
const ic = n => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${I[n]}"/></svg>`;
