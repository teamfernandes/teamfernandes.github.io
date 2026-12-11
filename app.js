'use strict';
/* Team Fernandes Pro — app do aluno (PWA). Dados do treino chegam criptografados em data.json; cada aluno abre só o seu com o código. */
const VER = '1.0.0';
const COACH = { nome: 'Andrei Fernandes', wa: '5548996546411', ig: 'treinador.andreifernandes', cref: 'CREF 040781-G/SC' };
const WD = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'];
const MES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
const ACC = {
  dourado: ['178,145,41', '235,210,122', '138,109,27', '#0B0A08'], prata: ['160,166,176', '232,236,242', '108,114,124', '#0B0B0C'],
  azul: ['59,130,246', '147,197,253', '29,78,216', '#fff'], turquesa: ['20,184,166', '153,246,228', '15,118,110', '#04120F'],
  verde: ['34,197,94', '134,239,172', '21,128,61', '#04130A'], limao: ['163,230,53', '217,249,157', '101,163,13', '#0E1404'],
  laranja: ['249,115,22', '253,186,116', '194,65,12', '#140802'], rosa: ['236,72,153', '249,168,212', '190,24,93', '#fff'],
  roxo: ['139,92,246', '196,181,253', '109,40,217', '#fff'], vermelho: ['239,68,68', '252,165,165', '185,28,28', '#fff']
};
const ACCN = { dourado: 'Dourado', prata: 'Prata', azul: 'Azul', turquesa: 'Turquesa', verde: 'Verde', limao: 'Limão', laranja: 'Laranja', rosa: 'Rosa', roxo: 'Roxo', vermelho: 'Vermelho' };
const FRASES = [
  'Disciplina é fazer mesmo quando a vontade não aparece.', 'Um treino de cada vez. O resultado vem da soma.', 'Teu único concorrente é quem tu foi ontem.',
  'Constância vence intensidade.', 'Não precisa ser perfeito, precisa ser feito.', 'O corpo alcança o que a mente acredita.',
  'Cada série conta. Cada carga anotada também.', 'Hoje é dia de fazer o que o teu eu do futuro vai agradecer.', 'Cansaço passa. Orgulho fica.',
  'Começa. O ânimo aparece no meio do caminho.', 'Pequenas evoluções toda semana viram grandes mudanças.', 'Faz bem feito: técnica antes da carga.',
  'Treino pago é treino feito.', 'Quem anota, evolui.', 'Teu ritmo, tua história. Só não para.'
];
const GLOSS = [
  [/\bRIR\b/, 'RIR', 'Repetições na reserva: quantas repetições ainda daria para fazer. RIR 2 = pare a série quando ainda conseguiria fazer mais 2 com boa técnica.'],
  [/SOBRANDO/, 'Sobrando', 'Pare a série antes da falha, quando ainda daria para fazer mais aquelas repetições com boa técnica.'],
  [/DROP[ -]?SET|DROPAR/, 'Drop set', 'Chegou na falha? Tire uns 30% do peso e continue na hora, sem descanso, até não conseguir mais.'],
  [/REST[ -]?PAUSE/, 'Rest-pause', 'Na falha, descanse 10 a 15 segundos e faça mais algumas repetições com o mesmo peso.'],
  [/PIR[ÂA]MIDE/, 'Pirâmide', 'Aumente o peso a cada série, normalmente diminuindo um pouco as repetições.'],
  [/BI-SET|CONJUGADO/, 'Bi-set', 'Dois exercícios seguidos, sem descanso entre eles. Descanse só depois de fazer os dois.'],
  [/CIRCUITO/, 'Circuito', 'Faça os exercícios em sequência, um atrás do outro. Descanse só no final de cada volta.'],
  [/ISOMETRIA|SEGURE 10 SEG|PARADO NA POSI/, 'Isometria', 'Segurar parado na posição, contraindo o músculo, pelo tempo pedido.'],
  [/FALHA/, 'Falha', 'Ir até não conseguir fazer mais nenhuma repetição com a técnica correta.'],
  [/PARCIAIS|MEIAS REPETI/, 'Parciais', 'No fim da série, faça meias repetições na parte indicada do movimento.']
];
const BADGES = [
  ['first', 'Primeiro treino', 'Concluiu o 1º treino', 'star', s => s.n >= 1], ['t5', '5 treinos', 'Pegou o ritmo', 'flame', s => s.n >= 5],
  ['t10', '10 treinos', 'Dois dígitos', 'zap', s => s.n >= 10], ['t25', '25 treinos', 'Constância de verdade', 'medal', s => s.n >= 25],
  ['t50', '50 treinos', 'Metade do caminho pro 100', 'trophy', s => s.n >= 50], ['t100', '100 treinos', 'Lenda do Team', 'trophy', s => s.n >= 100],
  ['wk', 'Semana cheia', 'Fez todos os treinos da semana', 'cal', s => s.fullWeek], ['s4', '4 semanas seguidas', 'Um mês sem parar', 'flame', s => s.streak >= 4],
  ['pr', 'Recorde', 'Bateu uma carga nova', 'target', s => s.prs >= 1], ['early', 'Madrugador', 'Treinou antes das 7h', 'spark', s => s.early],
  ['v10', '10 toneladas', 'Peso total levantado', 'dumbbell', s => s.vol >= 10000], ['v100', '100 toneladas', 'Força acumulada', 'dumbbell', s => s.vol >= 100000]
];
const LVLS = [['Iniciante', 0], ['Bronze', 500], ['Prata', 1500], ['Ouro', 3500], ['Platina', 7000], ['Elite', 12000]];

/* ---------- ícones ---------- */
const IC = {
  home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M9.5 21v-6h5v6"/>',
  dumbbell: '<path d="M6.5 6.5v11M17.5 6.5v11M3.5 9v6M20.5 9v6M6.5 12h11"/>',
  chart: '<path d="M4 20V11M10 20V5M16 20v-6M21 20H3"/>',
  apple: '<path d="M12 7.5c-1.5-1.7-4.2-2.1-5.8-.6-2.1 2-1.7 6.1.3 9.6 1.4 2.4 3 4.2 4.4 3.5.6-.3.9-.5 1.1-.5s.5.2 1.1.5c1.4.7 3-1.1 4.4-3.5 2-3.5 2.4-7.6.3-9.6-1.6-1.5-4.3-1.1-5.8.6Z"/><path d="M12 7.5c0-2 1-3.6 3-4.5"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>',
  play: '<path d="M7 4.5v15l13-7.5z"/>', check: '<path d="M4.5 12.5 9.5 17.5 19.5 7"/>', x: '<path d="M6 6l12 12M18 6 6 18"/>',
  cr: '<path d="m9 5 7 7-7 7"/>', cl: '<path d="m15 5-7 7 7 7"/>', clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  flame: '<path d="M12 21c4 0 7-2.7 7-6.6 0-3.4-2.3-5.5-3.6-7.1-.5 1.9-1.5 3-2.6 3.4.3-3.2-1.2-6.4-4-7.7.3 3-1.3 5.3-2.9 7.1C4.6 11.6 5 13 5 14.4 5 18.3 8 21 12 21Z"/>',
  trophy: '<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3"/>',
  list: '<path d="M9 6h11M9 12h11M9 18h11M4.5 6h.01M4.5 12h.01M4.5 18h.01"/>', plus: '<path d="M12 5v14M5 12h14"/>', minus: '<path d="M5 12h14"/>',
  timer: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2M10 2h4"/>',
  share: '<path d="M12 3v12M7.5 7.5 12 3l4.5 4.5"/><path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/>',
  wa: '<path d="M3.5 20.5 5 16.2A8.5 8.5 0 1 1 8 19.2z"/><path d="M9 8.6c-.4.9-.3 2.2.7 3.6 1.1 1.5 2.5 2.4 3.8 2.7.9.2 1.6-.1 2-.8l-1.6-1.2-1 .7c-.8-.3-1.6-1-2.1-1.9l.6-1-1.1-1.7c-.5 0-.9.2-1.3.6Z"/>',
  ig: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/>',
  download: '<path d="M12 3v12M7.5 10.5 12 15l4.5-4.5M5 21h14"/>', camera: '<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
  drop: '<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11Z"/>', scale: '<rect x="3" y="4" width="18" height="16" rx="4"/><path d="M8.5 9.5a5 5 0 0 1 7 0L12 12"/>',
  cal: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/>', zap: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
  star: '<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',
  medal: '<circle cx="12" cy="15" r="6"/><path d="M8.5 9.5 6 3h4l2 4 2-4h4l-2.5 6.5"/>',
  refresh: '<path d="M20 11a8 8 0 0 0-14.5-4.5L4 8M4 4v4h4M4 13a8 8 0 0 0 14.5 4.5L20 16M20 20v-4h-4"/>',
  logout: '<path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3M10 17l-5-5 5-5M5 12h11"/>', info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
  help: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6V14M12 17h.01"/>',
  trash: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>', edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/>',
  lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
  spark: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>',
  phone: '<rect x="6" y="2" width="12" height="20" rx="3"/><path d="M11 18h2"/>', video: '<rect x="3" y="6" width="13" height="12" rx="2"/><path d="m16 10 5-3v10l-5-3"/>',
  sqplus: '<rect x="3" y="3" width="18" height="18" rx="4"/><path d="M12 8v8M8 12h8"/>', dots: '<circle cx="12" cy="5" r="1.3"/><circle cx="12" cy="12" r="1.3"/><circle cx="12" cy="19" r="1.3"/>',
  ext: '<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>', moon: '<path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5Z"/>',
  bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>'
};
const I = (n, c = '') => `<svg class="ic ${c}" viewBox="0 0 24 24" aria-hidden="true">${IC[n] || ''}</svg>`;
let gid = 0;
const LOGO = () => { const g = 'g' + (++gid); return `<svg viewBox="-112 -54 224 108" aria-label="Andrei Fernandes"><defs><linearGradient id="${g}a" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8A6D1B"/><stop offset=".38" stop-color="#DDBF5E"/><stop offset=".64" stop-color="#B29129"/><stop offset="1" stop-color="#EBD27A"/></linearGradient><linearGradient id="${g}b" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#7C6017"/><stop offset=".5" stop-color="#DDBB55"/><stop offset="1" stop-color="#8A6D1B"/></linearGradient></defs><g fill="url(#${g}b)"><rect x="63" y="-41" width="15" height="82"/><rect x="78" y="-32" width="9" height="64"/><rect x="87" y="-22" width="10" height="44"/><rect x="97" y="-11" width="5" height="22"/><rect x="-78" y="-41" width="15" height="82"/><rect x="-87" y="-32" width="9" height="64"/><rect x="-97" y="-22" width="10" height="44"/><rect x="-102" y="-11" width="5" height="22"/></g><rect x="-108" y="-5" width="216" height="10" fill="url(#${g}a)"/><g fill="none" stroke="url(#${g}a)" stroke-linecap="round"><circle r="50" stroke-width="2.8"/><path d="M0 -21V50" stroke="#C7A443" stroke-width="2.8"/><circle cy="-30" r="5.2" stroke-width="3"/></g></svg>`; };

/* ---------- utilidades ---------- */
const $ = (s, r = document) => r.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const LS = {
  get(k, d) { try { const v = localStorage.getItem('tfp.' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem('tfp.' + k, JSON.stringify(v)); } catch (e) { } },
  del(k) { try { localStorage.removeItem('tfp.' + k); } catch (e) { } }
};
const norm = s => String(s || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
const nt = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const num = x => parseFloat(String(x ?? '').replace(',', '.')) || 0;
const pad = n => String(n).padStart(2, '0');
const dk = t => { const d = new Date(t); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); };
const fmtKg = v => v >= 1000 ? (v / 1000).toLocaleString('pt-BR', { maximumFractionDigits: 1 }) + ' t' : Math.round(v).toLocaleString('pt-BR') + ' kg';
const fmtDur = ms => { const m = Math.round(ms / 60000); return m >= 60 ? Math.floor(m / 60) + 'h' + pad(m % 60) : m + ' min'; };
const fmtClock = s => { s = Math.max(0, Math.round(s)); const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60); return (h ? h + ':' + pad(m) : m) + ':' + pad(s % 60); };
const fmtDate = (t, long) => { const d = new Date(t); return long ? `${d.getDate()} de ${MES[d.getMonth()]}` : pad(d.getDate()) + '/' + pad(d.getMonth() + 1); };
const parseISO = s => { const m = String(s || '').match(/(\d{4})-(\d{2})-(\d{2})/); return m ? new Date(+m[1], +m[2] - 1, +m[3]) : null; };
const startOfWeek = t => { const d = new Date(t); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); return d; };
const firstName = n => String(n || '').trim().split(/\s+/)[0] || '';
const vib = p => { try { navigator.vibrate && navigator.vibrate(p); } catch (e) { } };
const isStandalone = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
const UA = navigator.userAgent || '';
const isIOS = /iphone|ipad|ipod/i.test(UA) || (/Macintosh/.test(UA) && navigator.maxTouchPoints > 1);
const isAndroid = /android/i.test(UA);
const isMobile = isIOS || isAndroid;
const inApp = /FBAN|FBAV|Instagram|Line\/|; wv\)|WhatsApp/i.test(UA) || (isIOS && /CriOS|FxiOS|EdgiOS/.test(UA));
const waLink = t => 'https://wa.me/' + COACH.wa + '?text=' + encodeURIComponent(t);
const ytId = u => { const m = String(u || '').match(/(?:v=|youtu\.be\/|shorts\/|embed\/)([\w-]{11})/); return m ? m[1] : ''; };
const thumb = u => { const id = ytId(u); return id ? `https://i.ytimg.com/vi/${id}/mqdefault.jpg` : ''; };
const IMG = (src, cls = '') => src ? `<img class="${cls}" src="${esc(src)}" alt="" loading="lazy" referrerpolicy="no-referrer" onerror="this.remove()">` : '';
function sc(t) {
  t = String(t || '').trim(); if (!t) return '';
  if (t !== t.toUpperCase()) return t;
  let s = t.toLowerCase().replace(/(^|[.!?]\s+|\n\s*)([a-zà-ÿ])/g, (m, a, b) => a + b.toUpperCase());
  return s.replace(/\brir\b/g, 'RIR').replace(/\bmfit\b/g, 'MFIT').replace(/\bbpm\b/g, 'bpm');
}
const tips = t => String(t || '').split(/\.\s+(?=[A-ZÀ-Ú0-9"(])|\n+/).map(x => x.trim().replace(/\.$/, '')).filter(Boolean).map(sc);
const glossOf = t => { const u = String(t || '').toUpperCase(); const seen = new Set(); return GLOSS.filter(g => { if (!g[0].test(u) || seen.has(g[1])) return false; seen.add(g[1]); return true; }); };

/* ---------- estado ---------- */
const S = {
  code: LS.get('code', ''), plan: LS.get('plan', null), recado: LS.get('recado', ''), off: false,
  log: LS.get('log', []), live: LS.get('live', null), body: LS.get('body', []), diet: LS.get('diet', {}),
  p: Object.assign({ acc: 'dourado', photo: '', onb: false, goal: { kcal: 2000, prot: 120, agua: 8 }, gate: false, hideInst: false }, LS.get('prefs', {})),
  rest: null, calOff: 0, dietDay: 0, onbI: 0, lastTab: '', wake: null
};
const save = k => LS.set(k === 'p' ? 'prefs' : k, S[k]);
let installEvt = null;

/* ---------- dados e criptografia ---------- */
const b64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
const hex = b => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
async function openData(code, data) {
  const km = await crypto.subtle.importKey('raw', new TextEncoder().encode(norm(code)), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: b64(data.salt), iterations: 100000 }, km, 512);
  const tag = hex(bits.slice(32, 48));
  const e = (data.alunos || []).find(a => a.t === tag); if (!e) return null;
  const key = await crypto.subtle.importKey('raw', bits.slice(0, 32), 'AES-GCM', false, ['decrypt']);
  const pt = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: b64(e.iv) }, key, b64(e.c));
  return JSON.parse(new TextDecoder().decode(pt));
}
async function fetchData() {
  try { const r = await fetch('data.json?t=' + Date.now(), { cache: 'no-store' }); if (r.ok) { const d = await r.json(); LS.set('data', d); LS.set('checked', Date.now()); return d; } } catch (e) { }
  return null;
}
async function refresh(manual) {
  if (!S.code) return;
  const d = await fetchData();
  if (!d) { if (manual) toast('Sem internet agora. Usando o treino salvo.'); return; }
  let pl = null; try { pl = await openData(S.code, d); } catch (e) { }
  S.recado = d.recado || ''; save('recado');
  if (!pl) { S.off = true; render(); return; }
  S.off = false;
  const changed = S.plan && S.plan.atualizado && pl.atualizado !== S.plan.atualizado;
  S.plan = pl; save('plan');
  if (changed) toast('Teu treino foi atualizado pelo Andrei 🔥', 'zap'); else if (manual) toast('Tudo certo, teu treino está atualizado.', 'check');
  render();
}

/* ---------- treino: helpers ---------- */
const T = () => (S.plan && S.plan.treinos) || [];
const tById = id => T().find(t => t.id === id);
function tParts(t) { const [a, ...b] = String(t.nome || '').split(/\s*·\s*/); return { title: a || 'Treino', focus: b.join(' · ') }; }
function tLetter(t) { const m = String(t.nome || '').match(/treino\s+([A-Z0-9])\b/i); if (m) return m[1].toUpperCase(); return (String(t.nome || 'T').trim()[0] || 'T').toUpperCase(); }
function exInfo(e) {
  const reps = String(e.reps || ''), obs = String(e.obs || '').toUpperCase();
  const cardio = /\bmin\b/i.test(reps) || (/esteira|bike|bicicleta|el[ií]ptico|caminhada/i.test(e.nome) && (+e.series || 1) <= 1);
  const n = Math.max(1, parseInt(e.series) || 1);
  const per = reps.includes('/') ? reps.split('/').map(s => s.trim()) : null;
  const desc = parseInt(e.descanso) || 0;
  const tag = /^BI-SET/.test(obs) ? 'Bi-set' : /^CONJUGADO/.test(obs) ? 'Conjugado' : /^CIRCUITO/.test(obs) ? 'Circuito' : cardio ? 'Cardio' : '';
  return { cardio, secs: /seg/i.test(reps), n, per, desc, tag, reps };
}
const presc = e => { const i = exInfo(e); if (i.cardio) return i.reps; return `${i.n} × ${i.per ? i.per.join('/') : i.reps}${i.desc ? ' · ' + i.desc + 's' : ''}`; };
function estMin(t) { let s = 0; (t.exercicios || []).forEach(e => { const i = exInfo(e); if (i.cardio) s += (parseInt(i.reps) || 15) * 60; else s += i.n * (40 + i.desc); }); return Math.max(10, Math.round(s / 300) * 5); }
function chunks(ex) {
  const out = []; let cur = null;
  ex.forEach((e, k) => { const i = exInfo(e), g = i.tag && i.tag !== 'Cardio' ? i.tag : '';
    if (!g) { cur = null; out[k] = [k]; return; }
    if (!cur || cur.tag !== g) cur = { tag: g, m: [] };
    cur.m.push(k); out[k] = cur.m; if (i.desc > 20) cur = null; });
  return out;
}
function groupOf(i, ex) { return chunks(ex)[i] || [i]; }
function scheduled() { const t = T(); return t.length > 0 && t.every(x => WD.some(w => nt(x.dia).startsWith(nt(w)))); }
const dayIs = (t, d) => nt(t.dia).startsWith(nt(WD[d]));
function pickNext() {
  const t = T(); if (!t.length) return null;
  const now = new Date(), today = now.getDay();
  const doneToday = S.log.some(l => dk(l.fim) === dk(now));
  if (scheduled()) {
    const td = t.find(x => dayIs(x, today));
    if (td && !(doneToday && S.log.some(l => dk(l.fim) === dk(now) && l.tid === td.id))) return { t: td, today: true };
    for (let k = 1; k < 8; k++) { const d = (today + k) % 7, n = t.find(x => dayIs(x, d)); if (n) return { t: n, rest: !td, done: !!td, when: k === 1 ? 'amanhã' : WD[d] }; }
  }
  const last = [...S.log].reverse().find(l => t.some(x => x.id === l.tid));
  if (!last) return { t: t[0] };
  const i = t.findIndex(x => x.id === last.tid);
  return { t: t[(i + 1) % t.length], done: doneToday };
}
function prevSets(nome) { for (let k = S.log.length - 1; k >= 0; k--) { const e = (S.log[k].ex || []).find(x => x.nome === nome); if (e && e.sets.length) return e.sets; } return null; }
function bestKg(nome, upto = S.log.length) { let b = 0; for (let k = 0; k < upto; k++) (S.log[k].ex || []).forEach(e => { if (e.nome === nome) e.sets.forEach(s => { if (s.kg > b) b = s.kg; }); }); return b; }
function stats() {
  const n = S.log.length; let vol = 0, series = 0, prs = 0, early = false, min = 0;
  S.log.forEach(l => { vol += l.vol || 0; series += l.series || 0; prs += (l.prs || []).length; if (new Date(l.ini).getHours() < 7) early = true; min += (l.fim - l.ini) / 60000; });
  const target = Math.max(1, Math.min(6, scheduled() ? T().filter(x => !/^cardio/i.test(x.nome)).length || T().length : T().length));
  const weeks = {}; S.log.forEach(l => { const k = dk(startOfWeek(l.fim)); weeks[k] = (weeks[k] || 0) + 1; });
  let streak = 0; const w = startOfWeek(Date.now());
  if (!weeks[dk(w)]) w.setDate(w.getDate() - 7);
  while (weeks[dk(w)]) { streak++; w.setDate(w.getDate() - 7); }
  const fullWeek = Object.values(weeks).some(c => c >= target);
  const m0 = new Date(); m0.setDate(1); m0.setHours(0, 0, 0, 0);
  const month = S.log.filter(l => l.fim >= +m0).length;
  const thisWeek = weeks[dk(startOfWeek(Date.now()))] || 0;
  const xp = n * 100 + series * 5 + prs * 50;
  let li = 0; LVLS.forEach((l, i) => { if (xp >= l[1]) li = i; });
  return { n, vol, series, prs, early, min, streak, fullWeek, month, thisWeek, target, xp, li };
}

/* ---------- casca e navegação ---------- */
function route() { const h = (location.hash || '').replace(/^#\/?/, '').split('/'); return { p: h[0] || '', a: decodeURIComponent(h[1] || '') }; }
function go(p) { if (location.hash === '#/' + p) render(); else location.hash = '#/' + p; }
function applyAcc() {
  const a = ACC[S.p.acc] || ACC.dourado, r = document.documentElement.style;
  r.setProperty('--acc', a[0]); r.setProperty('--hi', a[1]); r.setProperty('--lo', a[2]); r.setProperty('--on', a[3]);
}
function render() {
  const app = $('#app'); closeSheet(true);
  if (!S.code || !S.plan) { app.innerHTML = (!isStandalone() && isMobile && !S.p.gate && !window.TFP_PREVIEW) ? gateView() : loginView(); S.lastTab = ''; if ($('#code')) setTimeout(() => !isMobile && $('#code') && $('#code').focus(), 50); return; }
  if (!S.p.onb) { app.innerHTML = onbView(); return; }
  const r = route(), key = r.p + '/' + r.a, same = key === S.lastTab, y = scrollY;
  S.lastTab = key;
  if (r.p === 'sessao' && S.live) { app.innerHTML = sessionView(); tickSession(); keepAwake(true); if (same) scrollTo(0, y); else scrollToCur(); return; }
  keepAwake(false);
  if (r.p === 'resumo') { app.innerHTML = summaryView(r.a); if (!same) confetti(); scrollTo(0, same ? y : 0); return; }
  if (r.p === 'treino' && tById(r.a)) { app.innerHTML = detailView(tById(r.a)); scrollTo(0, same ? y : 0); return; }
  const tabs = { inicio: homeView, treinos: listView, evolucao: evoView, dieta: dietView, perfil: profileView };
  const tab = tabs[r.p] ? r.p : 'inicio';
  app.innerHTML = `<main class="page wrap ${same ? '' : 'fadein'}">${tabs[tab]()}</main>${S.live ? liveBar() : ''}${tabbar(tab)}`;
  scrollTo(0, same ? y : 0);
}
function tabbar(on) {
  const it = [['inicio', 'home', 'Início'], ['treinos', 'dumbbell', 'Treinos'], ['evolucao', 'chart', 'Evolução'], ['dieta', 'apple', 'Dieta'], ['perfil', 'user', 'Perfil']];
  return `<nav class="tabbar" aria-label="Menu"><div class="in">${it.map(([k, ic, l]) => `<button class="tab ${k === on ? 'on' : ''}" data-go="${k}" aria-label="${l}"><span class="ib">${I(ic)}</span>${l}</button>`).join('')}</div></nav>`;
}
function liveBar() { const t = tById(S.live.tid); return `<div class="livebar"><button data-go="sessao"><span class="dot"></span><span>Treino em andamento · ${esc(t ? tParts(t).title : '')}</span><b class="el" data-el>${fmtClock((Date.now() - S.live.ini) / 1000)}</b>${I('cr')}</button></div>`; }
const avatar = () => `<span class="avatar">${S.p.photo ? `<img src="${S.p.photo}" alt="">` : `<span>${esc((firstName(S.plan.nome)[0] || '?').toUpperCase())}</span>`}</span>`;

/* ---------- boas-vindas, instalação e login ---------- */
function gateView() {
  return `<div class="welcome"><div class="in fadein">
  <div class="logo">${LOGO()}</div>
  <div class="brand"><b>ANDREI FERNANDES</b><small>TEAM FERNANDES PRO</small></div>
  <h1 class="disp">Teu treino<br><span class="grad-t">no bolso.</span></h1>
  <p class="lead">Instala o app na tela do celular e treina com tudo na mão.</p>
  <div class="feats">
    <div class="feat"><i>${I('dumbbell')}</i><div><b>Treino do dia pronto</b><span>Abre o app e já sabe o que fazer</span></div></div>
    <div class="feat"><i>${I('video')}</i><div><b>Vídeo de cada exercício</b><span>Execução certinha antes de começar</span></div></div>
    <div class="feat"><i>${I('chart')}</i><div><b>Cargas e evolução</b><span>Anota as séries e vê teu progresso</span></div></div>
    <div class="feat"><i>${I('trophy')}</i><div><b>Conquistas e níveis</b><span>Cada treino conta pontos</span></div></div>
  </div>
  <div class="acts"><button class="btn btn-p btn-full" data-act="install">${I('download')} Instalar o app</button>
  <button class="btn btn-g btn-full" data-act="skipgate">Entrar sem instalar</button></div>
  </div></div>`;
}
function installSteps() {
  const sh = I('share'), pl = I('sqplus'), dt = I('dots');
  let h, steps;
  if (isIOS && inApp) { h = 'Abra no Safari primeiro'; steps = [`Toque em ${I('ext')} ou nos três pontinhos e escolha <b>Abrir no Safari</b>.`, 'No Safari, toque de novo em <b>Instalar o app</b>.']; }
  else if (isIOS) { h = 'Instalar no iPhone'; steps = [`Toque em ${sh} <b>Compartilhar</b> na barra do Safari (embaixo da tela).`, `Role e toque em ${pl} <b>Adicionar à Tela de Início</b>.`, 'Toque em <b>Adicionar</b> e abra o app pelo ícone <b>Team Fernandes</b>.']; }
  else if (isAndroid && inApp) { h = 'Abra no Chrome primeiro'; steps = [`Toque nos três pontinhos ${dt} e escolha <b>Abrir no Chrome</b>.`, 'No Chrome, toque de novo em <b>Instalar o app</b>.']; }
  else { h = 'Instalar no Android'; steps = [`Toque nos três pontinhos ${dt} do Chrome (canto de cima).`, 'Toque em <b>Instalar app</b> ou <b>Adicionar à tela inicial</b>.', 'Confirme e abra pelo ícone <b>Team Fernandes</b>.']; }
  sheet(`<h3>${h}</h3><p>Leva 10 segundos. Depois é só abrir pelo ícone, igual qualquer aplicativo.</p>
  <div class="steps">${steps.map((s, i) => `<div class="step"><span class="n">${i + 1}</span><p>${s}</p></div>`).join('')}</div>
  <div class="acts"><button class="btn btn-s btn-full" data-act="copylink">${I('copy')} Copiar o link do app</button><button class="btn btn-g btn-full" data-act="close">Entendi</button></div>`);
}
async function doInstall() {
  if (installEvt) { installEvt.prompt(); try { const c = await installEvt.userChoice; if (c.outcome === 'accepted') toast('App instalado! Abre pelo ícone 🔥', 'check'); } catch (e) { } installEvt = null; return; }
  installSteps();
}
function loginView() {
  return `<div class="welcome"><div class="in fadein">
  <div class="logo" style="margin-top:4vh">${LOGO()}</div>
  <div class="brand"><b>ANDREI FERNANDES</b><small>TEAM FERNANDES PRO</small></div>
  <h1 class="disp" style="margin-top:7vh">Bora<br><span class="grad-t">treinar?</span></h1>
  <p class="lead">Digite o código que o Andrei te mandou no WhatsApp.</p>
  <form id="login" autocomplete="off" novalidate>
    <input id="code" class="code" inputmode="text" autocapitalize="characters" autocorrect="off" spellcheck="false" maxlength="9" placeholder="XXXX-XXXX" aria-label="Seu código">
    <div class="err" id="err" role="alert"></div>
    <button class="btn btn-p btn-full" id="enter" type="submit">Entrar no meu treino ${I('cr')}</button>
  </form>
  <div class="acts" style="padding-top:20px"><a class="link" style="text-align:center" href="${waLink('Oi Andrei! Quero acessar o app Team Fernandes, pode me mandar meu código?')}" target="_blank" rel="noopener">Não tem código? Fala com o Andrei</a></div>
  </div></div>`;
}
let logging = false;
async function doLogin(raw) {
  if (logging) return; logging = true; try { await doLogin2(raw); } finally { logging = false; }
}
async function doLogin2(raw) {
  const code = norm(raw), err = $('#err'), btn = $('#enter'), inp = $('#code');
  if (code.length < 8) { err.textContent = 'O código tem 8 letras e números.'; inp.classList.remove('shake'); void inp.offsetWidth; inp.classList.add('shake'); return; }
  btn.disabled = true; btn.innerHTML = '<span class="spin" style="width:22px;height:22px;margin:0;border-color:rgba(0,0,0,.25);border-top-color:var(--on)"></span>'; err.textContent = '';
  let d = await fetchData() || LS.get('data', null), pl = null;
  if (!d) { err.textContent = 'Sem internet. Conecta e tenta de novo.'; btn.disabled = false; btn.innerHTML = 'Entrar no meu treino ' + I('cr'); return; }
  try { pl = await openData(code, d); } catch (e) { }
  if (!pl) { err.textContent = 'Código não encontrado. Confere com o Andrei.'; inp.classList.remove('shake'); void inp.offsetWidth; inp.classList.add('shake'); btn.disabled = false; btn.innerHTML = 'Entrar no meu treino ' + I('cr'); vib(120); return; }
  if (LS.get('owner', '') !== pl.nome) { S.log = []; S.body = []; S.diet = {}; S.live = null; S.p.photo = ''; S.p.onb = false; ['log', 'body', 'diet', 'live', 'p'].forEach(save); LS.set('owner', pl.nome); }
  S.code = code; S.plan = pl; S.recado = d.recado || ''; S.off = false; ['code', 'plan', 'recado'].forEach(save);
  location.hash = '#/inicio'; render();
}
function onbView() {
  const sl = [
    ['dumbbell', 'Teu treino pronto', `Oi, ${esc(firstName(S.plan.nome))}! O Andrei montou teu treino. Abre o app e o treino do dia já está na tela inicial.`],
    ['video', 'Vídeo de cada exercício', 'Toca no vídeo pra ver a execução certinha. As dicas do Andrei aparecem logo embaixo.'],
    ['trophy', 'Anota e evolui', 'Marca cada série com a carga. O app guarda tudo, mostra tua evolução e libera conquistas.']
  ], i = S.onbI, s = sl[i];
  return `<div class="welcome"><div class="in">
  <div style="display:flex;justify-content:flex-end"><button class="link" data-act="onbskip">Pular</button></div>
  <div class="slides fadein" key="${i}"><div class="slide-art">${I(s[0])}</div><h2 class="disp">${s[1]}</h2><p>${s[2]}</p>
  <div class="dots">${sl.map((_, k) => `<i class="${k === i ? 'on' : ''}"></i>`).join('')}</div></div>
  <div class="acts"><button class="btn btn-p btn-full" data-act="onbnext">${i < 2 ? 'Próximo' : 'Começar'} ${I('cr')}</button></div>
  </div></div>`;
}

/* ---------- início ---------- */
function homeView() {
  const st = stats(), nx = pickNext(), h = new Date().getHours();
  const hi = h < 5 ? 'Boa madrugada' : h < 12 ? 'Bom dia' : h < 18 ? 'Boa tarde' : 'Boa noite';
  const w0 = startOfWeek(Date.now()), days = [];
  for (let k = 0; k < 7; k++) { const d = new Date(w0); d.setDate(d.getDate() + k); const key = dk(d); days.push({ l: 'STQQSSD'[k], n: d.getDate(), done: S.log.some(l => dk(l.fim) === key), today: key === dk(Date.now()) }); }
  let out = `<div class="hello"><button class="avatar" data-go="perfil" aria-label="Perfil" style="padding:0">${avatar().replace(/^<span class="avatar">|<\/span>$/g, '')}</button>
  <div class="t" style="flex:1;min-width:0"><small>${hi},</small><b class="ell">${esc(firstName(S.plan.nome))} 👋</b></div>
  <div class="streak" title="Semanas seguidas treinando">${I('flame')}${st.streak}</div></div>
  <div class="week">${days.map(d => `<div class="wd ${d.done ? 'done' : ''} ${d.today ? 'today' : ''}">${d.l}<i>${d.done ? I('check') : d.n}</i></div>`).join('')}</div>`;
  if (S.off) out += `<div class="card" style="margin-top:20px;border-color:rgba(248,113,113,.4)"><div class="row"><span class="chip b">${I('lock')} Acesso pausado</span></div><p class="mut" style="margin-top:10px;font-size:14px">Teu treino não está mais liberado no app. Fala com o Andrei para renovar. Teu histórico continua salvo aqui.</p><a class="btn btn-wa btn-full" style="margin-top:14px" href="${waLink('Oi Andrei! Meu acesso ao app Team Fernandes está pausado, como faço pra renovar?')}" target="_blank" rel="noopener">${I('wa')} Falar com o Andrei</a></div>`;
  if (S.live) { const t = tById(S.live.tid); out += `<div class="hero"><span class="eyebrow">Treino em andamento</span><h2 class="disp">${esc(t ? tParts(t).title : 'Treino')}</h2><div class="meta"><span>${I('clock')}<b data-el>${fmtClock((Date.now() - S.live.ini) / 1000)}</b></span></div><button class="btn btn-p btn-full" data-go="sessao">${I('play')} Continuar treino</button></div>`; }
  else if (nx) out += heroCard(nx);
  if (!isStandalone() && !S.p.hideInst) out += `<div class="card" style="margin-top:14px"><div class="row"><span class="feat"><i>${I('phone')}</i></span><div class="f"><b style="font-size:14.5px">Instala o app no celular</b><div class="fnt" style="font-size:12.5px">Abre direto pelo ícone, em tela cheia</div></div><button class="btn btn-p btn-sm" data-act="install">Instalar</button><button class="icbtn" data-act="hideinst" aria-label="Fechar" style="width:36px;height:36px">${I('x')}</button></div></div>`;
  if (S.recado) out += `<div class="card note" style="margin-top:14px;border-color:rgba(var(--acc),.35)"><div class="lg">${LOGO()}</div><div><span class="eyebrow">Recado do Andrei</span><p style="color:var(--tx)">${esc(S.recado)}</p></div></div>`;
  out += `<div class="sec"><h2>Teu progresso</h2><button class="link" data-go="evolucao">Ver tudo</button></div>
  <div class="grid3"><div class="stat">${I('cal')}<b>${st.thisWeek}<span style="display:inline;font-size:16px;color:var(--fnt)">/${st.target}</span></b><span>treinos na semana</span></div>
  <div class="stat">${I('flame')}<b>${st.month}</b><span>treinos no mês</span></div>
  <div class="stat">${I('medal')}<b class="grad-t" style="font-size:${LVLS[st.li][0].length > 6 ? 19 : 26}px;padding-top:${LVLS[st.li][0].length > 6 ? 6 : 0}px">${LVLS[st.li][0]}</b><span>teu nível</span></div></div>`;
  if (S.plan.mensagem) { const tp = tips(S.plan.mensagem); out += `<div class="sec"><h2>Do Andrei pra ti</h2></div><button class="card note" data-act="orient" style="width:100%;text-align:left"><div class="lg">${LOGO()}</div><div style="min-width:0"><b style="font-size:15px">Orientações do teu treino</b><p>${esc(tp.slice(0, 2).join('. '))}${tp.length > 2 ? '…' : ''}</p><span class="link" style="padding:6px 0 0;display:inline-block">Ler tudo ${I('cr')}</span></div></button>`; }
  out += validityCard();
  const f = FRASES[(Math.floor(Date.now() / 864e5)) % FRASES.length];
  out += `<div class="quote"><p>“${esc(f)}”</p><small>— Andrei Fernandes</small></div>`;
  return out;
}
function heroCard(nx) {
  const t = nx.t, p = tParts(t), ex = t.exercicios || [], last = [...S.log].reverse().find(l => l.tid === t.id);
  const ago = last ? Math.floor((Date.now() - last.fim) / 864e5) : -1;
  const lastTxt = ago < 0 ? 'Primeira vez' : ago === 0 ? 'Feito hoje' : ago === 1 ? 'Feito ontem' : `Feito há ${ago} dias`;
  let eb = nx.today ? 'Treino de hoje' : 'Próximo treino';
  let pre = '';
  if (nx.rest) pre = `<div class="card restday" style="margin-top:20px"><i>${I('moon')}</i><div><b style="font-size:16px">Hoje é dia de descanso</b><div class="fnt" style="font-size:13px">Recupera bem. Próximo treino: ${esc(nx.when)}.</div></div></div>`;
  else if (nx.done) pre = `<div class="card restday" style="margin-top:20px;border-color:rgba(var(--acc),.4)"><i>${I('check')}</i><div><b style="font-size:16px">Treino de hoje concluído!</b><div class="fnt" style="font-size:13px">Mandou bem. ${nx.when ? 'Próximo: ' + esc(nx.when) + '.' : 'Descansa e volta amanhã.'}</div></div></div>`;
  if (nx.rest || nx.done) eb = nx.when ? `Próximo · ${nx.when}` : 'Próximo treino';
  const th = ex.slice(0, 4).map(e => `<span class="th">${I('dumbbell')}${IMG(thumb(e.video))}</span>`).join('') + (ex.length > 4 ? `<span class="th more">+${ex.length - 4}</span>` : '');
  return `${pre}<div class="hero"><span class="bigl">${esc(tLetter(t))}</span><span class="eyebrow">${esc(eb)}</span>
  <h2 class="disp">${esc(p.title)}</h2>${p.focus ? `<p class="sub">${esc(p.focus)}</p>` : ''}
  <div class="meta"><span>${I('list')}${ex.length} exercícios</span><span>${I('clock')}~${estMin(t)} min</span><span>${I('cal')}${lastTxt}</span></div>
  <div class="thumbs">${th}</div>
  <button class="btn btn-p btn-full" data-act="start" data-t="${esc(t.id)}">${I('play')} Começar treino</button>
  <div class="row" style="justify-content:center;gap:4px;margin-top:4px;position:relative"><button class="link" data-go="treino/${esc(t.id)}">Ver exercícios</button><span class="fnt">·</span><button class="link" data-go="treinos">Trocar treino</button></div></div>`;
}
function validityCard() {
  const v = parseISO(S.plan.validade); if (!v) return '';
  const days = Math.ceil((v - new Date(new Date().toDateString())) / 864e5);
  const cls = days < 0 ? 'b' : days <= 7 ? 'w' : '';
  const txt = days < 0 ? 'Treino vencido' : days === 0 ? 'Vence hoje' : days === 1 ? 'Vence amanhã' : `Faltam ${days} dias`;
  const pct = Math.max(4, Math.min(100, 100 - (days / 35) * 100));
  return `<div class="card validity" style="margin-top:14px"><div class="row"><div class="f"><b style="font-size:15px">Teu treino vale até ${fmtDate(v)}</b><div class="fnt" style="font-size:12.5px">${days <= 7 ? 'Chama o Andrei pra montar o próximo' : 'Depois o Andrei monta o próximo bloco'}</div></div><span class="chip ${cls}">${txt}</span></div>
  <div class="bar"><i style="width:${pct}%"></i></div>
  ${days <= 7 ? `<a class="btn btn-wa btn-full" style="margin-top:14px" href="${waLink(`Oi Andrei! Meu treino vence dia ${fmtDate(v)}, bora montar o próximo?`)}" target="_blank" rel="noopener">${I('wa')} Falar com o Andrei</a>` : ''}</div>`;
}

/* ---------- treinos ---------- */
function listView() {
  const nx = pickNext();
  return `<div class="ptop"><h1 class="disp">Treinos</h1><span class="chip n">${T().length} treinos</span></div>
  <p class="mut" style="font-size:14px;margin-bottom:16px">${esc(S.plan.objetivo || '')}</p>
  <div class="stack">${T().map(t => { const p = tParts(t), ex = t.exercicios || [], isN = nx && nx.t.id === t.id;
    return `<button class="tcard ${isN ? 'next' : ''}" data-go="treino/${esc(t.id)}"><span class="tile">${esc(tLetter(t))}</span><span class="f" style="flex:1;min-width:0"><b>${esc(p.title)}</b><small class="ell">${esc(p.focus || t.dia || '')}</small><span style="display:flex;gap:6px;margin-top:8px;flex-wrap:wrap">${isN ? `<span class="chip">Próximo</span>` : ''}${t.dia ? `<span class="chip n">${esc(t.dia)}</span>` : ''}<span class="chip n">${ex.length} exerc. · ~${estMin(t)} min</span></span></span>${I('cr')}</button>`; }).join('')}</div>
  ${S.plan.mensagem ? `<button class="card note" data-act="orient" style="width:100%;text-align:left;margin-top:16px"><span class="feat"><i>${I('info')}</i></span><div><b style="font-size:15px">Como fazer teu treino</b><p>Orientações gerais do Andrei</p></div></button>` : ''}`;
}
function detailView(t) {
  const p = tParts(t), ex = t.exercicios || [];
  let gi = -1;
  const rows = ex.map((e, i) => { const inf = exInfo(e), g = groupOf(i, ex); const inG = g.length > 1;
    return `<button class="exi ${inG ? 'pair' : ''}" data-act="exsheet" data-t="${esc(t.id)}" data-i="${i}"><span class="vthumb">${I('dumbbell')}${IMG(thumb(e.video))}${e.video ? `<span class="pl">${I('play')}</span>` : ''}</span><span style="flex:1;min-width:0"><b>${i + 1}. ${esc(e.nome)}</b><small>${esc(presc(e))}</small>${inf.tag ? `<span class="tag ${inf.tag === 'Cardio' ? 'c' : ''}">${inf.tag}</span>` : ''}</span></button>`; }).join('');
  return `<div class="dhead"><div class="wrap"><span class="bigl">${esc(tLetter(t))}</span>
  <div class="row"><button class="icbtn" data-back aria-label="Voltar">${I('cl')}</button></div>
  <span class="eyebrow" style="display:block;margin-top:18px">${esc(t.dia || '')}</span><h1 class="disp" style="margin-top:6px">${esc(p.title)}</h1>${p.focus ? `<p class="mut" style="margin-top:8px">${esc(p.focus)}</p>` : ''}
  <div class="meta"><span>${I('list')}${ex.length} exercícios</span><span>${I('clock')}~${estMin(t)} min</span></div>
  ${t.orientacao ? `<div class="orient">${I('info')}<span>${esc(sc(t.orientacao))}</span></div>` : ''}</div></div>
  <main class="wrap" style="padding-bottom:calc(110px + var(--sab))"><div class="exl">${rows}</div></main>
  <div class="stickybot"><div class="in"><button class="btn btn-p btn-full" data-act="start" data-t="${esc(t.id)}">${I('play')} ${S.live && S.live.tid === t.id ? 'Continuar treino' : 'Começar este treino'}</button></div></div>`;
}
function exDetails(e) {
  const inf = exInfo(e), tp = tips(e.obs), gl = glossOf(e.obs);
  const boxes = inf.cardio ? [['Tempo', inf.reps]] : [['Séries', inf.n], [inf.secs ? 'Tempo' : 'Repetições', inf.per ? inf.per.join('/') : inf.reps], ['Descanso', inf.desc ? inf.desc + 's' : 'Sem']];
  return `<div class="presc">${boxes.map(b => `<div class="pbox"><span>${b[0]}</span><b>${esc(b[1])}</b></div>`).join('')}</div>
  ${tp.length ? `<ul class="tips">${tp.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}
  ${gl.length ? `<div class="gloss">${gl.map(g => `<button data-act="gloss" data-g="${esc(g[1])}">${I('help')}${esc(g[1])}</button>`).join('')}</div>` : ''}`;
}
function vidBox(e, i) { const id = ytId(e.video); if (!id) return ''; return `<button class="vid" data-act="video" data-u="${esc(e.video)}" data-n="${esc(e.nome)}">${IMG(thumb(e.video))}<span class="pl">${I('play')}</span><span class="lb">${I('video', '').replace('class="ic "', 'class="ic" style="width:13px;height:13px;vertical-align:-2px"')} Ver execução</span></button>`; }
function exSheet(t, i) {
  const e = t.exercicios[i], hist = [];
  for (let k = S.log.length - 1; k >= 0 && hist.length < 5; k--) { const x = (S.log[k].ex || []).find(y => y.nome === e.nome); if (x) hist.push([S.log[k].fim, x.sets]); }
  sheet(`<span class="eyebrow">Exercício ${i + 1} de ${t.exercicios.length}</span><h3 style="margin-top:6px">${esc(e.nome)}</h3>
  <div style="margin-top:14px">${vidBox(e)}</div>${exDetails(e)}
  ${hist.length ? `<div class="sec" style="margin-top:20px"><h2 style="font-size:18px">Tuas últimas vezes</h2></div>${hist.map(h => `<div class="prow"><span class="fnt" style="width:48px">${fmtDate(h[0])}</span><span class="f" style="flex:1;font-size:13.5px">${h[1].map(s => s.kg ? `${s.kg}kg×${s.r}` : `${s.r || '✓'}`).join(' · ')}</span></div>`).join('')}` : ''}
  <div class="acts"><button class="btn btn-g btn-full" data-act="close">Fechar</button></div>`);
}
function embed(u) {
  const id = ytId(u), short = /shorts\//.test(u);
  return `<iframe class="vframe ${short ? '' : 'h'}" src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&playsinline=1&rel=0&modestbranding=1" title="Vídeo do exercício" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>
  <a class="link" style="display:inline-flex;gap:6px;align-items:center;margin-top:6px" href="https://www.youtube.com/watch?v=${id}" target="_blank" rel="noopener">${I('ext')} Abrir no YouTube</a>`;
}

/* ---------- treino ao vivo ---------- */
function startSession(tid, force) {
  const t = tById(tid); if (!t) return;
  if (S.live && S.live.tid !== tid && !force) { const o = tById(S.live.tid); return confirmS('Trocar de treino?', `Tu tens o ${esc(o ? tParts(o).title : 'treino')} em andamento. Se começar outro, ele é descartado.`, 'Começar o novo', () => startSession(tid, true), 'Continuar o atual', () => go('sessao')); }
  if (!S.live || S.live.tid !== tid) {
    S.live = { tid, ini: Date.now(), cur: 0, open: 0, ex: t.exercicios.map(e => { const i = exInfo(e); return { sets: Array.from({ length: i.cardio ? 1 : i.n }, () => ({ kg: '', r: '', ok: false })), done: false }; }) };
    save('live'); unlockAudio();
  }
  go('sessao');
}
function phKg(e, j) { const p = prevSets(e.nome); return p && p[Math.min(j, p.length - 1)] && p[Math.min(j, p.length - 1)].kg ? String(p[Math.min(j, p.length - 1)].kg) : ''; }
function phR(e, j) { const i = exInfo(e), p = prevSets(e.nome); if (p && p[j] && p[j].r) return String(p[j].r); const tgt = i.per ? (i.per[j] || i.per[i.per.length - 1]) : i.reps; const m = String(tgt).match(/\d+/); return m ? m[0] : ''; }
function sessionView() {
  const L = S.live, t = tById(L.tid); if (!t) { S.live = null; save('live'); return homeView(); }
  const ex = t.exercicios, tot = L.ex.reduce((a, e) => a + e.sets.length, 0), dn = L.ex.reduce((a, e) => a + e.sets.filter(s => s.ok).length, 0);
  const cards = ex.map((e, i) => { const st = L.ex[i], inf = exInfo(e), open = L.open === i, cur = L.cur === i, done = st.done;
    const okc = st.sets.filter(s => s.ok).length;
    let body = '';
    if (open) {
      const prev = prevSets(e.nome);
      body = `<div class="exb">${vidBox(e, i)}${exDetails(e)}`;
      if (inf.cardio) { const s = st.sets[0]; body += `<div class="cardio">${I('timer')}<div class="f"><small class="fnt" style="font-size:11px;letter-spacing:.1em;text-transform:uppercase;font-weight:700">Meta</small><br><b>${esc(inf.reps)}</b></div><button class="btn ${s.ok ? 'btn-s' : 'btn-p'} btn-sm" data-act="ck" data-e="${i}" data-s="0">${s.ok ? I('check') + ' Feito' : 'Marcar feito'}</button></div>`; }
      else {
        body += `<div class="sets"><div class="set h"><span>Série</span><span>Anterior</span><span>Kg</span><span>${inf.secs ? 'Seg' : 'Reps'}</span><span></span></div>` +
          st.sets.map((s, j) => { const pv = prev && prev[j] ? (prev[j].kg ? `${prev[j].kg}kg × ${prev[j].r}` : `${prev[j].r}`) : '—';
            return `<div class="set ${s.ok ? 'ok' : ''}"><span class="sn">${j + 1}</span><button class="prev" data-act="copyprev" data-e="${i}" data-s="${j}">${esc(pv)}</button><input inputmode="decimal" enterkeyhint="next" placeholder="${esc(phKg(e, j)) || '-'}" value="${esc(s.kg)}" data-e="${i}" data-s="${j}" data-f="kg" aria-label="Carga série ${j + 1}"><input inputmode="numeric" enterkeyhint="done" placeholder="${esc(phR(e, j))}" value="${esc(s.r)}" data-e="${i}" data-s="${j}" data-f="r" aria-label="Repetições série ${j + 1}"><button class="ck" data-act="ck" data-e="${i}" data-s="${j}" aria-label="Concluir série ${j + 1}">${I('check')}</button></div>`; }).join('') + `</div>
        <div class="exf"><button class="btn btn-g btn-sm" data-act="addset" data-e="${i}">${I('plus')} Série</button>${st.sets.length > 1 ? `<button class="btn btn-g btn-sm" data-act="rmset" data-e="${i}">${I('minus')} Série</button>` : ''}</div>`;
      }
      body += `</div>`;
    }
    return `<section class="ex ${open ? 'cur' : ''} ${done ? 'done' : ''}" id="ex${i}"><button class="exh" data-act="openex" data-e="${i}"><span class="num">${done ? I('check') : i + 1}</span><span style="flex:1;min-width:0"><b>${esc(e.nome)}</b><small>${esc(presc(e))}${inf.cardio ? '' : ` · ${okc}/${st.sets.length} séries`}</small>${inf.tag && inf.tag !== 'Cardio' ? `<span class="tag">${inf.tag}</span>` : ''}</span>${open ? '' : `<span class="vthumb" style="width:60px;height:42px;border-radius:10px">${IMG(thumb(e.video))}</span>`}</button>${body}</section>`; }).join('');
  return `<div class="stop"><div class="in"><button class="icbtn" data-go="inicio" aria-label="Minimizar">${I('cl')}</button><div class="t"><b class="ell">${esc(tParts(t).title)}</b><span data-el>${fmtClock((Date.now() - L.ini) / 1000)}</span></div><button class="btn btn-p btn-sm" data-act="finish">Concluir</button></div><div class="sprog"><i style="width:${tot ? dn / tot * 100 : 0}%"></i></div></div>
  <main class="wrap" style="padding-top:4px;padding-bottom:calc(150px + var(--sab))">
  ${t.orientacao ? `<div class="orient">${I('info')}<span>${esc(sc(t.orientacao))}</span></div>` : ''}
  ${cards}
  <div class="sessend"><button class="btn btn-p btn-full" data-act="finish">${I('trophy')} Concluir treino</button><button class="link" data-act="discard" style="color:var(--fnt)">Descartar este treino</button></div></main>
  ${restView()}`;
}
function scrollToCur() { const el = $('#ex' + (S.live ? S.live.open : 0)); if (el) setTimeout(() => { const y = el.getBoundingClientRect().top + scrollY - 76; scrollTo({ top: Math.max(0, y), behavior: 'smooth' }); }, 60); else scrollTo(0, 0); }
function rerenderSession(scroll) { const y = scrollY; $('#app').innerHTML = sessionView(); if (scroll) scrollToCur(); else scrollTo(0, y); }
function onCheck(i, j) {
  const L = S.live, t = tById(L.tid), e = t.exercicios[i], inf = exInfo(e), st = L.ex[i], s = st.sets[j];
  unlockAudio();
  s.ok = !s.ok;
  if (!s.ok) { st.done = false; save('live'); rerenderSession(); return; }
  if (!inf.cardio) { if (s.kg === '') s.kg = phKg(e, j); if (s.r === '') s.r = phR(e, j); }
  vib(25);
  const allDone = st.sets.every(x => x.ok); st.done = allDone;
  const g = groupOf(i, t.exercicios);
  let next = -1, label = '';
  if (g.length > 1) {
    const pos = g.indexOf(i);
    for (let k = 1; k <= g.length; k++) { const m = g[(pos + k) % g.length]; if (L.ex[m].sets.some(x => !x.ok)) { next = m; break; } }
  }
  if (next < 0 && allDone) { for (let k = 1; k <= t.exercicios.length; k++) { const m = (i + k) % t.exercicios.length; if (!L.ex[m].done) { next = m; break; } } }
  if (next >= 0) { L.open = next; L.cur = next; label = 'Próximo: ' + t.exercicios[next].nome; } else if (!allDone) label = `Próxima: série ${j + 2}`;
  const all = L.ex.every(x => x.done);
  save('live');
  if (all) { stopRest(); rerenderSession(); toast('Todas as séries feitas! Toca em Concluir 🏆', 'trophy'); return; }
  if (inf.desc > 0) startRest(inf.desc, label); else if (g.length > 1 && next >= 0) toast('Sem descanso: ' + t.exercicios[next].nome, 'bolt');
  rerenderSession(next >= 0 && next !== i);
}
function restView() {
  const R = S.rest; if (!R) return '';
  const left = Math.max(0, (R.end - Date.now()) / 1000), end = left <= 0, C = 2 * Math.PI * 32;
  return `<div class="rest ${end ? 'end' : ''}" id="rest"><div class="in"><div class="ring"><svg viewBox="0 0 74 74"><circle cx="37" cy="37" r="32" fill="none" stroke="var(--s4)" stroke-width="6"/><circle id="rring" cx="37" cy="37" r="32" fill="none" stroke="${end ? 'var(--ok)' : 'rgb(var(--hi))'}" stroke-width="6" stroke-linecap="round" stroke-dasharray="${C}" stroke-dashoffset="${C * (1 - left / R.total)}"/></svg><b id="rtime">${end ? 'Bora' : fmtClock(left)}</b></div>
  <div class="t"><small>${end ? 'Descanso acabou' : 'Descanso'}</small><b class="ell">${esc(R.label || 'Próxima série')}</b><div class="bt"><button data-act="rest" data-v="-15">-15s</button><button data-act="rest" data-v="15">+15s</button><button data-act="rest" data-v="0">${end ? 'Fechar' : 'Pular'}</button></div></div></div></div>`;
}
let restTick = null, beeped = false;
function startRest(sec, label) { S.rest = { end: Date.now() + sec * 1000, total: sec, label }; beeped = false; }
function stopRest() { S.rest = null; const el = $('#rest'); if (el) el.remove(); }
function tickSession() {
  clearInterval(restTick);
  restTick = setInterval(() => {
    document.querySelectorAll('[data-el]').forEach(el => { if (S.live) el.textContent = fmtClock((Date.now() - S.live.ini) / 1000); });
    const R = S.rest; if (!R) return;
    const left = (R.end - Date.now()) / 1000, el = $('#rest');
    if (!el) { if (route().p === 'sessao' && $('main')) $('#app').insertAdjacentHTML('beforeend', restView()); return; }
    if (left <= 0) {
      if (!beeped) { beeped = true; beep(); vib([250, 120, 250]); el.outerHTML = restView(); }
      if (left < -6) stopRest();
      return;
    }
    const C = 2 * Math.PI * 32; $('#rtime').textContent = fmtClock(left); $('#rring').setAttribute('stroke-dashoffset', C * (1 - left / R.total));
  }, 250);
}
setInterval(() => { if (route().p !== 'sessao') document.querySelectorAll('[data-el]').forEach(el => { if (S.live) el.textContent = fmtClock((Date.now() - S.live.ini) / 1000); }); }, 1000);
let actx = null;
function unlockAudio() { try { if (!actx) actx = new (window.AudioContext || window.webkitAudioContext)(); if (actx.state === 'suspended') actx.resume(); } catch (e) { } }
function beep() { try { if (!actx) return; [0, .22, .44].forEach((d, k) => { const o = actx.createOscillator(), g = actx.createGain(); o.frequency.value = k === 2 ? 1175 : 880; o.type = 'sine'; g.gain.setValueAtTime(.0001, actx.currentTime + d); g.gain.exponentialRampToValueAtTime(.35, actx.currentTime + d + .02); g.gain.exponentialRampToValueAtTime(.0001, actx.currentTime + d + .18); o.connect(g).connect(actx.destination); o.start(actx.currentTime + d); o.stop(actx.currentTime + d + .2); }); } catch (e) { } }
async function keepAwake(on) {
  try { if (on && !S.wake && 'wakeLock' in navigator && document.visibilityState === 'visible') { S.wake = await navigator.wakeLock.request('screen'); S.wake.addEventListener('release', () => { S.wake = null; }); } else if (!on && S.wake) { S.wake.release(); S.wake = null; } } catch (e) { }
}
function finish(force) {
  const L = S.live, t = tById(L.tid);
  const tot = L.ex.reduce((a, e) => a + e.sets.length, 0), dn = L.ex.reduce((a, e) => a + e.sets.filter(s => s.ok).length, 0);
  if (!force && dn === 0) return confirmS('Nenhuma série marcada', 'Marca as séries que tu fez tocando no ✓ antes de concluir.', null, null, 'Voltar pro treino');
  if (!force && dn < tot) return confirmS('Concluir o treino?', `Faltam ${tot - dn} séries. Pode concluir assim mesmo, o que tu marcou fica salvo.`, 'Concluir assim mesmo', () => finish(true), 'Continuar treinando');
  const before = BADGES.filter(b => b[4](stats())).map(b => b[0]);
  const entry = { id: Date.now().toString(36), tid: t.id, tnome: t.nome, ini: L.ini, fim: Date.now(), ex: [], vol: 0, series: dn, prs: [] };
  t.exercicios.forEach((e, i) => { const sets = L.ex[i].sets.filter(s => s.ok).map(s => ({ kg: num(s.kg), r: num(s.r) })); if (sets.length) entry.ex.push({ nome: e.nome, sets }); });
  entry.ex.forEach(x => { x.sets.forEach(s => entry.vol += s.kg * s.r); const b = Math.max(...x.sets.map(s => s.kg)), pb = bestKg(x.nome); if (b > 0 && pb > 0 && b > pb) entry.prs.push({ nome: x.nome, kg: b, prev: pb }); });
  S.log.push(entry); save('log');
  entry.newB = BADGES.filter(b => b[4](stats()) && !before.includes(b[0])).map(b => b[0]); save('log');
  S.live = null; save('live'); stopRest(); keepAwake(false);
  location.hash = '#/resumo/' + entry.id;
}
function summaryView(id) {
  const l = S.log.find(x => x.id === id); if (!l) return homeView();
  const t = tById(l.tid), st = stats(), nb = BADGES.filter(b => (l.newB || []).includes(b[0]));
  const feel = [['leve', '😎', 'Leve'], ['ok', '💪', 'Na medida'], ['pesado', '🥵', 'Pesado']];
  return `<canvas id="confetti"></canvas><div class="done"><div class="in fadein">
  <div class="trophy">${I('trophy')}</div><h1 class="disp">Treino<br><span class="grad-t">concluído!</span></h1>
  <p class="lead">${esc(tParts(t || { nome: l.tnome }).title)} · ${fmtDate(l.fim, true)}</p>
  <div class="grid2"><div class="stat">${I('clock')}<b>${fmtDur(l.fim - l.ini)}</b><span>duração</span></div><div class="stat">${I('check')}<b>${l.series}</b><span>séries feitas</span></div>
  <div class="stat">${I('dumbbell')}<b>${fmtKg(l.vol)}</b><span>peso total levantado</span></div><div class="stat">${I('flame')}<b>${st.streak}</b><span>semanas seguidas</span></div></div>
  ${l.prs.length ? `<div class="prs">${l.prs.map(p => `<div class="pr">${I('trophy')}<div class="f" style="flex:1;min-width:0"><b class="ell" style="display:block">Recorde: ${esc(p.nome)}</b><span class="fnt" style="font-size:12.5px">${p.prev} kg → <b class="acc">${p.kg} kg</b></span></div></div>`).join('')}</div>` : ''}
  ${nb.length ? `<div class="prs">${nb.map(b => `<div class="pr">${I(b[3])}<div style="flex:1"><b style="display:block">Nova conquista: ${esc(b[1])}</b><span class="fnt" style="font-size:12.5px">${esc(b[2])}</span></div></div>`).join('')}</div>` : ''}
  <div class="sec" style="justify-content:center"><h2>Como foi o treino?</h2></div>
  <div class="feel">${feel.map(f => `<button class="${l.feel === f[0] ? 'on' : ''}" data-act="feel" data-id="${l.id}" data-v="${f[0]}"><span>${f[1]}</span>${f[2]}</button>`).join('')}</div>
  <div class="acts" style="display:grid;gap:10px;margin-top:22px"><a class="btn btn-wa btn-full" href="${waLink(summaryText(l))}" target="_blank" rel="noopener">${I('wa')} Mandar resumo pro Andrei</a>
  <button class="btn btn-s btn-full" data-go="inicio">Voltar ao início</button></div></div></div>`;
}
function summaryText(l) {
  const t = tById(l.tid), f = { leve: 'Leve 😎', ok: 'Na medida 💪', pesado: 'Pesado 🥵' }[l.feel];
  let s = `Treino concluído ✅\n${firstName(S.plan.nome)} · ${tParts(t || { nome: l.tnome }).title}\n⏱ ${fmtDur(l.fim - l.ini)} · ${l.series} séries · ${fmtKg(l.vol)}`;
  l.prs.forEach(p => s += `\n🏆 Recorde: ${p.nome} ${p.kg} kg`);
  if (f) s += `\nSensação: ${f}`;
  return s;
}
function confetti() {
  const c = $('#confetti'); if (!c || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const x = c.getContext('2d'), W = c.width = innerWidth * devicePixelRatio, H = c.height = innerHeight * devicePixelRatio;
  const a = ACC[S.p.acc] || ACC.dourado, cols = [`rgb(${a[0]})`, `rgb(${a[1]})`, '#fff', `rgb(${a[2]})`];
  const P = Array.from({ length: 140 }, () => ({ x: W / 2 + (Math.random() - .5) * W * .3, y: H * .28, vx: (Math.random() - .5) * 18 * devicePixelRatio, vy: (-Math.random() * 16 - 6) * devicePixelRatio, s: (4 + Math.random() * 6) * devicePixelRatio, r: Math.random() * 6, vr: (Math.random() - .5) * .3, c: cols[Math.floor(Math.random() * 4)] }));
  const t0 = performance.now();
  (function f(t) { const k = (t - t0) / 1000; x.clearRect(0, 0, W, H); P.forEach(p => { p.vy += .45 * devicePixelRatio; p.x += p.vx; p.y += p.vy; p.vx *= .99; p.r += p.vr; x.save(); x.translate(p.x, p.y); x.rotate(p.r); x.globalAlpha = Math.max(0, 1 - k / 3); x.fillStyle = p.c; x.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2); x.restore(); }); if (k < 3.2 && $('#confetti')) requestAnimationFrame(f); else x.clearRect(0, 0, W, H); })(t0);
}

/* ---------- evolução ---------- */
function evoView() {
  const st = stats(), now = new Date(), m = new Date(now.getFullYear(), now.getMonth() + S.calOff, 1);
  const days = new Set(S.log.map(l => dk(l.fim)));
  const lead = (m.getDay() + 6) % 7, dim = new Date(m.getFullYear(), m.getMonth() + 1, 0).getDate();
  let cal = 'STQQSSD'.split('').map(d => `<span class="h">${d}</span>`).join('') + Array.from({ length: lead }, () => '<span class="d e"></span>').join('');
  for (let d = 1; d <= dim; d++) { const k = dk(new Date(m.getFullYear(), m.getMonth(), d)); cal += `<span class="d ${days.has(k) ? 'x' : ''} ${k === dk(now) ? 't' : ''}">${d}</span>`; }
  const mc = S.log.filter(l => { const d = new Date(l.fim); return d.getMonth() === m.getMonth() && d.getFullYear() === m.getFullYear(); }).length;
  const W = []; const w0 = startOfWeek(Date.now());
  for (let k = 7; k >= 0; k--) { const a = new Date(w0); a.setDate(a.getDate() - 7 * k); const b = new Date(a); b.setDate(b.getDate() + 7); W.push({ l: fmtDate(a), v: S.log.filter(l => l.fim >= +a && l.fim < +b).reduce((s, l) => s + (l.vol || 0), 0) }); }
  const mx = Math.max(1, ...W.map(w => w.v)), bw = 100 / W.length;
  const bars = `<svg class="chart" viewBox="0 0 320 150" preserveAspectRatio="none">${W.map((w, k) => { const h = w.v / mx * 110; return `<rect x="${k * 40 + 8}" y="${120 - h}" width="24" height="${Math.max(h, 2)}" rx="6" fill="${k === W.length - 1 ? 'rgb(var(--hi))' : 'rgba(var(--acc),.55)'}"/><text x="${k * 40 + 20}" y="142" text-anchor="middle">${w.l}</text>`; }).join('')}</svg>`;
  const prs = {}; S.log.forEach(l => (l.ex || []).forEach(e => e.sets.forEach(s => { if (s.kg > 0 && (!prs[e.nome] || s.kg > prs[e.nome].kg)) prs[e.nome] = { kg: s.kg, t: l.fim }; })));
  const prl = Object.entries(prs).sort((a, b) => b[1].t - a[1].t).slice(0, 8);
  const bd = [...S.body].sort((a, b) => a.t - b.t), lastW = bd[bd.length - 1], firstW = bd[0];
  return `<div class="ptop"><h1 class="disp">Evolução</h1></div>
  <div class="grid3"><div class="stat">${I('dumbbell')}<b>${st.n}</b><span>treinos feitos</span></div><div class="stat">${I('clock')}<b>${Math.round(st.min / 60)}h</b><span>treinando</span></div><div class="stat">${I('zap')}<b>${fmtKg(st.vol)}</b><span>peso total</span></div></div>
  <div class="card" style="margin-top:14px"><div class="row" style="margin-bottom:14px"><button class="icbtn" data-act="cal" data-v="-1" aria-label="Mês anterior">${I('cl')}</button><div class="f" style="text-align:center"><b style="text-transform:capitalize">${MES[m.getMonth()]} ${m.getFullYear()}</b><div class="fnt" style="font-size:12.5px">${mc} treino${mc === 1 ? '' : 's'} no mês</div></div><button class="icbtn" data-act="cal" data-v="1" aria-label="Próximo mês" ${S.calOff >= 0 ? 'disabled style="opacity:.3"' : ''}>${I('cr')}</button></div><div class="cal">${cal}</div></div>
  <div class="sec"><h2>Peso levantado por semana</h2></div><div class="card">${st.n ? bars : `<div class="empty">${I('chart')}Faz o primeiro treino que o gráfico aparece aqui.</div>`}</div>
  <div class="sec"><h2>Peso corporal</h2>${bd.length > 1 ? `<span class="chip ${lastW.kg - firstW.kg <= 0 ? '' : 'n'}">${(lastW.kg - firstW.kg > 0 ? '+' : '') + (lastW.kg - firstW.kg).toFixed(1).replace('.', ',')} kg</span>` : ''}</div>
  <div class="card">${bd.length > 1 ? lineChart(bd.slice(-12)) : ''}${lastW ? `<div class="row" style="margin-top:${bd.length > 1 ? 10 : 0}px"><div class="f"><b class="disp" style="font-size:30px">${String(lastW.kg).replace('.', ',')} kg</b><div class="fnt" style="font-size:12.5px">Última pesagem · ${fmtDate(lastW.t)}</div></div></div>` : '<p class="fnt" style="font-size:14px">Anota teu peso uma vez por semana, de manhã e em jejum.</p>'}
  <form class="inl" id="bodyf"><input id="bkg" inputmode="decimal" placeholder="Teu peso hoje (kg)" aria-label="Peso em kg"><button class="btn btn-p" type="submit">Salvar</button></form></div>
  <div class="sec"><h2>Recordes</h2></div><div class="card">${prl.length ? prl.map(([n, v]) => `<div class="prow"><span class="medal" style="width:38px;height:38px">${I('trophy')}</span><div class="f" style="flex:1;min-width:0"><b class="ell" style="display:block">${esc(n)}</b><span class="fnt" style="font-size:12px">${fmtDate(v.t)}</span></div><span class="v">${String(v.kg).replace('.', ',')} kg</span></div>`).join('') : `<div class="empty">${I('trophy')}Tuas maiores cargas aparecem aqui.</div>`}</div>
  <div class="sec"><h2>Histórico</h2></div><div class="stack">${S.log.length ? [...S.log].reverse().slice(0, 15).map(l => { const t = tById(l.tid); return `<button class="hist" data-act="hist" data-id="${l.id}" style="width:100%;text-align:left"><span class="tile sm">${esc(t ? tLetter(t) : (l.tnome || 'T')[0])}</span><div style="flex:1;min-width:0"><b class="ell" style="display:block;font-size:14.5px">${esc(tParts(t || { nome: l.tnome }).title)}</b><span class="fnt" style="font-size:12.5px">${fmtDate(l.fim, true)} · ${fmtDur(l.fim - l.ini)} · ${fmtKg(l.vol)}</span></div>${I('cr')}</button>`; }).join('') : `<div class="card empty">${I('cal')}Teus treinos concluídos aparecem aqui.</div>`}</div>`;
}
function lineChart(pts) {
  const xs = pts.map(p => p.kg), mn = Math.min(...xs) - 1, mx = Math.max(...xs) + 1, n = pts.length;
  const P = pts.map((p, k) => [10 + k * (300 / Math.max(1, n - 1)), 10 + (1 - (p.kg - mn) / (mx - mn)) * 110]);
  const d = P.map((p, k) => (k ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' ');
  return `<svg class="chart" viewBox="0 0 320 140"><path d="${d} L${P[n - 1][0]} 130 L${P[0][0]} 130 Z" fill="rgba(var(--acc),.15)"/><path d="${d}" fill="none" stroke="rgb(var(--hi))" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>${P.map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="4" fill="rgb(var(--hi))"/>`).join('')}</svg>`;
}

/* ---------- dieta ---------- */
function dayKeyOff(o) { const d = new Date(); d.setDate(d.getDate() + o); return dk(d); }
function dietView() {
  const k = dayKeyOff(S.dietDay), D = S.diet[k] || { m: [], agua: 0 }, G = S.p.goal;
  const kcal = D.m.reduce((a, x) => a + (+x.kcal || 0), 0), prot = D.m.reduce((a, x) => a + (+x.prot || 0), 0);
  const C = 2 * Math.PI * 58, pc = Math.min(1, kcal / (G.kcal || 1));
  const d = new Date(); d.setDate(d.getDate() + S.dietDay);
  const lbl = S.dietDay === 0 ? 'Hoje' : S.dietDay === -1 ? 'Ontem' : WD[d.getDay()];
  return `<div class="ptop"><h1 class="disp">Dieta</h1><button class="icbtn" data-act="goals" aria-label="Metas">${I('target')}</button></div>
  <div class="card"><div class="dnav"><button class="icbtn" data-act="dday" data-v="-1" aria-label="Dia anterior">${I('cl')}</button><b>${lbl}<small>${fmtDate(d, true)}</small></b><button class="icbtn" data-act="dday" data-v="1" aria-label="Próximo dia" ${S.dietDay >= 0 ? 'disabled style="opacity:.3"' : ''}>${I('cr')}</button></div>
  <div class="dring" style="margin-top:18px"><div class="ring"><svg viewBox="0 0 136 136"><circle cx="68" cy="68" r="58" fill="none" stroke="var(--s3)" stroke-width="12"/><circle cx="68" cy="68" r="58" fill="none" stroke="${kcal > G.kcal ? 'var(--warn)' : 'rgb(var(--hi))'}" stroke-width="12" stroke-linecap="round" stroke-dasharray="${C}" stroke-dashoffset="${C * (1 - pc)}"/></svg><b>${Math.round(kcal)}<small>de ${G.kcal} kcal</small></b></div>
  <div class="stack" style="flex:1;min-width:0"><div class="macro"><div><span>Proteína</span><b>${Math.round(prot)}/${G.prot}g</b></div><div class="bar"><i style="width:${Math.min(100, prot / (G.prot || 1) * 100)}%"></i></div></div>
  <div class="macro"><div><span>Restam</span><b>${Math.max(0, Math.round(G.kcal - kcal))} kcal</b></div></div><div class="macro"><div><span>Refeições</span><b>${D.m.length}</b></div></div></div></div></div>
  <div class="card" style="margin-top:14px"><div class="row"><div class="f"><b style="font-size:15px">Água</b><div class="fnt" style="font-size:12.5px">${D.agua} de ${G.agua} copos de 250 ml</div></div><span class="chip" style="background:rgba(96,165,250,.15);color:#93C5FD">${(D.agua * .25).toFixed(2).replace('.', ',')} L</span></div>
  <div class="water">${Array.from({ length: G.agua }, (_, i) => `<button class="${i < D.agua ? 'on' : ''}" data-act="agua" data-v="${i + 1}" aria-label="${i + 1} copos">${I('drop')}</button>`).join('')}</div></div>
  <div class="sec"><h2>Refeições</h2></div><div class="card">${D.m.length ? D.m.map(x => `<div class="meal"><div class="f" style="flex:1;min-width:0"><b style="display:block;font-size:14.5px">${esc(x.tipo)}</b><span class="fnt ell" style="display:block;font-size:12.5px">${esc(x.desc || '')}${x.prot ? ` · ${x.prot}g proteína` : ''}</span></div><span class="k">${x.kcal} kcal</span><button class="icbtn" style="width:36px;height:36px" data-act="rmmeal" data-id="${x.id}" aria-label="Apagar">${I('trash')}</button></div>`).join('') : `<div class="empty">${I('apple')}Nenhuma refeição anotada${S.dietDay === 0 ? ' hoje' : ''}.</div>`}
  <button class="btn btn-p btn-full" style="margin-top:12px" data-act="addmeal">${I('plus')} Adicionar refeição</button></div>
  <p class="fnt" style="font-size:12.5px;text-align:center;margin-top:16px">Anota o que tu comeu pra acompanhar as calorias. Dúvidas sobre a dieta, fala com o Andrei.</p>`;
}
function mealSheet() {
  const tipos = ['Café da manhã', 'Almoço', 'Lanche', 'Jantar', 'Ceia', 'Pré-treino', 'Pós-treino'];
  sheet(`<h3>Nova refeição</h3><form id="mealf"><div class="fld"><label>Refeição</label><div class="qk" id="mtipo">${tipos.map((t, i) => `<button type="button" class="${i === 0 ? 'on' : ''}" data-q="${t}">${t}</button>`).join('')}</div></div>
  <div class="fld"><label for="mdesc">O que tu comeu</label><input id="mdesc" placeholder="Ex.: arroz, feijão e frango" maxlength="80"></div>
  <div class="grid2"><div class="fld"><label for="mkcal">Calorias</label><input id="mkcal" inputmode="numeric" placeholder="kcal"></div><div class="fld"><label for="mprot">Proteína (g)</label><input id="mprot" inputmode="numeric" placeholder="opcional"></div></div>
  <div class="acts"><button class="btn btn-p btn-full" type="submit">Salvar refeição</button><button class="btn btn-g btn-full" type="button" data-act="close">Cancelar</button></div></form>`);
}
function goalsSheet() {
  const G = S.p.goal;
  sheet(`<h3>Tuas metas do dia</h3><p>Usa os valores que o Andrei ou teu nutricionista passaram.</p><form id="goalf">
  <div class="fld"><label for="gk">Calorias por dia</label><input id="gk" inputmode="numeric" value="${G.kcal}"></div>
  <div class="grid2"><div class="fld"><label for="gp">Proteína (g)</label><input id="gp" inputmode="numeric" value="${G.prot}"></div><div class="fld"><label for="ga">Copos de água</label><input id="ga" inputmode="numeric" value="${G.agua}"></div></div>
  <div class="acts"><button class="btn btn-p btn-full" type="submit">Salvar metas</button></div></form>`);
}

/* ---------- perfil ---------- */
function profileView() {
  const st = stats(), lv = LVLS[st.li], nl = LVLS[st.li + 1];
  const pct = nl ? (st.xp - lv[1]) / (nl[1] - lv[1]) * 100 : 100;
  const v = parseISO(S.plan.validade);
  return `<div class="phead"><label class="avatar" style="cursor:pointer;margin:0 auto">${S.p.photo ? `<img src="${S.p.photo}" alt="Tua foto">` : `<span>${esc((firstName(S.plan.nome)[0] || '?').toUpperCase())}</span>`}<input type="file" accept="image/*" id="photo" hidden></label>
  <label for="photo" class="link camb" style="display:inline-flex;gap:6px;align-items:center;cursor:pointer">${I('camera')} ${S.p.photo ? 'Trocar foto' : 'Colocar foto'}</label>
  <h1 class="disp">${esc(S.plan.nome)}</h1><div style="display:flex;gap:6px;justify-content:center;flex-wrap:wrap;margin-top:10px">${S.plan.objetivo ? `<span class="chip">${esc(S.plan.objetivo)}</span>` : ''}${v ? `<span class="chip n">Treino até ${fmtDate(v)}</span>` : ''}</div></div>
  <div class="card lvl" style="margin-top:22px"><span class="medal">${I('medal')}</span><div style="flex:1;min-width:0"><span class="eyebrow">Teu nível</span><b class="disp" style="display:block;font-size:26px;margin-top:2px">${lv[0]}</b><div class="bar" style="margin-top:8px"><i style="width:${pct}%"></i></div><small class="fnt" style="display:block;margin-top:6px;font-size:12px">${st.xp.toLocaleString('pt-BR')} XP${nl ? ` · faltam ${(nl[1] - st.xp).toLocaleString('pt-BR')} para ${nl[0]}` : ' · nível máximo!'}</small></div></div>
  <div class="sec"><h2>Conquistas</h2><span class="chip n">${BADGES.filter(b => b[4](st)).length}/${BADGES.length}</span></div>
  <div class="badges">${BADGES.map(b => { const on = b[4](st); return `<div class="badge ${on ? '' : 'off'}"><span class="medal">${I(on ? b[3] : 'lock')}</span><b>${b[1]}</b><small>${b[2]}</small></div>`; }).join('')}</div>
  <div class="sec"><h2>Cor do app</h2></div><div class="card"><div class="swatches">${Object.keys(ACC).map(k => `<button class="sw ${S.p.acc === k ? 'on' : ''}" data-act="acc" data-v="${k}"><i style="background:linear-gradient(135deg,rgb(${ACC[k][2]}),rgb(${ACC[k][1]}))"></i>${ACCN[k]}</button>`).join('')}</div></div>
  <div class="sec"><h2>Teu treinador</h2></div><div class="card"><div class="coach"><div class="lg">${LOGO()}</div><div><b>${COACH.nome}</b><small>Personal trainer · Florianópolis</small><small>${COACH.cref}</small></div></div>
  <div class="grid2" style="margin-top:14px"><a class="btn btn-wa btn-sm" href="${waLink('Oi Andrei!')}" target="_blank" rel="noopener">${I('wa')} WhatsApp</a><a class="btn btn-s btn-sm" href="https://instagram.com/${COACH.ig}" target="_blank" rel="noopener">${I('ig')} Instagram</a></div></div>
  <div class="sec"><h2>App</h2></div><div class="card menu" style="padding:4px 16px">
  ${!isStandalone() ? `<button class="mi" data-act="install">${I('download')}<span class="f">Instalar o app no celular</span>${I('cr', 'arr')}</button>` : ''}
  <button class="mi" data-act="refresh">${I('refresh')}<span class="f">Atualizar meu treino</span>${I('cr', 'arr')}</button>
  <button class="mi" data-act="backup">${I('copy')}<span class="f">Copiar backup dos meus registros</span>${I('cr', 'arr')}</button>
  <button class="mi" data-act="restore">${I('download')}<span class="f">Restaurar backup</span>${I('cr', 'arr')}</button>
  <button class="mi" data-act="intro">${I('help')}<span class="f">Ver a introdução de novo</span>${I('cr', 'arr')}</button>
  <button class="mi danger" data-act="logout">${I('logout')}<span class="f">Sair</span></button></div>
  <p class="ver">Team Fernandes Pro · v${VER}<br>Teus registros ficam salvos neste celular.</p>`;
}
async function setPhoto(f) {
  if (!f) return;
  try {
    const url = URL.createObjectURL(f), img = new Image();
    await new Promise((ok, no) => { img.onload = ok; img.onerror = no; img.src = url; });
    const s = 320, c = document.createElement('canvas'); c.width = c.height = s; const x = c.getContext('2d');
    const m = Math.min(img.width, img.height); x.drawImage(img, (img.width - m) / 2, (img.height - m) / 2, m, m, 0, 0, s, s);
    S.p.photo = c.toDataURL('image/jpeg', .82); save('p'); URL.revokeObjectURL(url); render(); toast('Foto atualizada!', 'check');
  } catch (e) { toast('Não consegui abrir essa foto.'); }
}

/* ---------- folhas, avisos e confirmação ---------- */
function sheet(html) {
  closeSheet(true);
  document.body.insertAdjacentHTML('beforeend', `<div class="sheet-bg" data-act="close"></div><div class="sheet" role="dialog" aria-modal="true"><div class="in"><div class="grab"></div>${html}</div></div>`);
}
function closeSheet(silent) {
  const s = $('.sheet'); if (!s) return;
  s.remove(); const b = $('.sheet-bg'); if (b) b.remove();
}
let confirmCbs = [];
function confirmS(title, text, okLbl, okFn, cancelLbl, cancelFn) {
  confirmCbs = [okFn, cancelFn];
  sheet(`<h3>${title}</h3><p>${text}</p><div class="acts">${okLbl ? `<button class="btn btn-p btn-full" data-act="cfok">${okLbl}</button>` : ''}<button class="btn ${okLbl ? 'btn-g' : 'btn-p'} btn-full" data-act="cfno">${cancelLbl || 'Cancelar'}</button></div>`);
}
let toastT = null;
function toast(msg, ic = 'info') { const o = $('.toast'); if (o) o.remove(); clearTimeout(toastT); document.body.insertAdjacentHTML('beforeend', `<div class="toast" role="status">${I(ic)}<span>${esc(msg)}</span></div>`); toastT = setTimeout(() => { const t = $('.toast'); if (t) t.remove(); }, 3200); }
async function copyText(t, okMsg) {
  try { await navigator.clipboard.writeText(t); toast(okMsg, 'check'); }
  catch (e) { sheet(`<h3>Copia o texto</h3><p>Seleciona tudo e copia.</p><div class="fld"><textarea readonly onclick="this.select()">${esc(t)}</textarea></div><div class="acts"><button class="btn btn-g btn-full" data-act="close">Fechar</button></div>`); }
}

/* ---------- eventos ---------- */
const ACT = {
  install: () => doInstall(), skipgate: () => { S.p.gate = true; save('p'); render(); }, hideinst: () => { S.p.hideInst = true; save('p'); render(); },
  copylink: () => copyText(location.href.split('#')[0], 'Link copiado!'),
  close: () => closeSheet(), cfok: () => { const f = confirmCbs[0]; closeSheet(); setTimeout(() => f && f(), 30); },
  cfno: () => { const f = confirmCbs[1]; closeSheet(); setTimeout(() => f && f(), 30); },
  onbnext: () => { if (S.onbI < 2) { S.onbI++; render(); } else { S.p.onb = true; save('p'); S.onbI = 0; location.hash = '#/inicio'; render(); } },
  onbskip: () => { S.p.onb = true; save('p'); S.onbI = 0; location.hash = '#/inicio'; render(); },
  start: el => startSession(el.dataset.t),
  orient: () => sheet(`<span class="eyebrow">Do Andrei pra ti</span><h3 style="margin-top:6px">Orientações do treino</h3><ul class="tips" style="margin-top:16px">${tips(S.plan.mensagem).map(x => `<li style="font-size:14.5px;color:var(--tx)">${esc(x)}</li>`).join('')}</ul>${glossOf(S.plan.mensagem).length ? `<div class="gloss" style="margin-top:16px">${glossOf(S.plan.mensagem).map(g => `<button data-act="gloss" data-g="${esc(g[1])}">${I('help')}${esc(g[1])}</button>`).join('')}</div>` : ''}<div class="acts"><button class="btn btn-p btn-full" data-act="close">Entendi</button></div>`),
  exsheet: el => exSheet(tById(el.dataset.t), +el.dataset.i),
  video: el => { el.outerHTML = `<div class="vwrap">${embed(el.dataset.u)}</div>`; },
  gloss: el => { const g = GLOSS.find(x => x[1] === el.dataset.g); if (g) sheet(`<span class="eyebrow">O que é</span><h3 style="margin-top:6px">${esc(g[1])}</h3><p style="font-size:15.5px;color:var(--tx)">${esc(g[2])}</p><div class="acts"><button class="btn btn-p btn-full" data-act="close">Entendi</button></div>`); },
  openex: el => { const i = +el.dataset.e; S.live.open = S.live.open === i ? -1 : i; save('live'); rerenderSession(S.live.open === i); },
  ck: el => onCheck(+el.dataset.e, +el.dataset.s),
  copyprev: el => { const i = +el.dataset.e, j = +el.dataset.s, e = tById(S.live.tid).exercicios[i], p = prevSets(e.nome); if (p && p[j]) { const s = S.live.ex[i].sets[j]; s.kg = p[j].kg ? String(p[j].kg) : ''; s.r = p[j].r ? String(p[j].r) : ''; save('live'); rerenderSession(); } },
  addset: el => { const st = S.live.ex[+el.dataset.e]; st.sets.push({ kg: st.sets[st.sets.length - 1].kg, r: '', ok: false }); st.done = false; save('live'); rerenderSession(); },
  rmset: el => { const st = S.live.ex[+el.dataset.e]; if (st.sets.length > 1) st.sets.pop(); st.done = st.sets.every(s => s.ok); save('live'); rerenderSession(); },
  rest: el => { const v = +el.dataset.v; if (!S.rest) return; if (v === 0) return stopRest(); S.rest.end += v * 1000; S.rest.total = Math.max(S.rest.total + (v > 0 ? v : 0), 5); if (S.rest.end < Date.now()) S.rest.end = Date.now(); beeped = false; const r = $('#rest'); if (r) r.outerHTML = restView(); },
  finish: () => finish(false),
  discard: () => confirmS('Descartar o treino?', 'As séries marcadas neste treino vão ser apagadas.', 'Descartar', () => { S.live = null; save('live'); stopRest(); location.hash = '#/inicio'; }, 'Continuar treinando'),
  feel: el => { const l = S.log.find(x => x.id === el.dataset.id); if (l) { l.feel = el.dataset.v; save('log'); render(); } },
  cal: el => { S.calOff = Math.min(0, S.calOff + +el.dataset.v); render(); },
  hist: el => { const l = S.log.find(x => x.id === el.dataset.id); if (!l) return; const t = tById(l.tid); sheet(`<span class="eyebrow">${fmtDate(l.fim, true)} · ${new Date(l.ini).getHours()}h${pad(new Date(l.ini).getMinutes())}</span><h3 style="margin-top:6px">${esc(tParts(t || { nome: l.tnome }).title)}</h3><div class="grid3" style="margin-top:14px"><div class="stat"><b style="font-size:22px">${fmtDur(l.fim - l.ini)}</b><span>duração</span></div><div class="stat"><b style="font-size:22px">${l.series}</b><span>séries</span></div><div class="stat"><b style="font-size:22px">${fmtKg(l.vol)}</b><span>peso total</span></div></div><div style="margin-top:12px">${l.ex.map(e => `<div class="prow"><div class="f" style="flex:1;min-width:0"><b style="display:block">${esc(e.nome)}</b><span class="fnt" style="font-size:12.5px">${e.sets.map(s => s.kg ? `${String(s.kg).replace('.', ',')}kg×${s.r}` : (s.r || '✓')).join(' · ')}</span></div></div>`).join('')}</div><div class="acts"><a class="btn btn-wa btn-full" href="${waLink(summaryText(l))}" target="_blank" rel="noopener">${I('wa')} Mandar pro Andrei</a><button class="btn btn-g btn-full" data-act="close">Fechar</button></div>`); },
  dday: el => { S.dietDay = Math.min(0, S.dietDay + +el.dataset.v); render(); },
  agua: el => { const k = dayKeyOff(S.dietDay), D = S.diet[k] || (S.diet[k] = { m: [], agua: 0 }), v = +el.dataset.v; D.agua = D.agua === v ? v - 1 : v; save('diet'); vib(15); render(); },
  addmeal: () => mealSheet(), goals: () => goalsSheet(),
  rmmeal: el => { const k = dayKeyOff(S.dietDay), D = S.diet[k]; if (!D) return; D.m = D.m.filter(x => x.id !== el.dataset.id); save('diet'); render(); },
  acc: el => { S.p.acc = el.dataset.v; save('p'); applyAcc(); render(); toast('Cor ' + ACCN[el.dataset.v] + ' aplicada', 'check'); },
  refresh: () => refresh(true),
  backup: () => copyText(btoa(unescape(encodeURIComponent(JSON.stringify({ v: 1, owner: S.plan.nome, log: S.log, body: S.body, diet: S.diet, p: S.p })))), 'Backup copiado! Guarda numa conversa com o Andrei.'),
  restore: () => sheet(`<h3>Restaurar backup</h3><p>Cola aqui o backup que tu copiou no outro celular.</p><form id="restf"><div class="fld"><textarea id="rtxt" placeholder="Cola o backup aqui"></textarea></div><div class="acts"><button class="btn btn-p btn-full" type="submit">Restaurar</button><button class="btn btn-g btn-full" type="button" data-act="close">Cancelar</button></div></form>`),
  intro: () => { S.p.onb = false; S.onbI = 0; save('p'); render(); },
  logout: () => confirmS('Sair do app?', 'Teus registros continuam salvos neste celular. Pra entrar de novo, usa teu código.', 'Sair', () => { S.code = ''; S.plan = null; S.live = null; ['code', 'plan', 'live'].forEach(save); LS.del('code'); LS.del('plan'); location.hash = ''; render(); }, 'Cancelar')
};
document.addEventListener('click', e => {
  const g = e.target.closest('[data-go]'); if (g) { e.preventDefault(); go(g.dataset.go); return; }
  if (e.target.closest('[data-back]')) { e.preventDefault(); if (history.length > 1) history.back(); else go('treinos'); return; }
  const q = e.target.closest('.qk button'); if (q) { q.parentNode.querySelectorAll('button').forEach(b => b.classList.toggle('on', b === q)); return; }
  const a = e.target.closest('[data-act]'); if (a && ACT[a.dataset.act]) { if (a.tagName === 'A') return; e.preventDefault(); ACT[a.dataset.act](a); }
});
let saveT = null;
document.addEventListener('input', e => {
  const t = e.target;
  if (t.id === 'code') { const v = norm(t.value).slice(0, 8); t.value = v.length > 4 ? v.slice(0, 4) + '-' + v.slice(4) : v; $('#err').textContent = ''; if (v.length === 8) doLogin(v); return; }
  if (t.dataset && t.dataset.f && S.live) { const s = S.live.ex[+t.dataset.e].sets[+t.dataset.s]; s[t.dataset.f] = t.value.replace(/[^\d.,]/g, ''); if (t.value !== s[t.dataset.f]) t.value = s[t.dataset.f]; clearTimeout(saveT); saveT = setTimeout(() => save('live'), 300); }
});
document.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.dataset && e.target.dataset.f) { e.preventDefault(); const ins = [...document.querySelectorAll('.set input')], i = ins.indexOf(e.target); if (ins[i + 1]) ins[i + 1].focus(); else e.target.blur(); } });
document.addEventListener('change', e => { if (e.target.id === 'photo') setPhoto(e.target.files[0]); });
document.addEventListener('submit', e => {
  e.preventDefault(); const f = e.target;
  if (f.id === 'login') return doLogin($('#code').value);
  if (f.id === 'bodyf') { const v = num($('#bkg').value); if (v < 25 || v > 300) return toast('Digita o peso em kg, ex.: 72,5'); const k = dk(Date.now()); S.body = S.body.filter(b => dk(b.t) !== k); S.body.push({ t: Date.now(), kg: Math.round(v * 10) / 10 }); save('body'); render(); toast('Peso salvo!', 'check'); return; }
  if (f.id === 'mealf') { const kc = Math.round(num($('#mkcal').value)); if (!kc) return toast('Coloca as calorias da refeição'); const k = dayKeyOff(S.dietDay), D = S.diet[k] || (S.diet[k] = { m: [], agua: 0 }); D.m.push({ id: Date.now().toString(36), tipo: ($('#mtipo .on') || {}).dataset?.q || 'Refeição', desc: $('#mdesc').value.trim(), kcal: kc, prot: Math.round(num($('#mprot').value)) }); save('diet'); closeSheet(); render(); return; }
  if (f.id === 'goalf') { S.p.goal = { kcal: Math.round(num($('#gk').value)) || 2000, prot: Math.round(num($('#gp').value)) || 0, agua: Math.min(16, Math.max(4, Math.round(num($('#ga').value)) || 8)) }; save('p'); closeSheet(); render(); toast('Metas salvas!', 'check'); return; }
  if (f.id === 'restf') { try { const o = JSON.parse(decodeURIComponent(escape(atob($('#rtxt').value.trim())))); if (!Array.isArray(o.log)) throw 0; S.log = o.log; S.body = o.body || []; S.diet = o.diet || {}; S.p = Object.assign(S.p, o.p || {}); ['log', 'body', 'diet', 'p'].forEach(save); applyAcc(); closeSheet(); render(); toast('Backup restaurado!', 'check'); } catch (x) { toast('Esse backup não é válido.'); } }
});
window.addEventListener('hashchange', () => render());
window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); installEvt = e; });
window.addEventListener('appinstalled', () => { toast('App instalado! Abre pelo ícone 🔥', 'check'); installEvt = null; });
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState !== 'visible') return;
  if (S.live && route().p === 'sessao') keepAwake(true);
  if (S.code && Date.now() - LS.get('checked', 0) > 10 * 60 * 1000) refresh(false);
});

/* ---------- início do app ---------- */
applyAcc();
render();
if (S.code) refresh(false);
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => { });
